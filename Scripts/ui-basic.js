(function () {
    const aInput = document.getElementById('a');
    const bInput = document.getElementById('b');
    const resultBox = document.getElementById('result');

    function showResult(value) {
        resultBox.hidden = false;
        resultBox.classList.remove('error');
        resultBox.textContent = `Result: ${value}`;
    }

    function showError(message) {
        resultBox.hidden = false;
        resultBox.classList.add('error');
        resultBox.textContent = message;
    }

    function run(operation) {
        const a = parseFloat(aInput.value);
        const b = parseFloat(bInput.value);
        if (Number.isNaN(a) || Number.isNaN(b)) {
            showError('Please enter valid numbers for A and B.');
            return;
        }
        try {
            showResult(basic[operation](a, b));
        } catch (err) {
            showError(err.message);
        }
    }

    document.getElementById('btn-add').addEventListener('click', () => run('add'));
    document.getElementById('btn-subtract').addEventListener('click', () => run('subtract'));
    document.getElementById('btn-multiply').addEventListener('click', () => run('multiply'));
    document.getElementById('btn-divide').addEventListener('click', () => run('divide'));
})();
