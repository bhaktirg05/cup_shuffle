const r = require("raylib");

const drawStart = (start, level) => {
    r.DrawRectangleRounded(start, 0.5, 10, r.YELLOW);
    r.DrawText("START", start.x + 25, start.y + 20, 40, r.BLACK);
};

const drawResult = (result, { correctImg, wrongImg }) => {
    if (result === 1) {
        r.DrawTextureEx(correctImg, { x: 400, y: 50 }, 0, 0.2, r.WHITE);
    }

    if (result === -1) {
        r.DrawTextureEx(wrongImg, { x: 400, y: 50 }, 0, 0.2, r.WHITE);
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
    drawStart,
    drawResult,
    getPositions,
    isToBeginGame,
    setStartingState,
    setShuffleState,
};
