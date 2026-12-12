const r = require("raylib");
const c = require("./cups");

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
        shuffleCount: 3,
        flag: 1,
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
    const cupY = 220;
    const cupWidth = 150;
    const cupHeight = 180;

    world.cups = [
        c.getCup(world.positions[0], cupY, cupWidth, cupHeight, r.RED),
        c.getCup(world.positions[1], cupY, cupWidth, cupHeight, r.GREEN),
        c.getCup(world.positions[2], cupY, cupWidth, cupHeight, r.YELLOW),
    ];
    const randomValue = r.GetRandomValue(0, world.cups.length - 1);

    world.ball = {
        selected: randomValue,
        radius: 30,
        color: r.RED,
        x: world.positions[randomValue] - 30,
        y: cupY + cupHeight - 30,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    world.cupTexture = r.LoadTexture("./Glossy Red Party Cup Icon.png");

    return world;
};

const isBetween = (point) =>
    point.selected - Math.abs(point.velocity) <= point.x &&
    point.x <= point.selected + Math.abs(point.velocity);

const isBetweenObj = (point, obj) => {
    return (
        obj.x <= point.x &&
        point.x <= obj.x + obj.width &&
        obj.y <= point.y &&
        point.y <= obj.y + obj.height
    );
};

const update = (world) => {
    const { cups, positions, gameState } = world;
    if (
        !gameState.isGameStarted &&
        r.CheckCollisionPointRec(r.GetMousePosition(), gameState.start) &&
        r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)
    ) {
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
        if (isBetween(circle)) {
            circle.isTomove = false;
            circle.x = circle.selected;
        }
    }
    c.update(cups, world.ball);

    world.isShuffleOn = cups.every((circle) => circle.isTomove === false);

    if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return;
    for (const cup of cups) {
        if (
            r.CheckCollisionPointRec(r.GetMousePosition(), cup) &&
            world.shuffleCount === 0 &&
            world.isShuffleOn &&
            world.flag
        ) {
            cup.y -= 50;
            world.flag = 0;
        }
    }
};

const draw = (world) => {
    const { cups, gameState, ball } = world;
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
