const custom = require('../Scripts/custom');

describe('calculateItemTotal', () => {
    test('returns price * quantity', () => {
        expect(custom.calculateItemTotal(50, 2)).toBe(100);
    });

    test('returns 0 when quantity is 0 (boundary)', () => {
        expect(custom.calculateItemTotal(50, 0)).toBe(0);
    });

    test('throws on negative price (invalid input)', () => {
        expect(() => custom.calculateItemTotal(-5, 2)).toThrow();
    });

    test('throws on negative quantity (invalid input)', () => {
        expect(() => custom.calculateItemTotal(5, -2)).toThrow();
    });
});

describe('calculateSubtotal', () => {
    test('sums item totals across the cart', () => {
        const items = [{ price: 50, quantity: 2 }, { price: 20, quantity: 3 }];
        expect(custom.calculateSubtotal(items)).toBe(160);
    });

    test('returns 0 for an empty cart (boundary)', () => {
        expect(custom.calculateSubtotal([])).toBe(0);
    });
});

describe('calculateDiscountAmount', () => {
    test('computes a percentage discount', () => {
        expect(custom.calculateDiscountAmount(160, 10)).toBe(16);
    });

    test('returns 0 at 0% discount (boundary)', () => {
        expect(custom.calculateDiscountAmount(160, 0)).toBe(0);
    });

    test('returns full subtotal at 100% discount (boundary)', () => {
        expect(custom.calculateDiscountAmount(160, 100)).toBe(160);
    });

    test('throws when discountPercent is negative (invalid input)', () => {
        expect(() => custom.calculateDiscountAmount(160, -10)).toThrow();
    });

    test('throws when discountPercent exceeds 100 (invalid input)', () => {
        expect(() => custom.calculateDiscountAmount(160, 150)).toThrow();
    });
});

describe('calculateTaxAmount', () => {
    test('computes a percentage tax', () => {
        expect(custom.calculateTaxAmount(100, 5)).toBe(5);
    });

    test('returns 0 at 0% tax (boundary)', () => {
        expect(custom.calculateTaxAmount(100, 0)).toBe(0);
    });

    test('throws when taxPercent is negative (invalid input)', () => {
        expect(() => custom.calculateTaxAmount(100, -5)).toThrow();
    });
});

describe('calculateBulkBonus', () => {
    test('applies a 3% bonus when item count is an exact multiple of 5', () => {
        expect(custom.calculateBulkBonus(5, 160)).toBe(4.8);
    });

    test('applies no bonus one item below the threshold (boundary)', () => {
        expect(custom.calculateBulkBonus(4, 160)).toBe(0);
    });

    test('applies no bonus for an empty cart (boundary)', () => {
        expect(custom.calculateBulkBonus(0, 0)).toBe(0);
    });

    test('applies the bonus again at the next multiple of 5', () => {
        expect(custom.calculateBulkBonus(10, 200)).toBe(6);
    });
});

describe('calculateLoyaltyDiscount', () => {
    test('gives no discount at tier 0 (boundary)', () => {
        expect(custom.calculateLoyaltyDiscount(160, 0)).toBe(0);
    });

    test('gives a compounding discount at tier 1', () => {
        expect(custom.calculateLoyaltyDiscount(160, 1)).toBeCloseTo(14.5455, 3);
    });

    test('gives a larger discount at tier 2', () => {
        expect(custom.calculateLoyaltyDiscount(100, 2)).toBeCloseTo(17.3554, 3);
    });

    test('throws on a negative membership tier (invalid input)', () => {
        expect(() => custom.calculateLoyaltyDiscount(100, -1)).toThrow();
    });
});

describe('calculateShoppingBill', () => {
    test('combines subtotal, discount, bulk bonus, loyalty discount and tax', () => {
        const items = [{ price: 50, quantity: 2 }, { price: 20, quantity: 3 }];
        const bill = custom.calculateShoppingBill(items, 10, 5, 1);

        expect(bill.subtotal).toBe(160);
        expect(bill.discount).toBe(16);
        expect(bill.bulkBonus).toBe(4.8);
        expect(bill.loyaltyDiscount).toBeCloseTo(14.5455, 3);
        expect(bill.tax).toBeCloseTo(6.2327, 3);
        expect(bill.total).toBeCloseTo(130.8873, 3);
    });

    test('returns an all-zero bill for an empty cart (boundary)', () => {
        const bill = custom.calculateShoppingBill([], 10, 5, 0);
        expect(bill).toEqual({
            subtotal: 0,
            discount: 0,
            bulkBonus: 0,
            loyaltyDiscount: 0,
            tax: 0,
            total: 0,
        });
    });

    test('a 100% discount with no tax results in a total of 0 (boundary)', () => {
        const bill = custom.calculateShoppingBill([{ price: 10, quantity: 1 }], 100, 0, 0);
        expect(bill.total).toBe(0);
    });

    test('throws when an item has a negative price (invalid input)', () => {
        expect(() =>
            custom.calculateShoppingBill([{ price: -10, quantity: 1 }], 10, 5, 0)
        ).toThrow();
    });

    test('throws when discountPercent is out of range (invalid input)', () => {
        expect(() =>
            custom.calculateShoppingBill([{ price: 10, quantity: 1 }], 200, 5, 0)
        ).toThrow();
    });
});
