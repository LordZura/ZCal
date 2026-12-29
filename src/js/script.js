
let currentInput = "0";
let firstNumber = null;
let operator = null;
let resetScreen = false;

function updateDisplay() {
    document.getElementById("display").textContent = currentInput;
}

function addNumber(number) {

    if (currentInput === "0" || resetScreen) {
        currentInput = number;
        resetScreen = false;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function addDecimal() {

    if (resetScreen) {
        currentInput = "0.";
        resetScreen = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {

    if (currentInput === "Error") {
        return;
    }

    if (operator !== null && !resetScreen) {
        calculate();

        if (currentInput === "Error") {
            return;
        }
    }

    firstNumber = Number(currentInput);
    operator = selectedOperator;
    resetScreen = true;
}

function calculate() {

    if (operator === null || firstNumber === null) {
        return;
    }

    let secondNumber = Number(currentInput);
    let result;

    if (operator === "+") {
        result = firstNumber + secondNumber;
    }

    else if (operator === "-") {
        result = firstNumber - secondNumber;
    }

    else if (operator === "*") {
        result = firstNumber * secondNumber;
    }

    else if (operator === "/") {

        if (secondNumber === 0) {
            currentInput = "Error";
            firstNumber = null;
            operator = null;
            resetScreen = true;

            updateDisplay();
            return;
        }

        result = firstNumber / secondNumber;
    }

    currentInput = String(Number(result.toFixed(8)));

    firstNumber = null;
    operator = null;
    resetScreen = true;

    updateDisplay();
}

function clearScreen() {

    currentInput = "0";
    firstNumber = null;
    operator = null;
    resetScreen = false;

    updateDisplay();
}

function deleteNumber() {

    if (resetScreen || currentInput === "Error") {
        currentInput = "0";
        resetScreen = false;
    } else {
        currentInput = currentInput.slice(0, -1);

        if (currentInput === "") {
            currentInput = "0";
        }
    }

    updateDisplay();
}
