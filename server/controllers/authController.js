const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');

function generateToken(id) {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '1d'
        }
    );
}

function publicUser(user) {
    return {
        id: user._id,
        name: user.name,
        shopName: user.shopName,
        email: user.email,
        role: user.role
    };
}

// Register owner
exports.register = async (req, res, next) => {
    try {
        const { name, shopName, email, password } = req.body;

        if (![name, shopName, email, password].every(
            value => typeof value === 'string' && value.trim()
        )) {
            throw new AppError('All fields are required');
        }

        if (password.length < 6 ||
            Buffer.byteLength(password, 'utf8') > 72) {
            throw new AppError(
                'Password must be at least 6 characters and at most 72 bytes'
            );
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            throw new AppError('Email already registered');
        }

        const user = await User.create({
            name,
            shopName,
            email: normalizedEmail,
            password,
            role: 'owner'
        });

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            token: generateToken(user._id),
            user: publicUser(user)
        });

    } catch (error) {
        next(error);
    }
};

// Login owner
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() || !password) {
            throw new AppError(
                'Email and password are required'
            );
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user || !(await user.comparePassword(password))) {
            throw new AppError(
                'Invalid email or password', 401
            );
        }

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token: generateToken(user._id),
            user: publicUser(user)
        });

    } catch (error) {
        next(error);
    }
};

// Current authenticated owner
exports.getMe = async (req, res) => {
    res.status(200).json({
        success: true,
        user: publicUser(req.user)
    });
};