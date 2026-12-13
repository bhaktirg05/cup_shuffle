const random = (st, end) => {
    return st + Math.floor(Math.random() * (end + 1 - st));
};

const isBetween = (point) =>
    point.selected - Math.abs(point.velocity) <= point.x &&
    point.x <= point.selected + Math.abs(point.velocity);

const isBetweenObj = (point, obj) => {
    return (
        obj.x <= point.x &&
        point.x <= obj.x + obj.width &&
        obj.y <= point.y &&
        point.y <= obj.y + obj.height
    );
};

module.exports = {
    random,
    isBetween,
};
