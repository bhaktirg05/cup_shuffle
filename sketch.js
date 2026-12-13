const r = require("raylib");
const c = require("./components");
const m = require("./math");
const g = require("./game");

const running = () => {
    return !r.WindowShouldClose();
};

const createWorld = () => {
    return {
        screen: {
            WIDTH: 1200,
            HEIGHT: 700,
            TITLE: "Cup Shuffle",
            FPS: 60,
        },

        config: { noOfCups: 3, shuffleCount: 3 },

        state: {
            isGameOver: false,
            isGameStarted: false,
            isShuffleOn: false,
            isCuplifted: false,
            result: 0,
        },

        components: {
            start: {
                x: 500,
                y: 600,
                width: 200,
                height: 70,
            },
        },
    };
};

const setup = () => {
    const world = createWorld();
    const { WIDTH, HEIGHT, TITLE, FPS } = world.screen;
    const { components } = world;

    world.config.positions = g.getPositions(world.screen, world.config);
    const { positions, noOfCups } = world.config;

    const cupY = 220;
    const cupWidth = 150;
    const cupHeight = 180;
    components.cups = c.createCups(
        cupY,
        cupWidth,
        cupHeight,
        positions,
        noOfCups,
    );

    const randValue = m.random(0, components.cups.length - 1);
    components.ball = {
        selected: randValue,
        radius: 30,
        color: r.RED,
    };

    components.ball.x = positions[randValue] - components.ball.radius;
    components.ball.y = cupY + cupHeight - components.ball.radius;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    components.cupTexture = r.LoadTexture("./Glossy Red Party Cup Icon.png");
    console.log(world);

    return world;
};

const isBallPresent = (ball, cup) => {
    return r.CheckCollisionCircleRec(
        { x: ball.x, y: ball.y },
        ball.radius,
        cup,
    );
};

const liftCup = (cup, state) => {
    cup.y -= 50;
    state.isCuplifted = true;
};

const storeResultOfLiftedCup = (cup, state, ball) => {
    if (
        r.CheckCollisionPointRec(r.GetMousePosition(), cup) &&
        !state.isCuplifted
    ) {
        liftCup(cup, state);
        state.result = isBallPresent(ball, cup) ? 1 : -1;
    }
};

const drawStart = (start) => {
    r.DrawRectangleRounded(start, 0.5, 10, r.YELLOW);
    r.DrawText("START", start.x + 25, start.y + 20, 40, r.BLACK);
};

const update = ({ components, state, config }) => {
    const { cups, ball } = components;
    const { shuffleCount, positions } = config;
    if (g.isToBeginGame(state.isGameStarted, components)) {
        g.setStartingState(state, cups);
    }
    if (!state.isGameStarted) return;

    // if (!gameState.isGameOver) return;
    if (state.isShuffleOn && shuffleCount) {
        config.shuffleCount--;
        c.shuffleCups(cups, positions);
    }
    c.update(cups, ball);

    g.setShuffleState(state, cups, shuffleCount);

    if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT) || state.isShuffleOn)
        return;
    cups.forEach((cup) => storeResultOfLiftedCup(cup, state, ball));
};

const draw = (world) => {
    const { isGameStarted, result } = world.state;
    const { start, cups, ball, cupTexture } = world.components;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    if (!isGameStarted) {
        drawStart(start);
    }

    c.drawBall(ball);

    cups.forEach((cup) => {
        c.drawCups(cupTexture, cup);
    });
    g.drawResult(result);

    r.EndDrawing();
};

const teardown = () => {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
