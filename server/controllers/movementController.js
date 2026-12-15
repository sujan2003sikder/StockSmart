const mongoose = require('mongoose');
const Product = require('../models/Product');
const Movement = require('../models/Movement');
const AppError = require('../utils/AppError');

const {
    calculateMovement
} = require('../utils/stockCalculator');

const {
    isNonNegativeInteger
} = require('../utils/businessRules');

const VALID_TYPES = ['in', 'sale', 'adjustment'];

// Get movement history
exports.getMovements = async (req, res, next) => {
    try {
        const product = await Product.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!product) {
            throw new AppError('Product not found', 404);
        }

        const filter = {
            product: product._id,
            owner: req.user._id
        };

        if (req.query.type) {
            if (!VALID_TYPES.includes(req.query.type)) {
                throw new AppError('Invalid movement type');
            }

            filter.type = req.query.type;
        }

        const movements = await Movement.find(filter)
            .sort({ createdAt: -1, _id: -1 });

        res.status(200).json({
            success: true,
            product,
            movements
        });

    } catch (error) {
        next(error);
    }
};

// Record stock movement
exports.createMovement = async (req, res, next) => {
    let session;

    try {
        const {
            type,
            quantity,
            unitCost,
            note = ''
        } = req.body;

        if (!VALID_TYPES.includes(type)) {
            throw new AppError('Invalid movement type');
        }

        if (!Number.isSafeInteger(quantity) || quantity === 0) {
            throw new AppError(
                'Quantity must be a non-zero integer'
            );
        }

        if (type !== 'adjustment' && quantity < 0) {
            throw new AppError('Quantity must be positive');
        }

        if (
            type === 'in' &&
            !isNonNegativeInteger(unitCost)
        ) {
            throw new AppError(
                'Unit cost must be a non-negative integer in paise'
            );
        }

        if (typeof note !== 'string') {
            throw new AppError('Invalid note');
        }

        session = await mongoose.startSession();

        let result;

        await session.withTransaction(async () => {
            const product = await Product.findOne({
                _id: req.params.id,
                owner: req.user._id
            }).session(session);

            if (!product) {
                throw new AppError('Product not found', 404);
            }

            const calculation = calculateMovement(product, {
                type,
                quantity,
                unitCost
            });

            const filter = {
                _id: product._id,
                owner: req.user._id,
                quantity: product.quantity,
                stockValue: product.stockValue
            };

            // Conditional atomic update prevents overselling
            const updatedProduct =
                await Product.findOneAndUpdate(
                    filter,
                    {
                        $set: {
                            quantity: calculation.newQuantity,
                            stockValue: calculation.newStockValue
                        }
                    },
                    {
                        new: true,
                        runValidators: true,
                        session
                    }
                );

            if (!updatedProduct) {
                throw new AppError(
                    'Stock changed. Please retry.', 400
                );
            }

            const [movement] = await Movement.create(
                [{
                    ...calculation.movement,
                    product: product._id,
                    owner: req.user._id,
                    note: note.trim()
                }],
                { session }
            );

            result = {
                product: updatedProduct,
                movement
            };
        });

        res.status(201).json({
            success: true,
            message: 'Stock movement recorded successfully',
            ...result
        });

    } catch (error) {
        next(error);
    } finally {
        if (session) {
            await session.endSession();
        }
    }
};