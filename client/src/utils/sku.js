export const CATEGORY_RULES = {
    Electronics: { prefix: 'ELE', k: 1, gst: 18 },
    Stationery: { prefix: 'STA', k: 2, gst: 12 },
    Accessories: { prefix: 'ACC', k: 3, gst: 18 },
    Other: { prefix: 'OTH', k: 4, gst: 5 }
};

export const CATEGORIES = Object.keys(CATEGORY_RULES);

export function generateSKU(category, digits) {
    const rule = CATEGORY_RULES[category];

    if (!rule || !/^\d{4}$/.test(digits)) {
        return '';
    }

    const sum = digits.split('').reduce(
        (total, digit, index) =>
            total + Number(digit) * (index + 1),
        5 * rule.k
    );

    const remainder = sum % 11;

    const checksum = remainder === 10
        ? 'X'
        : String(remainder);

    return `${rule.prefix}-${digits}-${checksum}`;
}

export function validateSKU(sku, category) {
    const match = /^([A-Z]{3})-(\d{4})-([0-9X])$/.exec(sku);

    if (!match) return false;

    return generateSKU(category, match[2]) === sku;
}