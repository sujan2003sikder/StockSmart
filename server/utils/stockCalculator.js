const { CATEGORY_RULES } = require('./businessRules');
const AppError = require('./AppError');

// Exact round-half-up calculation using integers
function roundRatio(numerator, denominator) {
    const n = BigInt(numerator);
    const d = BigInt(denominator);

    const result = Number(
        (2n * n + d) / (2n * d)
    );

    if (!Number.isSafeInteger(result)) {
        throw new AppError('Money value exceeds supported limit');
    }

    return result;
}

function calculateMovement(product, data) {
    const { type, quantity, unitCost } = data;

    let newQuantity = product.quantity;
    let newStockValue = product.stockValue;

    const movement = {
        type,
        quantity,
        unitCost: 0,
        unitPrice: 0,
        taxable: 0,
        gst: 0,
        costRemoved: 0,
        profit: 0
    };

    if (type === 'in') {
        newQuantity += quantity;
        newStockValue += quantity * unitCost;
        movement.unitCost = unitCost;
    }

    else if (type === 'sale') {
        if (quantity > product.quantity) {
            throw new AppError('Insufficient stock', 400);
        }

        const costRemoved = roundRatio(
            BigInt(product.stockValue) * BigInt(quantity),
            product.quantity
        );

        const lineTotal =
            BigInt(quantity) * BigInt(product.sellingPrice);

        const rate = CATEGORY_RULES[product.category].gst;

        const taxable = roundRatio(
            lineTotal * 100n,
            100 + rate
        );

        const total = Number(lineTotal);

        if (!Number.isSafeInteger(total)) {
            throw new AppError('Sale value exceeds supported limit');
        }

        const gst = total - taxable;

        newQuantity -= quantity;
        newStockValue -= costRemoved;

        movement.unitPrice = product.sellingPrice;
        movement.taxable = taxable;
        movement.gst = gst;
        movement.costRemoved = costRemoved;
        movement.profit = taxable - costRemoved;
    }

    else if (type === 'adjustment') {
        newQuantity += quantity;

        if (newQuantity < 0) {
            throw new AppError(
                'Adjustment would make stock negative', 400
            );
        }

        if (quantity < 0) {
            const removed = roundRatio(
                BigInt(product.stockValue) *
                    BigInt(Math.abs(quantity)),
                product.quantity
            );

            newStockValue -= removed;
            movement.costRemoved = removed;
        } else {
            const addedValue = product.quantity > 0
                ? roundRatio(
                    BigInt(product.stockValue) *
                        BigInt(quantity),
                    product.quantity
                )
                : 0;

            newStockValue += addedValue;
        }
    }

    if (
        !Number.isSafeInteger(newQuantity) ||
        !Number.isSafeInteger(newStockValue) ||
        newQuantity < 0 ||
        newStockValue < 0
    ) {
        throw new AppError('Invalid resulting stock values');
    }

    return {
        newQuantity,
        newStockValue,
        movement
    };
}

module.exports = {
    calculateMovement,
    roundRatio
};