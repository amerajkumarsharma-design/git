const currentDisplay = document.querySelector("#current");
const historyDisplay = document.querySelector("#history");
const keys = document.querySelectorAll(".key");

let expression = "";
let justCalculated = false;

const operators = ["+", "-", "*", "/", "%"];

function formatExpression(value) {
  return value
    .replaceAll("*", "×")
    .replaceAll("/", "÷")
    .replaceAll("-", "−");
}

function updateDisplay() {
  currentDisplay.textContent = expression ? formatExpression(expression) : "0";
}

function clearCalculator() {
  expression = "";
  historyDisplay.innerHTML = "&nbsp;";
  justCalculated = false;
  updateDisplay();
}

function deleteLast() {
  expression = expression.slice(0, -1);
  justCalculated = false;
  updateDisplay();
}

function appendValue(value) {
  const lastChar = expression.slice(-1);

  if (justCalculated && !operators.includes(value)) {
    expression = "";
  }

  if (value === "." && getCurrentNumber().includes(".")) {
    return;
  }

  if (operators.includes(value)) {
    if (!expression && value !== "-") {
      return;
    }

    if (operators.includes(lastChar)) {
      expression = expression.slice(0, -1);
    }
  }

  expression += value;
  justCalculated = false;
  updateDisplay();
}

function getCurrentNumber() {
  return expression.split(/[+\-*/%]/).pop();
}

function calculate() {
  if (!expression || operators.includes(expression.slice(-1))) {
    return;
  }

  try {
    const result = Function(`"use strict"; return (${expression})`)();

    if (!Number.isFinite(result)) {
      throw new Error("Invalid calculation");
    }

    historyDisplay.textContent = formatExpression(expression);
    expression = Number.isInteger(result) ? String(result) : String(Number(result.toFixed(8)));
    justCalculated = true;
    updateDisplay();
  } catch {
    historyDisplay.textContent = "Check expression";
    expression = "";
    currentDisplay.textContent = "Error";
  }
}

function pulseKey(value) {
  const key = [...keys].find((button) => button.dataset.value === value || button.dataset.action === value);

  if (!key) {
    return;
  }

  key.classList.add("is-pressed");
  window.setTimeout(() => key.classList.remove("is-pressed"), 130);
}

keys.forEach((key) => {
  key.addEventListener("click", () => {
    const { value, action } = key.dataset;

    if (action === "clear") clearCalculator();
    if (action === "delete") deleteLast();
    if (action === "calculate") calculate();
    if (value) appendValue(value);
  });
});

window.addEventListener("keydown", (event) => {
  const { key } = event;

  if (/^[0-9.]$/.test(key) || operators.includes(key)) {
    event.preventDefault();
    appendValue(key);
    pulseKey(key);
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
    pulseKey("calculate");
  }

  if (key === "Backspace") {
    event.preventDefault();
    deleteLast();
    pulseKey("delete");
  }

  if (key === "Escape") {
    clearCalculator();
    pulseKey("clear");
  }
});

updateDisplay();
