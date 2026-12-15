export function formatMoney(paise = 0) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(paise / 100);
}

export function formatNumber(value = 0) {
    return new Intl.NumberFormat('en-IN').format(value);
}

export function formatDate(value) {
    return new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).format(new Date(value));
}

export function formatDateTime(value) {
    return new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    }).format(new Date(value));
}

export function rupeesToPaise(value) {
    const text = String(value).trim();

    if (!/^\d+(\.\d{1,2})?$/.test(text)) {
        throw new Error('Enter a valid amount with up to 2 decimal places');
    }

    const [whole, fraction = ''] = text.split('.');

    const paise = Number(whole) * 100 +
        Number(fraction.padEnd(2, '0'));

    if (!Number.isSafeInteger(paise)) {
        throw new Error('Amount exceeds supported limit');
    }

    return paise;
}