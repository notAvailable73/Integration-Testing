const basic = require('../Scripts/basic');
const advanced = require('../Scripts/advanced');
const custom = require('../Scripts/custom');

describe('Integration Tests', () => {
    test('calculateShoppingBill should use both basic and advanced modules', () => {
        const addSpy = jest.spyOn(basic, 'add');
        const subtractSpy = jest.spyOn(basic, 'subtract');
        const multiplySpy = jest.spyOn(basic, 'multiply');
        const divideSpy = jest.spyOn(basic, 'divide');

        const moduloSpy = jest.spyOn(advanced, 'modulo');
        const powSpy = jest.spyOn(advanced, 'pow');

        const items = [
            { price: 50, quantity: 2 },
            { price: 20, quantity: 3 },
        ];
        custom.calculateShoppingBill(items, 10, 5, 1);

        expect(addSpy).toHaveBeenCalled();
        expect(subtractSpy).toHaveBeenCalled();
        expect(multiplySpy).toHaveBeenCalled();
        expect(divideSpy).toHaveBeenCalled();
        expect(moduloSpy).toHaveBeenCalled();
        expect(powSpy).toHaveBeenCalled();

        addSpy.mockRestore();
        subtractSpy.mockRestore();
        multiplySpy.mockRestore();
        divideSpy.mockRestore();
        moduloSpy.mockRestore();
        powSpy.mockRestore();
    });

    test('calculateSubtotal delegates item totals to basic.add and basic.multiply', () => {
        const addSpy = jest.spyOn(basic, 'add');
        const multiplySpy = jest.spyOn(basic, 'multiply');

        const items = [{ price: 10, quantity: 4 }];
        const subtotal = custom.calculateSubtotal(items);

        expect(subtotal).toBe(40);
        expect(multiplySpy).toHaveBeenCalledWith(10, 4);
        expect(addSpy).toHaveBeenCalled();

        addSpy.mockRestore();
        multiplySpy.mockRestore();
    });

    test('calculateBulkBonus only calls advanced.modulo, not advanced.pow', () => {
        const moduloSpy = jest.spyOn(advanced, 'modulo');
        const powSpy = jest.spyOn(advanced, 'pow');

        custom.calculateBulkBonus(5, 100);

        expect(moduloSpy).toHaveBeenCalledWith(5, 5);
        expect(powSpy).not.toHaveBeenCalled();

        moduloSpy.mockRestore();
        powSpy.mockRestore();
    });

    test('calculateLoyaltyDiscount at tier 0 short-circuits and never calls advanced.pow', () => {
        const powSpy = jest.spyOn(advanced, 'pow');

        const discount = custom.calculateLoyaltyDiscount(100, 0);

        expect(discount).toBe(0);
        expect(powSpy).not.toHaveBeenCalled();

        powSpy.mockRestore();
    });
});
