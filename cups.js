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

const moveCups = (cups) => {
    const cupsToMove = cups.filter(isMovementOn);
    cupsToMove.forEach((cup) => (cup.x += cup.velocity));

    // for (const circle of circles) {
    //     if (circle.isTomove) {
    //         circle.x += circle.velocity;
    //     }
    // }
};
const moveBall = (cups, ball) => {
    ball.x = !cups[ball.selected].isTomove
        ? cups[ball.selected].selected + ball.radius
        : cups[ball.selected].x + ball.radius;
    // ball.y = cups[ball.selected].y + cups[ball.selected].height - ball.radius;
    ball.velocity = cups[ball.selected].velocity;
    ball.recWidth = cups[ball.selected].width;
    ball.recHeight = cups[ball.selected].height;
};
const update = (cups, ball) => {
    moveCups(cups);
    moveBall(cups, ball);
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

const getPositions = ({ screen, noOfCups }) => {
    const base = Math.floor(screen.WIDTH / noOfCups);
    const positions = [];
    for (let i = 1; i <= noOfCups; i++) {
        positions.push(i * base - base / 2);
    }

    return positions;
};

module.exports = {
    shuffleCups,
    getCup,
    moveCups,
    update,
    drawCups,
    getPositions,
};
