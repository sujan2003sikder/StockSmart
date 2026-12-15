const mongoose = require('mongoose');

const {
    CATEGORY_RULES,
    validateSKU,
    isNonNegativeInteger
} = require('../utils/businessRules');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        sku: {
            type: String,
            required: true,
            trim: true,
            uppercase: true
        },

        category: {
            type: String,
            required: true,
            enum: Object.keys(CATEGORY_RULES)
        },

        sellingPrice: {
            type: Number,
            required: true,
            min: 0,
            validate: isNonNegativeInteger
        },

        quantity: {
            type: Number,
            default: 0,
            min: 0,
            validate: isNonNegativeInteger
        },

        stockValue: {
            type: Number,
            default: 0,
            min: 0,
            validate: isNonNegativeInteger
        },

        lowStockThreshold: {
            type: Number,
            default: 5,
            min: 0,
            validate: isNonNegativeInteger
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true
    }
);

productSchema.index(
    { owner: 1, sku: 1 },
    { unique: true }
);

productSchema.pre('validate', function () {
    if (!validateSKU(this.sku, this.category)) {
        this.invalidate(
            'sku',
            'Invalid SKU format or check character'
        );
    }
});

module.exports = mongoose.model(
    'Product',
    productSchema
);