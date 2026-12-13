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

        config: { noOfCups: 3, shuffleCount: 7 },

        state: {
            isGameOver: false,
            isGameStarted: false,
            isShuffleOn: false,
            isCuplifted: false,
            result: 0,
            level: 1,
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
    const velocity = 10;
    components.cups = c.createCups(
        cupY,
        cupWidth,
        cupHeight,
        positions,
        noOfCups,
        velocity,
    );

    const rdmValue = m.random(0, components.cups.length - 1);
    components.ball = {
        selected: rdmValue,
        radius: 30,
        color: r.RED,
    };

    components.ball.x = positions[rdmValue] - components.ball.radius;
    components.ball.y = cupY + cupHeight - components.ball.radius;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    components.cupTexture = r.LoadTexture("./Glossy Red Party Cup Icon.png");
    components.correctImg = r.LoadTexture("./Glossy Green Correct Badge.png");
    components.wrongImg = r.LoadTexture("./Glossy 3D Wrong Text.png");

    return world;
};

const update = ({ components, state, config }) => {
    const { cups, ball } = components;
    const { positions } = config;

    if (state.result === -1) {
        state.isGameOver = true;
    }

    if (g.isToBeginGame(state.isGameStarted, components)) {
        g.setStartingState(state, cups);
    }

    if (!state.isGameStarted) return;
    if (state.isGameOver) return;

    if (state.isShuffleOn && config.shuffleCount) {
        config.shuffleCount--;
        c.shuffleCups(cups, positions);
    }

    c.update(cups, ball);
    g.setShuffleState(state, cups, config.shuffleCount);

    if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT) || state.isShuffleOn)
        return;
    cups.forEach((cup) => c.storeResultOfLiftedCup(cup, state, ball));
};

const draw = (world) => {
    const { isGameStarted, result } = world.state;
    const { start, cups, ball, cupTexture } = world.components;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangle(
        0,
        world.screen.HEIGHT / 2,
        world.screen.WIDTH,
        world.screen.HEIGHT / 2,
        r.BROWN,
    );
    if (!isGameStarted) {
        g.drawStart(start, world.state.level);
    }

    c.drawBall(ball);
    c.drawCups(cups, cupTexture);
    g.drawResult(result, world.components);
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
