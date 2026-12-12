const r = require("raylib");
const balls = require("./balls");

const running = () => {
    return !r.WindowShouldClose();
};

const createWorld = () => {
    return {
        screen: {
            WIDTH: 900,
            HEIGHT: 500,
            TITLE: "Cup Shuffle",
            FPS: 60,
        },
        noOfCups: 3,
        isShuffleOn: true,
        shuffleCount: 10,
    };
};

const setup = () => {
    const world = createWorld();

    ((world.circles = [
        balls.getBall(150, 300, r.RED),
        balls.getBall(450, 300, r.GREEN),
        balls.getBall(750, 300, r.YELLOW),
    ]),
        r.SetTraceLogLevel(r.LOG_NONE));
    r.InitWindow(world.screen.WIDTH, world.screen.HEIGHT, world.screen.TITLE);
    r.SetTargetFPS(world.screen.FPS);

    return world;
};

const isBetween = (point) =>
    point.selected - Math.abs(point.velocity) <= point.x &&
    point.x <= point.selected + Math.abs(point.velocity);

const update = (world) => {
    const { circles } = world;
    if (world.isShuffleOn && world.shuffleCount) {
        world.shuffleCount--;
        balls.shuffleBalls(circles);
    }

    balls.update(circles);

    for (const circle of circles) {
        if (isBetween(circle)) {
            circle.isTomove = false;
            circle.x = circle.selected;
        }
    }

    world.isShuffleOn = circles.every((circle) => circle.isTomove === false);
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    world.circles.forEach((circle) => {
        r.DrawCircle(circle.x, circle.y, 30, circle.color);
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
