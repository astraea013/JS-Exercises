var numbers = [];

function insertNumber() {
  var input = document.getElementById("numInput").value;
  var num = parseFloat(input);

  if (isNaN(num)) {
    alert("Please enter a valid number.");
    return;
  }

  numbers.push(num);
  document.getElementById("numInput").value = "";

  updateResults();
}

function deleteAll() {
  numbers = [];
  document.getElementById("numInput").value = "";
  document.getElementById("numberList").innerHTML = "";
  document.getElementById("sum").textContent = "";
  document.getElementById("highest").textContent = "";
  document.getElementById("lowest").textContent = "";
}

function updateResults() {
  document.getElementById("numberList").innerHTML = numbers.join("<br>");

  var sum = 0;
  for (var i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }

  var highest = Math.max.apply(null, numbers);
  var lowest = Math.min.apply(null, numbers);

  document.getElementById("sum").textContent = sum;
  document.getElementById("highest").textContent = highest;
  document.getElementById("lowest").textContent = lowest;
}