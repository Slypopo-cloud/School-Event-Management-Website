// Arrays to hold data
const students = [
    { name: 'Alice Johnson' },
    { name: 'Bob Smith' },
    { name: 'Charlie Brown' }
];
const events = [
    { name: 'Science Fair' },
    { name: 'Math Olympiad' }
];

// Functions to render lists
function renderStudents() {
    const studentList = document.getElementById('student-list');
    studentList.innerHTML = '';
    students.forEach(student => {
        const li = document.createElement('li');
        li.textContent = student.name;
        studentList.appendChild(li);
    });
}

function renderEvents() {
    const eventList = document.getElementById('event-list');
    eventList.innerHTML = '';
    events.forEach(event => {
        const li = document.createElement('li');
        li.textContent = event.name;
        eventList.appendChild(li);
    });
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    // Data population will happen in respective features
    renderStudents();
    renderEvents();
});
