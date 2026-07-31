function pow(x, n) {
    return Math.pow(x, n);
}
function modulo(a, b) {
    return a % b;
}

const advancedCalculator = {
    pow,
    modulo,
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = advancedCalculator;
} else {
    window.advanced = advancedCalculator;
}
