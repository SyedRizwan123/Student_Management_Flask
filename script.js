const API_URL = "http://127.0.0.1:5000/students";

// Fetch and display students
function fetchStudents() {
  fetch(API_URL)
    .then(response => response.json())
    .then(data => {
      let studentDiv = document.getElementById("students");
      studentDiv.innerHTML = "<h3>Student List:</h3>";
      data.forEach(student => {
        studentDiv.innerHTML += `<p>ID: ${student.id} | Name: ${student.name} | Course: ${student.course}</p>`;
      });
    });
}

// Add new student
document.getElementById("studentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let newStudent = {
    id: document.getElementById("id").value,
    name: document.getElementById("name").value,
    course: document.getElementById("course").value
  };

  fetch(API_URL, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(newStudent)
  })
  .then(response => response.json())
  .then(data => {
    alert("Student Added: " + data.name);
    fetchStudents(); // refresh list
  });
});
