const display = document.getElementById("display");

let currentInput = "0";
let previousInput = null;
let operator = null;
let waitingForOperand = false;

// تحديث شاشة الآلة الحاسبة
function updateDisplay() {
    display.textContent = currentInput;
}

// إدخال الأرقام
function inputNumber(number) {

    if (waitingForOperand) {
        currentInput = number;
        waitingForOperand = false;
    } else {
        currentInput =
            currentInput === "0"
                ? number
                : currentInput + number;
    }

    updateDisplay();
}

// إدخال الفاصلة العشرية
function inputDecimal() {

    if (waitingForOperand) {
        currentInput = "0.";
        waitingForOperand = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// اختيار العملية الحسابية
function chooseOperator(nextOperator) {

    const inputValue = Number(currentInput);

    if (operator && !waitingForOperand) {
        calculate();
    }

    previousInput = Number(currentInput);
    operator = nextOperator;
    waitingForOperand = true;
}

// تنفيذ العملية الحسابية
function calculate() {

    if (operator === null || previousInput === null) {
        return;
    }

    const currentValue = Number(currentInput);
    let result;

    switch (operator) {

        case "+":
            result = previousInput + currentValue;
            break;

        case "-":
            result = previousInput - currentValue;
            break;

        case "*":
            result = previousInput * currentValue;
            break;

        case "/":
            if (currentValue === 0) {
                currentInput = "خطأ";
                operator = null;
                previousInput = null;
                waitingForOperand = true;
                updateDisplay();
                return;
            }

            result = previousInput / currentValue;
            break;

    }

    currentInput = String(
        Number(result.toPrecision(12))
    );

    previousInput = null;
    operator = null;
    waitingForOperand = true;

    updateDisplay();
}

// النسبة المئوية
function percentage() {

    currentInput = String(Number(currentInput) / 100);

    updateDisplay();
}

// مسح جميع الأرقام
function clearCalculator() {

    currentInput = "0";
    previousInput = null;
    operator = null;
    waitingForOperand = false;

    updateDisplay();
}

// حذف آخر رقم
function deleteNumber() {

    if (waitingForOperand) {
        return;
    }

    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = "0";
    }

    updateDisplay();
}

// التعامل مع أزرار الآلة الحاسبة
document.querySelector(".buttons").addEventListener("click", function(event) {

    const button = event.target;

    if (button.dataset.number !== undefined) {
        inputNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    }

    switch (button.dataset.action) {

        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteNumber();
            break;

        case "decimal":
            inputDecimal();
            break;

        case "calculate":
            calculate();
            break;

        case "percent":
            percentage();
            break;
    }

});

// اختصارات لوحة المفاتيح
document.addEventListener("keydown", function(event) {

    if (/^[0-9]$/.test(event.key)) {
        inputNumber(event.key);
    }

    else if (event.key === ".") {
        inputDecimal();
    }

    else if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }

    else if (event.key === "Escape") {
        clearCalculator();
    }

    else if (event.key === "Backspace") {
        deleteNumber();
    }

});

updateDisplay();

