const mongoose = require('mongoose');
const Product = require('../models/Product');
const Movement = require('../models/Movement');
const AppError = require('../utils/AppError');

const {
    CATEGORY_RULES,
    validateSKU,
    isNonNegativeInteger
} = require('../utils/businessRules');

// Validate product input
function validateProduct(data) {
    const {
        name,
        sku,
        category,
        sellingPrice,
        lowStockThreshold = 5
    } = data;

    if (typeof name !== 'string' || !name.trim()) {
        throw new AppError('Product name is required');
    }

    if (!Object.hasOwn(CATEGORY_RULES, category)) {
        throw new AppError('Invalid category');
    }

    if (!validateSKU(sku, category)) {
        throw new AppError(
            'Invalid SKU format or check character'
        );
    }

    if (!isNonNegativeInteger(sellingPrice)) {
        throw new AppError(
            'Selling price must be a non-negative integer in paise'
        );
    }

    if (!isNonNegativeInteger(lowStockThreshold)) {
        throw new AppError(
            'Low stock threshold must be a non-negative integer'
        );
    }

    return {
        name: name.trim(),
        sku,
        category,
        sellingPrice,
        lowStockThreshold
    };
}

// List products with filters
exports.getProducts = async (req, res, next) => {
    try {
        const filter = {
            owner: req.user._id
        };

        const { category, lowStock, search } = req.query;

        if (category) {
            if (!Object.hasOwn(CATEGORY_RULES, category)) {
                throw new AppError('Invalid category');
            }

            filter.category = category;
        }

        if (lowStock === 'true') {
            filter.$expr = {
                $lt: ['$quantity', '$lowStockThreshold']
            };
        }

        if (search) {
            if (typeof search !== 'string') {
                throw new AppError('Invalid search');
            }

            const escaped = search.replace(
                /[.*+?^${}()|[\]\\]/g,
                '\\$&'
            );

            filter.$or = [
                {
                    name: {
                        $regex: escaped,
                        $options: 'i'
                    }
                },
                {
                    sku: {
                        $regex: escaped,
                        $options: 'i'
                    }
                }
            ];
        }

        const products = await Product.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: products.length,
            products
        });

    } catch (error) {
        next(error);
    }
};

// Create product
exports.createProduct = async (req, res, next) => {
    try {
        const data = validateProduct(req.body);

        const product = await Product.create({
            ...data,
            owner: req.user._id,
            quantity: 0,
            stockValue: 0
        });

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            product
        });

    } catch (error) {
        next(error);
    }
};

// Get single product
exports.getProduct = async (req, res, next) => {
    try {
        const product = await Product.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!product) {
            throw new AppError('Product not found', 404);
        }

        res.status(200).json({
            success: true,
            product
        });

    } catch (error) {
        next(error);
    }
};

// Update product
exports.updateProduct = async (req, res, next) => {
    try {
        const data = validateProduct(req.body);

        const product = await Product.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user._id
            },
            {
                $set: data
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            throw new AppError('Product not found', 404);
        }

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            product
        });

    } catch (error) {
        next(error);
    }
};

// Delete product and associated movements
exports.deleteProduct = async (req, res, next) => {
    let session;

    try {
        session = await mongoose.startSession();

        await session.withTransaction(async () => {
            const product = await Product.findOneAndDelete(
                {
                    _id: req.params.id,
                    owner: req.user._id
                },
                { session }
            );

            if (!product) {
                throw new AppError('Product not found', 404);
            }

            await Movement.deleteMany(
                {
                    product: product._id,
                    owner: req.user._id
                },
                { session }
            );
        });

        res.status(200).json({
            success: true,
            message: 'Product and movements deleted successfully'
        });

    } catch (error) {
        next(error);
    } finally {
        if (session) {
            await session.endSession();
        }
    }
};