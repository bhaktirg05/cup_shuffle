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
        isShuffleOn: true,
        shuffleCount: 10,
    };
};

const setup = () => {
    const world = createWorld();
    const base = Math.floor(world.screen.WIDTH / world.noOfCups);
    world.positions = [];
    for (let i = 1; i <= world.noOfCups; i++) {
        world.positions.push(i * base - base / 2);
    }

    world.cups = [
        c.getCup(world.positions[0], 300, 150, 180, r.RED),
        c.getCup(world.positions[1], 300, 150, 180, r.GREEN),
        c.getCup(world.positions[2], 300, 150, 180, r.YELLOW),
    ];

    (r.SetTraceLogLevel(r.LOG_NONE),
        r.InitWindow(
            world.screen.WIDTH,
            world.screen.HEIGHT,
            world.screen.TITLE,
        ));
    r.SetTargetFPS(world.screen.FPS);

    world.cupTexture = r.LoadTexture("./Glossy Red Party Cup Icon.png");

    return world;
};

const isBetween = (point) =>
    point.selected - Math.abs(point.velocity) <= point.x &&
    point.x <= point.selected + Math.abs(point.velocity);

const update = (world) => {
    const { cups, positions } = world;
    if (world.isShuffleOn && world.shuffleCount) {
        world.shuffleCount--;
        c.shuffleCups(cups, positions);
    }

    c.update(cups);

    for (const circle of cups) {
        if (isBetween(circle)) {
            circle.isTomove = false;
            circle.x = circle.selected;
        }
    }

    world.isShuffleOn = cups.every((circle) => circle.isTomove === false);
};

const draw = (world) => {
    const { cups } = world;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    cups.forEach((cup) => {
        c.drawCups(world, cup);
    });

    // world.noOfCups.forEach((circle) => {
    //     r.DrawRectangle(
    //         circle.x,
    //         circle.y,
    //         circle.width,
    //         circle.height,
    //         circle.color,
    //     );
    // });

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
