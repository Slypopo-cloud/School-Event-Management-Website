// Arrays to hold data
const students = [];
const events = [];

// Functions to render lists
function renderStudents() {
  const studentList = document.getElementById("student-list");
  studentList.innerHTML = "";
  students.forEach((student) => {
    const li = document.createElement("li");
    li.textContent = student.name;
    studentList.appendChild(li);
  });
}

function renderEvents() {
  const eventList = document.getElementById("event-list");
  eventList.innerHTML = "";
  events.forEach((event) => {
    const li = document.createElement("li");
    li.textContent = event.name;
    eventList.appendChild(li);
  });
}

// Initial render
document.addEventListener("DOMContentLoaded", () => {
  // Populate with default data as per instructions
  students.push({ name: "Alice Johnson" });
  students.push({ name: "Bob Smith" });
  students.push({ name: "Charlie Brown" });

  events.push({ name: "Science Fair" });
  events.push({ name: "Math Olympiad" });

  renderStudents();
  renderEvents();
});
