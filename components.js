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

const handleCupState = (cups) => {
    for (const cup of cups) {
        if (m.isBetween(cup)) {
            cup.isTomove = false;
            cup.x = cup.selected;
        }
    }
};

const update = (cups, ball) => {
    moveCups(cups);
    moveBall(cups, ball);
    handleCupState(cups);
};

const drawCups = (texture, cup) => {
    r.DrawTexturePro(
        texture,
        {
            x: 0,
            y: 0,
            width: texture.width,
            height: texture.height,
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

const drawBall = (ball) => {
    r.DrawCircle(
        ball.x + ball.radius,
        ball.y - ball.radius,
        ball.radius,
        ball.color,
    );
};

module.exports = {
    shuffleCups,
    getCup,
    moveCups,
    update,
    drawCups,
    createCups,
    drawBall,
};
