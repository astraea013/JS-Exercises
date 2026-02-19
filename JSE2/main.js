function generateName() {
  var firstName = document.getElementById("firstName").value;
  var middleName = document.getElementById("middleName").value;
  var lastName = document.getElementById("lastName").value;

  if (firstName === "" || lastName === "") {
    alert("Please enter at least a first name and last name.");
    return;
  }

  var fullName = firstName + " " + middleName + " " + lastName;

  if (middleName === "") {
    fullName = firstName + " " + lastName;
  }

  document.getElementById("fullName").textContent = fullName;
}

function clearAll() {
  document.getElementById("firstName").value = "";
  document.getElementById("middleName").value = "";
  document.getElementById("lastName").value = "";
  document.getElementById("fullName").textContent = "";
}