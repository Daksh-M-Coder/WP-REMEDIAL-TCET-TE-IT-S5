function calculate(operation) {
  const rawA = document.getElementById("num1").value;
  const rawB = document.getElementById("num2").value;
  const exprEl = document.getElementById("expressionDisplay");
  const resEl = document.getElementById("resultDisplay");

  resEl.classList.remove("error");

  if (rawA === "" || rawB === "") {
    exprEl.textContent = "Input Required";
    resEl.textContent = "Enter both numbers";
    resEl.classList.add("error");
    return;
  }

  const a = parseFloat(rawA);
  const b = parseFloat(rawB);
  let symbol = "";
  let answer = 0;

  switch (operation) {
    case "add":
      symbol = "+";
      answer = a + b;
      break;
    case "sub":
      symbol = "-";
      answer = a - b;
      break;
    case "mul":
      symbol = "×";
      answer = a * b;
      break;
    case "div":
      symbol = "÷";
      if (b === 0) {
        exprEl.textContent = `${a} ÷ 0`;
        resEl.textContent = "Cannot divide by zero";
        resEl.classList.add("error");
        return;
      }
      answer = a / b;
      break;
    case "mod":
      symbol = "%";
      if (b === 0) {
        exprEl.textContent = `${a} % 0`;
        resEl.textContent = "Cannot perform modulus by zero";
        resEl.classList.add("error");
        return;
      }
      answer = a % b;
      break;
    default:
      return;
  }

  // Round cleanly to avoid floating-point artifacts like 0.30000000000000004
  const formattedAnswer = Number.isInteger(answer) ? answer : parseFloat(answer.toFixed(6));
  const expressionText = `${a} ${symbol} ${b} =`;

  exprEl.textContent = expressionText;
  resEl.textContent = formattedAnswer;
  addToHistory(`${a} ${symbol} ${b} = ${formattedAnswer}`);
}

function addToHistory(entry) {
  const list = document.getElementById("historyList");
  const emptyMsg = list.querySelector(".empty-msg");
  if (emptyMsg) {
    emptyMsg.remove();
  }
  const li = document.createElement("li");
  li.textContent = entry;
  list.prepend(li);
}

function clearCalc() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("expressionDisplay").textContent = "Ready";
  const resEl = document.getElementById("resultDisplay");
  resEl.classList.remove("error");
  resEl.textContent = "0";
}

function clearHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = '<li class="empty-msg">No operations performed yet.</li>';
}
