const r = require("raylib");

const getCup = (x, y, width, height, color) => {
    return {
        x: x - width / 2,
        y: y - height / 2,
        width,
        height,
        selected: 150,
        velocity: 1,
        isTomove: false,
        color,
    };
};

const shuffleCups = (circles, pos) => {
    const positions = [...pos];

    circles.forEach((circle) => {
        const value = r.GetRandomValue(0, positions.length - 1);
        circle.selected = positions[value] - circle.width / 2;
        positions.splice(value, 1);

        circle.velocity = Math.sign(circle.selected - circle.x) * 3;
        circle.isTomove = true;
    });
};

const isMovementOn = (circle) => circle.isTomove;

const moveCups = (circles) => {
    const balls = circles.filter(isMovementOn);
    balls.forEach((ball) => (ball.x += ball.velocity));
    // for (const circle of circles) {
    //     if (circle.isTomove) {
    //         circle.x += circle.velocity;
    //     }
    // }
};

const update = (balls) => {
    moveCups(balls);
};

const drawCups = (world, cup) => {
    r.DrawTexturePro(
        world.cupTexture,
        {
            x: 0,
            y: 0,
            width: world.cupTexture.width,
            height: world.cupTexture.height,
        },
        {
            x: cup.x,
            y: cup.y,
            width: cup.width,
            height: cup.height,
        },
        { x: 0, y: 0 },
        0,
        r.WHITE,
    );
};

module.exports = {
    shuffleCups,
    getCup,
    moveCups,
    update,
    drawCups,
};
