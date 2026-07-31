const basic = typeof require !== 'undefined' ? require('./basic') : window.basic;
const advanced = typeof require !== 'undefined' ? require('./advanced') : window.advanced;

const BULK_BONUS_EVERY = 5;
const BULK_BONUS_PERCENT = 3;
const LOYALTY_TIER_RATE = 1.1;

function calculateItemTotal(price, quantity) {
    if (price < 0 || quantity < 0) {
        throw new Error('Price and quantity must be non-negative');
    }
    return basic.multiply(price, quantity);
}

function calculateSubtotal(items) {
    return items.reduce(
        (sum, item) => basic.add(sum, calculateItemTotal(item.price, item.quantity)),
        0
    );
}

function calculateDiscountAmount(subtotal, discountPercent) {
    if (discountPercent < 0 || discountPercent > 100) {
        throw new Error('discountPercent must be between 0 and 100');
    }
    return basic.divide(basic.multiply(subtotal, discountPercent), 100);
}

function calculateTaxAmount(amount, taxPercent) {
    if (taxPercent < 0) {
        throw new Error('taxPercent must be non-negative');
    }
    return basic.divide(basic.multiply(amount, taxPercent), 100);
}

function calculateBulkBonus(itemCount, subtotal) {
    if (itemCount > 0 && advanced.modulo(itemCount, BULK_BONUS_EVERY) === 0) {
        return basic.divide(basic.multiply(subtotal, BULK_BONUS_PERCENT), 100);
    }
    return 0;
}

function calculateLoyaltyDiscount(subtotal, membershipTier) {
    if (membershipTier < 0) {
        throw new Error('membershipTier must be non-negative');
    }
    if (membershipTier === 0) {
        return 0;
    }
    const rate = 1 - 1 / advanced.pow(LOYALTY_TIER_RATE, membershipTier);
    return basic.multiply(subtotal, rate);
}

function calculateShoppingBill(items, discountPercent, taxPercent, membershipTier) {
    const subtotal = calculateSubtotal(items);
    const itemCount = items.reduce((count, item) => basic.add(count, item.quantity), 0);

    const discount = calculateDiscountAmount(subtotal, discountPercent);
    const bulkBonus = calculateBulkBonus(itemCount, subtotal);
    const loyaltyDiscount = calculateLoyaltyDiscount(subtotal, membershipTier);

    const totalDiscount = basic.add(discount, basic.add(bulkBonus, loyaltyDiscount));
    const afterDiscount = basic.subtract(subtotal, totalDiscount);

    const tax = calculateTaxAmount(afterDiscount, taxPercent);
    const total = basic.add(afterDiscount, tax);

    return {
        subtotal,
        discount,
        bulkBonus,
        loyaltyDiscount,
        tax,
        total,
    };
}

const customCalculator = {
    calculateItemTotal,
    calculateSubtotal,
    calculateDiscountAmount,
    calculateTaxAmount,
    calculateBulkBonus,
    calculateLoyaltyDiscount,
    calculateShoppingBill,
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = customCalculator;
} else {
    window.custom = customCalculator;
}
