const CATEGORY_RULES = {
    Electronics: { prefix: 'ELE', k: 1, gst: 18 },
    Stationery: { prefix: 'STA', k: 2, gst: 12 },
    Accessories: { prefix: 'ACC', k: 3, gst: 18 },
    Other: { prefix: 'OTH', k: 4, gst: 5 }
};

function validateSKU(sku, category) {
    const rule = CATEGORY_RULES[category];

    if (!rule || typeof sku !== 'string') {
        return false;
    }

    const match = sku.match(
        /^(ELE|STA|ACC|OTH)-(\d{4})-([0-9X])$/
    );

    if (!match || match[1] !== rule.prefix) {
        return false;
    }

    const digits = match[2].split('').map(Number);

    const sum = digits.reduce(
        (total, digit, index) =>
            total + digit * (index + 1),
        5 * rule.k
    );

    const remainder = sum % 11;

    const expected =
        remainder === 10 ? 'X' : String(remainder);

    return match[3] === expected;
}

function isNonNegativeInteger(value) {
    return Number.isSafeInteger(value) && value >= 0;
}

module.exports = {
    CATEGORY_RULES,
    validateSKU,
    isNonNegativeInteger
};