const r = require("raylib");

const getBall = (x, y, color) => {
    return {
        x,
        y,
        selected: 150,
        velocity: 1,
        isTomove: false,
        color,
    };
};

const shuffleBalls = (circles) => {
    const positions = [150, 450, 750];

    circles.forEach((circle) => {
        const value = r.GetRandomValue(0, positions.length - 1);
        circle.selected = positions[value];
        positions.splice(value, 1);

        circle.velocity = Math.sign(circle.selected - circle.x) * 3;
        circle.isTomove = true;
    });
};

const moveBalls = (circles) => {
    for (const circle of circles) {
        if (circle.isTomove) {
            circle.x += circle.velocity;
        }
    }
};

const update = (balls) => {
    moveBalls(balls);
};

module.exports = {
    shuffleBalls,
    getBall,
    moveBalls,
    update,
};
