const tempDisplay = document.getElementById("tempDisplay");
const resultDisplay = document.getElementById("resultDisplay");

let tempInput = "0";

const isOperator = (ch) => ["+", "-", "*", "/", "%"].includes(ch);

function _reRender() {
  tempDisplay.textContent = tempInput;
}

function handleButtonPress(value) {
  const last = tempInput.slice(-1);

  if (tempInput === "0") {
    if (!isNaN(value) || value === ".") {
      tempInput = value;
    } else if (value === "(" || value === "√(") {
      tempInput = value;
    } else if (value === "^2") {
      tempInput = "0²";
    } else if (isOperator(value) && value === "-") {
      tempInput = "-";
    }
    _reRender();
    return;
  }

  
  if (value === "^2") {
    if (/\d|\)/.test(last)) {
      tempInput += "²";
      _reRender();
    }
    return;
  }

 
  if (isOperator(last) && isOperator(value)) {
    tempInput = tempInput.slice(0, -1) + value;
    _reRender();
    return;
  }

  
  if (value === "(") {
    if (/\d|\)/.test(last)) {
      tempInput += "*(";
    } else {
      tempInput += "(";
    }
    _reRender();
    return;
  }


  if (value === "√(") {
    if (/\d|\)/.test(last)) {
      tempInput += "*√(";
    } else {
      tempInput += "√(";
    }
    _reRender();
    return;
  }

 
  if (value === ".") {
    const parts = tempInput.split(/[\+\-\*\/\%\(\)√]/);
    const lastNumber = parts[parts.length - 1];
    if (lastNumber.includes(".")) return;
  }

  tempInput += value;
  _reRender();
}


function deleteLast() {
  if (tempInput.length === 1) {
    tempInput = "0";
  } else if (tempInput.endsWith("²")) {
    tempInput = tempInput.slice(0, -1);
  } else if (tempInput.endsWith("√(")) {
    tempInput = tempInput.slice(0, -2);
  } else if (tempInput.endsWith("*√(")) {
    tempInput = tempInput.slice(0, -3);
  } else {
    tempInput = tempInput.slice(0, -1);
  }

  if (tempInput === "") tempInput = "0";
  _reRender();
}


function calculateResult() {
  try {
    let expression = tempInput;

    expression = expression
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/√\(/g, "Math.sqrt(")
      .replace(/²/g, "**2");

    const openParens = (expression.match(/\(/g) || []).length;
    const closeParens = (expression.match(/\)/g) || []).length;
    if (openParens > closeParens) {
      expression += ")".repeat(openParens - closeParens);
    }


    if (/[+\-*/%]$/.test(expression)) {
      expression = expression.slice(0, -1);
    }

  
    const result = Function(`return ${expression}`)(); 

    if (result === undefined || isNaN(result)) {
      resultDisplay.textContent = "Error";
    } else {
      resultDisplay.textContent = result;
      tempInput = String(result);
    }
    _reRender();
  } catch (e) {
    resultDisplay.textContent = "Error";
    console.error("Calc error:", e, "input:", tempInput);
  }
}


function clearAll() {
  tempInput = "0";
  resultDisplay.textContent = "0";
  tempDisplay.textContent = "0";
}
