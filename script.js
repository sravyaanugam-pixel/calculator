const display = document.getElementById("display");

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

// Change positive to negative and vice versa
function changeSign() {
    if (display.value === "") return;

    let number = parseFloat(display.value);

    if (!isNaN(number)) {
        display.value = number * -1;
    }
}

// Square function
function square() {
    if (display.value === "") return;

    let number = parseFloat(display.value);

    if (!isNaN(number)) {
        display.value = number * number;
    }
}

// Square root function
function squareRoot() {
    if (display.value === "") return;

    let number = parseFloat(display.value);

    if (!isNaN(number) && number >= 0) {
        display.value = Math.sqrt(number);
    } else {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", function (event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        appendValue(key);
    }

    // Operators
    if (key === "+" || key === "-" || key === "*" || key === "/" || key === "." || key === "%") {
        appendValue(key);
    }

    // Enter for calculation
    if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace
    if (key === "Backspace") {
        deleteLast();
    }

    // Escape to clear
    if (key === "Escape") {
        clearDisplay();
    }

    // Parentheses
    if (key === "(" || key === ")") {
        appendValue(key);
    }

});s