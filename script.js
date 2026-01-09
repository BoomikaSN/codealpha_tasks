let currentInput = "";
let expression = "";
let lastResult = null;
let justEvaluated = false;
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.type;   
    const value = button.dataset.value; 
    if (type === "number") {
      handleNumber(value);
    } else if (type === "decimal") {
      handleDecimal();
    } else if (type === "operator") {
      handleOperator(value);
    } else if (type === "action" && value === "C") {
      clearAll();
    } else if (type === "equal") {
      handleEqual();
    }
  });
});

function updateDisplay(text) {
  display.textContent = text || "0";
}

function clearAll() {
  currentInput = "";
  expression = "";
  lastResult = null;
  justEvaluated = false;
  updateDisplay("0");
}

function handleNumber(num) {
  if (justEvaluated) {
    currentInput = "";
    expression = "";
    justEvaluated = false;
  }

  if (currentInput === "0") {
    currentInput = num; 
  } else {
    currentInput += num;
  }

  updateDisplay(expression + currentInput);
}

function handleDecimal() {
  if (justEvaluated) {
    currentInput = "0";
    expression = "";
    justEvaluated = false;
  }

  if (!currentInput.includes(".")) {
    if (currentInput === "") {
      currentInput = "0.";
    } else {
      currentInput += ".";
    }
    updateDisplay(expression + currentInput);
  }
}

function handleOperator(op) {
  if (justEvaluated && currentInput !== "") {
    expression = currentInput;
    currentInput = "";
    justEvaluated = false;
  }

  if (currentInput !== "") {
    expression += currentInput;
    currentInput = "";
  } else if (expression === "" && lastResult !== null) {
    expression = String(lastResult);
  }
  if (expression === "") {
    return;
  }
  const lastChar = expression[expression.length - 1];
  if (["+", "−", "-", "×", "÷"].includes(lastChar)) {
    expression = expression.slice(0, -1) + op;
  } else {
    expression += op;
  }

  updateDisplay(expression);
}

function handleEqual() {
  let fullExpression = expression + currentInput;

  if (!fullExpression) {
    return;
  }

  let jsExpression = fullExpression
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-");
  const allowedChars = "0123456789+-*/. ";
  for (let ch of jsExpression) {
    if (!allowedChars.includes(ch)) {
      
      updateDisplay("Error");
      currentInput = "";
      expression = "";
      lastResult = null;
      return;
    }
  }

  let result;
  try {
    result = Function('"use strict"; return (' + jsExpression + ")")();
  } catch (e) {
    updateDisplay("Error");
    currentInput = "";
    expression = "";
    lastResult = null;
    return;
  }

  if (!isFinite(result)) {
    updateDisplay("Error");
    currentInput = "";
    expression = "";
    lastResult = null;
    return;
  }
  const rounded = Number(result.toFixed(10)); 
  updateDisplay(String(rounded));
  lastResult = rounded;
  currentInput = String(rounded);
  expression = "";
  justEvaluated = true;
}
