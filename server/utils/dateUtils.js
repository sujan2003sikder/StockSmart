const AppError = require('./AppError');

const IST_OFFSET = 330 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

// Convert a timestamp to its Indian calendar date
function getISTDate(date = new Date()) {
    return new Date(date.getTime() + IST_OFFSET)
        .toISOString()
        .slice(0, 10);
}

// Convert an Indian calendar date to UTC midnight boundary
function startOfISTDate(dateString) {
    if (
        typeof dateString !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(dateString)
    ) {
        throw new AppError('Date must be YYYY-MM-DD');
    }

    const date = new Date(
        `${dateString}T00:00:00+05:30`
    );

    if (
        Number.isNaN(date.getTime()) ||
        getISTDate(date) !== dateString
    ) {
        throw new AppError('Invalid date');
    }

    return date;
}

// Seven calendar days including today
function lastSevenDaysIST(now = new Date()) {
    const today = startOfISTDate(getISTDate(now));

    return {
        start: new Date(today.getTime() - 6 * DAY_MS),
        end: new Date(today.getTime() + DAY_MS)
    };
}

module.exports = {
    getISTDate,
    startOfISTDate,
    lastSevenDaysIST,
    DAY_MS
};