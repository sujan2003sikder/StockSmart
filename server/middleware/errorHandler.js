const errorHandler = (err, req, res, next) => {
    let status = err.statusCode || 500;
    let message = err.message;

    if (err.name === 'ValidationError') {
        status = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(', ');
    }

    if (err.code === 11000) {
        status = 400;
        message = 'Email or SKU already exists';
    }

    if (err.name === 'CastError') {
        status = 400;
        message = 'Invalid resource ID';
    }

    if (status === 500) {
        console.error(err);
        message = 'Internal server error';
    }

    res.status(status).json({
        success: false,
        message
    });
};

module.exports = errorHandler;