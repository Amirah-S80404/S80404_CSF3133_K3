// Error 1 (grade.html, Line 19): Script src pointed to "grades.js" instead of "grade.js".
// Error 2 (grade.html, Line 17): onclick called "showtable()" instead of "showTable()".
// Error 3 (grade.js, Line 2 & Line 3): Missing "=" in variable declarations for name and mark.
// Error 4 (grade.js, Line 3): Used ")" instead of "]" in document.forms["gradeForm"]["mark").value.
// Error 5 (grade.js, Line 4): Used "=" instead of "===" in if (name = "").
// Error 6 (grade.js, Line 7 & Line 12): Used "isNan" instead of "isNaN" and misplaced alert/return.
// Error 7 (grade.js, Line 14): Used "&&" instead of "||" in if (mark < 0 && mark > 100).
// Error 8 (grade.js, Line 16): Missing "=" in mark parseInt(mark).
// Error 9 (grade.js, Line 23-26): Missing ")" in else if, missing semicolon, lowercase "c", and missing "=" in grade "F".
// Error 10 (grade.js, Line 28 & Line 30): Used "getElementByID" instead of "getElementById" and "colour" instead of "color".
// Error 11 (grade.js, Line 38 & Line 43): Loop started at i = 1 (missing grade A) and "innerHtml" had wrong casing.

function checkMark() {
  const name = document.forms["gradeForm"]["name"].value.trim();
  const markInput = document.forms["gradeForm"]["mark"].value.trim();

  // Check empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  if (markInput === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Check non-numeric value
  if (isNaN(markInput)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  const mark = Number(markInput);

  // Check out-of-range mark
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  let grade;
  let resultColor;

  if (mark >= 80) {
    grade = "A";
    resultColor = "green";
  } else if (mark >= 65) {
    grade = "B";
    resultColor = "green";
  } else if (mark >= 50) {
    grade = "C";
    resultColor = "orange";
  } else {
    grade = "F";
    resultColor = "red";
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;
  resultEl.style.color = resultColor;

  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date().toString();

  // Prevent form submission so result stays visible
  return false;
}

function generateRandomMark() {
  const randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

// Displays all four grade ranges in a table starting at index 0
function showTable() {
  const grades = ["A", "B", "C", "F"];
  const ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table><thead><tr><th>Grade</th><th>Mark range</th></tr></thead><tbody>";

  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</tbody></table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}