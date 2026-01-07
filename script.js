// Arrays to hold data
const students = [
    { name: 'Alice Johnson' },
    { name: 'Bob Smith' },
    { name: 'Charlie Brown' },
    { name: 'Daisy Miller' },
    { name: 'Ethan Hunt' }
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

function renderEventOptions() {
    const eventSelect = document.getElementById('event-select');
    eventSelect.innerHTML = '';
    events.forEach(event => {
        const option = document.createElement('option');
        option.value = event.name;
        option.textContent = event.name;
        eventSelect.appendChild(option);
    });
}

// Handle form submission
function handleRegistration(event) {
    event.preventDefault();
    const studentName = document.getElementById('student-name').value;
    const eventName = document.getElementById('event-select').value;
    
    if (studentName && eventName) {
        const list = document.getElementById('registration-list');
        const li = document.createElement('li');
        li.textContent = `${studentName} registered for ${eventName}`;
        list.appendChild(li);
        
        // Clear input
        document.getElementById('student-name').value = '';
    }
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    // Data population will happen in respective features
    renderStudents();
    renderEvents();
    renderEventOptions();
    
    const form = document.getElementById('registration-form');
    if (form) {
        form.addEventListener('submit', handleRegistration);
    }
});
