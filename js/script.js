let result = document.getElementById("result");

function appendNumber(num) {
  result.value += num;
}

function appendOperator(op) {
  result.value += op;
}

function clearResult() {
  result.value = "";
}

function backspace() {
  result.value = result.value.slice(0, -1);
}

function calculate() {
  try {
    result.value = eval(result.value);
  } catch {
    result.value = "Error";
  }
}

function square() {
  try {
    let value = eval(result.value);
    result.value = value * value;
  } catch {
    result.value = "Error";
  }
}

function cube() {
  try {
    let value = eval(result.value);
    result.value = value * value * value;
  } catch {
    result.value = "Error";
  }
}
