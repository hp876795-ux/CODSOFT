        let display = document.getElementById('display');
let expression = ''; 
let displayValue = '0'; 
let operatorPressed = false;

function updateDisplay() {
    display.textContent = displayValue;
}

function addNumber(num) {
    if (displayValue === '0' || operatorPressed) {
        displayValue = num;
        operatorPressed = false;
    } else {
        displayValue += num;
    }
    updateDisplay();
}

function addDecimal() {
    if (operatorPressed) {
        displayValue = '0.';
        operatorPressed = false;
    } else if (!displayValue.includes('.')) {
        displayValue += '.';
    }
    updateDisplay();
}

function setOperator(op) {
    if (operatorPressed) {
        expression = expression.slice(0, -1) + op;
    } else {
        expression += displayValue + op;
        operatorPressed = true;
    }
    updateDisplay();
}

function performMath() {
    if (operatorPressed) {
        expression = expression.slice(0, -1);
    }
    let calculation = expression
        .replace(/×/g, '*')
        .replace(/−/g, '-')
        .replace(/÷/g, '/');
    if (calculation === '') return;

    try {
        const result = new Function('return ' + calculation)();
        
        if (result === Infinity || isNaN(result)) {
             displayValue = 'Error';
        } else {
            displayValue = String(Math.round(result * 100000000) / 100000000);
        }
    } catch (e) {
        displayValue = 'Error';
    }
    expression = '';
    operatorPressed = true;
    updateDisplay();
}

function calculateResult() {
    if (!operatorPressed) {
        expression += displayValue;
    }
    performMath();
}

function clearAll() {
    expression = '';
    displayValue = '0';
    operatorPressed = false;
    updateDisplay();
}

function backspace() {
    if (displayValue === 'Error') {
        clearAll();
        return;
    }

    if (operatorPressed) {
        return;
    }

    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
    } else {
        displayValue = '0';
    }
    updateDisplay();
}

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') addNumber(e.key);
    if (e.key === '.') addDecimal();
    if (e.key === '+') setOperator('+');
    if (e.key === '-') setOperator('−');
    if (e.key === '*') {
        e.preventDefault();
        setOperator('×');
    }
    if (e.key === '/') {
        e.preventDefault();
        setOperator('÷');
    }
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculateResult();
    }
    if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
    }
    if (e.key === 'Escape') clearAll();
});

updateDisplay();