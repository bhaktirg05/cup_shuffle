const r = require("raylib");
const m = require("./math");

const getCup = (x, y, width, height, initialVelocity) => {
    return {
        x: x - width / 2,
        y: y - height / 2,
        width,
        height,
        selected: 150,
        velocity: 1,
        isTomove: false,
        initialVelocity,
    };
};

const createCups = (
    cupY,
    cupWidth,
    cupHeight,
    positions,
    noOfCups,
    velocity,
) => {
    const cups = [];

    for (let i = 0; i < noOfCups; i++) {
        cups.push(getCup(positions[i], cupY, cupWidth, cupHeight, velocity));
    }
    return cups;
};

const shuffleCups = (cups, pos) => {
    const positions = [...pos];

    cups.forEach((cup) => {
        const value = m.random(0, positions.length - 1);
        cup.selected = positions[value] - cup.width / 2;
        positions.splice(value, 1);

        cup.velocity = Math.sign(cup.selected - cup.x) * cup.initialVelocity;
        cup.isTomove = true;
    });
};

const isMovementOn = (cup) => cup.isTomove;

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

const isBallPresent = (ball, cup) => {
    return r.CheckCollisionCircleRec(
        { x: ball.x, y: ball.y },
        ball.radius,
        cup,
    );
};

const liftCup = (cup, state) => {
    cup.y -= 50;
    state.isCuplifted = true;
};

const storeResultOfLiftedCup = (cup, state, ball) => {
    if (
        r.CheckCollisionPointRec(r.GetMousePosition(), cup) &&
        !state.isCuplifted
    ) {
        liftCup(cup, state);
        state.result = isBallPresent(ball, cup) ? 1 : -1;
    }
};

const drawCup = (texture, cup) => {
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

const drawCups = (cups, cupTexture) => {
    cups.forEach((cup) => {
        drawCup(cupTexture, cup);
    });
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
    storeResultOfLiftedCup,
};
