function calculate() {
  var num1 = parseFloat(document.getElementById("num1").value);
  var num2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    alert("Please enter both numbers.");
    return;
  }

  document.getElementById("sum").textContent = num1 + num2;
  document.getElementById("difference").textContent = num1 - num2;
  document.getElementById("product").textContent = num1 * num2;

  if (num2 === 0) {
    document.getElementById("quotient").textContent = "Cannot divide by zero";
  } else {
    document.getElementById("quotient").textContent = num1 / num2;
  }
}

function clearAll() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("sum").textContent = "";
  document.getElementById("difference").textContent = "";
  document.getElementById("product").textContent = "";
  document.getElementById("quotient").textContent = "";
}