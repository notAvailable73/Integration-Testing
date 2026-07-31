// Driver: exercises Scripts/custom.js directly through plain Node `require` calls,
// with no DOM/browser and no custom.html involved. This stands in for the not-yet-built
// UI layer and proves the Custom Calculator module works correctly on its own before it
// is wired into the web pages.
const custom = require('../Scripts/custom');

describe('Driver: Custom Calculator (pre-UI)', () => {
    test('drives a small grocery run (no bulk bonus, no loyalty tier)', () => {
        const items = [
            { price: 10, quantity: 1 },
            { price: 5, quantity: 2 },
        ];
        const bill = custom.calculateShoppingBill(items, 0, 0, 0);

        expect(bill.subtotal).toBe(20);
        expect(bill.total).toBe(20);
    });

    test('drives a discounted, taxed, loyalty-tier purchase', () => {
        const items = [
            { price: 50, quantity: 2 },
            { price: 20, quantity: 3 },
        ];
        const bill = custom.calculateShoppingBill(items, 10, 5, 1);

        expect(bill.subtotal).toBe(160);
        expect(bill.discount).toBe(16);
        expect(bill.bulkBonus).toBe(4.8);
        expect(bill.loyaltyDiscount).toBeCloseTo(14.5455, 3);
        expect(bill.total).toBeCloseTo(130.8873, 3);
    });

    test('drives a bulk order that crosses the 5-item bonus threshold', () => {
        const items = [{ price: 20, quantity: 5 }];
        const bill = custom.calculateShoppingBill(items, 0, 0, 0);

        expect(bill.subtotal).toBe(100);
        expect(bill.bulkBonus).toBe(3);
        expect(bill.total).toBe(97);
    });

    test('drives an empty cart checkout (boundary)', () => {
        const bill = custom.calculateShoppingBill([], 10, 5, 2);

        expect(bill.total).toBe(0);
    });

    test('rejects an invalid cart before any total is produced (invalid input)', () => {
        const items = [{ price: 10, quantity: -1 }];

        expect(() => custom.calculateShoppingBill(items, 10, 5, 0)).toThrow();
    });
});
