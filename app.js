const num1Field = document.getElementById("num1");
const num2Field = document.getElementById("num2");
const resultHeading = document.getElementById("result");
const submitButton = document.getElementById("submit");

const addButton = document.getElementById("addition");
const subtractButton = document.getElementById("subtraction");
const multiplyButton = document.getElementById("multiplication");
const divideButton = document.getElementById("division");


    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    function multiply(a, b) {
        return a * b;
    }

    function divide(a, b) {
        if (b === 0) {
            return "Cannot divide by zero";
        }
        return a / b;
}

    let selectedOperation = null;

    function selectOperation(operation) {
        selectedOperation = operation;
    }

    function calculate() {
        const a = parseFloat(num1Field.value);
        const b = parseFloat(num2Field.value);

        if (selectedOperation === null) {
            resultHeading.textContent = "Result = Please choose an operation first";
            return;
        }

        if (isNaN(a) || isNaN(b)) {
            resultHeading.textContent = "Result = Please enter both numbers";
            return;
        }

        resultHeading.textContent = "Result = " + selectedOperation(a, b);
}   

addButton.addEventListener("click", function () { selectOperation(add); });
subtractButton.addEventListener("click", function () { selectOperation(subtract); });
multiplyButton.addEventListener("click", function () { selectOperation(multiply); });
divideButton.addEventListener("click", function () { selectOperation(divide); });
submitButton.addEventListener("click", calculate);
