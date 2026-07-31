(function () {
    const itemsContainer = document.getElementById('items');
    const addItemBtn = document.getElementById('btn-add-item');
    const calculateBtn = document.getElementById('btn-calculate');
    const discountInput = document.getElementById('discount');
    const taxInput = document.getElementById('tax');
    const tierSelect = document.getElementById('tier');
    const resultBox = document.getElementById('result');

    let nextRowId = 0;

    function addItemRow(price, quantity) {
        const rowId = nextRowId++;
        const row = document.createElement('div');
        row.className = 'item-row';
        row.dataset.rowId = String(rowId);

        const priceField = document.createElement('div');
        priceField.className = 'field';
        priceField.innerHTML = `<label>Price</label>`;
        const priceInput = document.createElement('input');
        priceInput.type = 'number';
        priceInput.className = 'item-price';
        priceInput.value = price;
        priceField.appendChild(priceInput);

        const qtyField = document.createElement('div');
        qtyField.className = 'field';
        qtyField.innerHTML = `<label>Quantity</label>`;
        const qtyInput = document.createElement('input');
        qtyInput.type = 'number';
        qtyInput.className = 'item-quantity';
        qtyInput.value = quantity;
        qtyField.appendChild(qtyInput);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'danger';
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => row.remove());

        row.appendChild(priceField);
        row.appendChild(qtyField);
        row.appendChild(removeBtn);
        itemsContainer.appendChild(row);
    }

    function readItems() {
        return Array.from(itemsContainer.querySelectorAll('.item-row')).map((row) => ({
            price: parseFloat(row.querySelector('.item-price').value),
            quantity: parseFloat(row.querySelector('.item-quantity').value),
        }));
    }

    function showBill(bill) {
        resultBox.hidden = false;
        resultBox.classList.remove('error');
        resultBox.innerHTML = `
            <div class="bill-row"><span>Subtotal</span><span>${bill.subtotal.toFixed(2)}</span></div>
            <div class="bill-row"><span>Discount</span><span>-${bill.discount.toFixed(2)}</span></div>
            <div class="bill-row"><span>Bulk bonus</span><span>-${bill.bulkBonus.toFixed(2)}</span></div>
            <div class="bill-row"><span>Loyalty discount</span><span>-${bill.loyaltyDiscount.toFixed(2)}</span></div>
            <div class="bill-row"><span>Tax</span><span>+${bill.tax.toFixed(2)}</span></div>
            <div class="bill-row total"><span>Total</span><span>${bill.total.toFixed(2)}</span></div>
        `;
    }

    function showError(message) {
        resultBox.hidden = false;
        resultBox.classList.add('error');
        resultBox.textContent = message;
    }

    addItemBtn.addEventListener('click', () => addItemRow(0, 1));

    calculateBtn.addEventListener('click', () => {
        const items = readItems();
        const discountPercent = parseFloat(discountInput.value);
        const taxPercent = parseFloat(taxInput.value);
        const membershipTier = parseInt(tierSelect.value, 10);

        if (items.length === 0) {
            showError('Add at least one item to calculate a bill.');
            return;
        }
        if (items.some((item) => Number.isNaN(item.price) || Number.isNaN(item.quantity))) {
            showError('Every item needs a valid price and quantity.');
            return;
        }

        try {
            const bill = custom.calculateShoppingBill(items, discountPercent, taxPercent, membershipTier);
            showBill(bill);
        } catch (err) {
            showError(err.message);
        }
    });

    // Seed the form with two starter rows.
    addItemRow(10, 1);
    addItemRow(5, 2);
})();
