const r = require("raylib");

const drawResult = (result) => {
    if (result === 1) {
        r.DrawText("CORRECT", 300, 100, 100, r.GREEN);
    }

    if (result === -1) {
        r.DrawText("WRONG", 300, 100, 100, r.RED);
    }
};

const getPositions = (screen, { noOfCups }) => {
    const base = Math.floor(screen.WIDTH / noOfCups);
    const positions = [];
    for (let i = 1; i <= noOfCups; i++) {
        positions.push(i * base - base / 2);
    }

    return positions;
};

const isToBeginGame = (isGameStarted, { start }) => {
    return (
        !isGameStarted &&
        r.CheckCollisionPointRec(r.GetMousePosition(), start) &&
        r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)
    );
};

const setStartingState = (state, cups) => {
    state.isGameStarted = true;
    cups.forEach((cup) => (cup.y += 80));
};

const setShuffleState = (state, cups, shuffleCount) => {
    state.isShuffleOn =
        cups.every((cup) => cup.isTomove === false) && shuffleCount !== 0;
};

module.exports = {
    drawResult,
    getPositions,
    isToBeginGame,
    setStartingState,
    setShuffleState,
};
