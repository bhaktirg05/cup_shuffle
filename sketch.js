const r = require("raylib");
const c = require("./cups");
const m = require("./math");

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
        noOfCups: 3,
        isShuffleOn: false,
        shuffleCount: 10,
        isCuplifted: false,
        correctFlag: 0,
        gameState: {
            isGameOver: false,
            isGameStarted: false,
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

    world.positions = c.getPositions(world);
    const { positions, noOfCups } = world;

    const cupY = 220;
    const cupWidth = 150;
    const cupHeight = 180;
    world.cups = c.createCups(cupY, cupWidth, cupHeight, positions, noOfCups);

    const randValue = m.random(0, world.cups.length - 1);
    world.ball = {
        selected: randValue,
        radius: 30,
        color: r.RED,
    };

    world.ball.x = positions[randValue] - world.ball.radius;
    world.ball.y = cupY + cupHeight - world.ball.radius;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    world.cupTexture = r.LoadTexture("./Glossy Red Party Cup Icon.png");

    return world;
};

const isToBeginGame = ({ isGameStarted, start }) => {
    return (
        !isGameStarted &&
        r.CheckCollisionPointRec(r.GetMousePosition(), start) &&
        r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)
    );
};

const update = (world) => {
    const { cups, positions, gameState, ball } = world;
    if (isToBeginGame(gameState)) {
        gameState.isGameStarted = true;
        cups.forEach((cup) => (cup.y += 80));
    }
    if (!gameState.isGameStarted) return;

    // if (!gameState.isGameOver) return;
    if (world.isShuffleOn && world.shuffleCount) {
        world.shuffleCount--;
        c.shuffleCups(cups, positions);
    }

    for (const circle of cups) {
        if (m.isBetween(circle)) {
            circle.isTomove = false;
            circle.x = circle.selected;
        }
    }

    c.update(cups, world.ball);

    world.isShuffleOn =
        cups.every((circle) => circle.isTomove === false) &&
        world.shuffleCount !== 0;

    if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT) || world.isShuffleOn)
        return;

    for (const cup of cups) {
        if (
            r.CheckCollisionPointRec(r.GetMousePosition(), cup) &&
            !world.isCuplifted
        ) {
            cup.y -= 50;
            world.isCuplifted = true;
            world.correctFlag = r.CheckCollisionCircleRec(
                { x: ball.x, y: ball.y },
                ball.radius,
                cup,
            )
                ? 1
                : -1;
        }
    }
};

const draw = (world) => {
    const { cups, gameState, ball, correctFlag } = world;
    const { start } = gameState;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    if (!gameState.isGameStarted) {
        r.DrawRectangleRounded(start, 0.5, 10, r.YELLOW);
        r.DrawText("START", start.x + 25, start.y + 20, 40, r.BLACK);
    }

    r.DrawCircle(
        ball.x + ball.radius,
        ball.y - ball.radius,
        ball.radius,
        ball.color,
    );

    cups.forEach((cup) => {
        c.drawCups(world, cup);
    });

    if (correctFlag === 1) {
        r.DrawText("CORRECT", 300, 100, 100, r.GREEN);
    }

    if (correctFlag === -1) {
        r.DrawText("WRONG", 300, 100, 100, r.RED);
    }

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
