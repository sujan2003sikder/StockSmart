const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');

const protect = async (req, res, next) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
        return next(new AppError(
            'Authentication required', 401
        ));
    }

    const token = header.split(' ')[1];

    let decoded;

    try {
        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
    } catch {
        return next(new AppError(
            'Invalid or expired token', 401
        ));
    }

    try {
        const user = await User.findById(decoded.id);

        if (!user) {
            return next(new AppError(
                'User not found', 401
            ));
        }

        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
};

module.exports = protect;