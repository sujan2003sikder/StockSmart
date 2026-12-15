const mongoose = require('mongoose');

const moneyField = () => ({
    type: Number,
    default: 0,
    min: 0,
    validate: Number.isSafeInteger
});

const movementSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },

        type: {
            type: String,
            enum: ['in', 'sale', 'adjustment'],
            required: true
        },

        quantity: {
            type: Number,
            required: true,
            validate: {
                validator: Number.isSafeInteger,
                message: 'Quantity must be an integer'
            }
        },

        unitCost: moneyField(),

        unitPrice: moneyField(),

        taxable: moneyField(),

        gst: moneyField(),

        costRemoved: moneyField(),

        profit: {
            type: Number,
            default: 0,
            validate: Number.isSafeInteger
        },

        note: {
            type: String,
            trim: true,
            default: ''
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

movementSchema.pre('validate', function () {
    if (
        this.quantity === 0 ||
        (this.type !== 'adjustment' && this.quantity < 0)
    ) {
        this.invalidate('quantity', 'Invalid movement quantity');
    }
});

movementSchema.index({
    owner: 1,
    product: 1,
    createdAt: -1
});

movementSchema.index({
    owner: 1,
    type: 1,
    createdAt: -1
});

module.exports = mongoose.model(
    'Movement',
    movementSchema
);