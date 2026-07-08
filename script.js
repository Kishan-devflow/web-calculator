const display = document.getElementById("display");
const expression = document.getElementById("expression");
const buttons = document.querySelectorAll("button");

let currentValue = "0";
let previousValue = null;
let operator = null;
let overwriteDisplay = true;

function render() {
  display.textContent = currentValue;
  if (operator && previousValue !== null) {
    expression.textContent = `${previousValue} ${operator}`;
  } else {
    expression.textContent = "";
  }
}

function reset() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  overwriteDisplay = true;
  render();
}

function appendNumber(number) {
  if (currentValue === "Error") {
    currentValue = "0";
  }

  if (overwriteDisplay) {
    currentValue = number;
    overwriteDisplay = false;
  } else {
    currentValue = currentValue === "0" ? number : currentValue + number;
  }

  render();
}

function appendDecimal() {
  if (overwriteDisplay) {
    currentValue = "0.";
    overwriteDisplay = false;
  } else if (!currentValue.includes(".")) {
    currentValue += ".";
  }
  render();
}

function toggleSign() {
  if (currentValue === "Error") return;
  currentValue = currentValue.startsWith("-")
    ? currentValue.slice(1)
    : `-${currentValue}`;
  render();
}

function percent() {
  if (currentValue === "Error") return;
  currentValue = String(Number(currentValue) / 100);
  render();
}

function deleteLast() {
  if (overwriteDisplay) return;
  if (currentValue.length <= 1) {
    currentValue = "0";
    overwriteDisplay = true;
  } else {
    currentValue = currentValue.slice(0, -1);
  }
  render();
}

function setOperator(nextOperator) {
  if (operator && !overwriteDisplay) {
    calculate();
  }

  previousValue = Number(currentValue);
  operator = nextOperator;
  overwriteDisplay = true;
  render();
}

function calculate() {
  if (operator === null || previousValue === null) return;

  const current = Number(currentValue);
  let result;

  switch (operator) {
    case "+":
      result = previousValue + current;
      break;
    case "-":
      result = previousValue - current;
      break;
    case "*":
      result = previousValue * current;
      break;
    case "/":
      if (current === 0) {
        currentValue = "Error";
        previousValue = null;
        operator = null;
        overwriteDisplay = true;
        render();
        return;
      }
      result = previousValue / current;
      break;
    default:
      return;
  }

  const rounded = Number(result.toFixed(10));
  currentValue = String(rounded);
  previousValue = null;
  operator = null;
  overwriteDisplay = true;
  render();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "number") {
      appendNumber(value);
    } else if (action === "decimal") {
      appendDecimal();
    } else if (action === "sign") {
      toggleSign();
    } else if (action === "percent") {
      percent();
    } else if (action === "delete") {
      deleteLast();
    } else if (action === "clear") {
      reset();
    } else if (action === "operator") {
      setOperator(value);
    } else if (action === "equals") {
      calculate();
    }
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    appendNumber(key);
  } else if (key === ".") {
    appendDecimal();
  } else if (["+", "-", "*", "/"].includes(key)) {
    setOperator(key);
  } else if (key === "Enter" || key === "=") {
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key.toLowerCase() === "c") {
    reset();
  }
});

render();
