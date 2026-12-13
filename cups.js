const r = require("raylib");
const m = require("./math");

const getCup = (x, y, width, height) => {
    return {
        x: x - width / 2,
        y: y - height / 2,
        width,
        height,
        selected: 150,
        velocity: 1,
        isTomove: false,
    };
};

const createCups = (cupY, cupWidth, cupHeight, positions, noOfCups) => {
    const cups = [];

    for (let i = 0; i < noOfCups; i++) {
        cups.push(getCup(positions[i], cupY, cupWidth, cupHeight));
    }
    return cups;
};

const shuffleCups = (circles, pos) => {
    const positions = [...pos];

    circles.forEach((circle) => {
        const value = m.random(0, positions.length - 1);
        circle.selected = positions[value] - circle.width / 2;
        positions.splice(value, 1);

        circle.velocity = Math.sign(circle.selected - circle.x) * 7;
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
        ? cups[ball.selected].selected + ball.radius + ball.radius / 2
        : cups[ball.selected].x + ball.radius;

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
    createCups,
};
