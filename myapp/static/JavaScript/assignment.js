// Select elements
const addBtn = document.getElementById("add");
const formDiv = document.querySelector(".form");
const subjectInput = document.getElementById("subject");
const assignmentInput = document.getElementById("assignment");
const dateInput = document.getElementById("date");
const statusInput = document.getElementById("status");
const submitBtn = document.getElementById("submit");
const tableBody = document.querySelector(".assignment-table tbody");

// SHOW / HIDE FORM
addBtn.addEventListener("click", () => {
    formDiv.classList.toggle("show");
});

// LOAD SAVED ASSIGNMENTS
window.addEventListener("DOMContentLoaded", () => {
    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    assignments.forEach(item => {
        addAssignmentToTable(item.subject, item.assignment, item.date, item.status);
    });

    saveAssignmentStats();
});

// ADD ASSIGNMENT BUTTON
submitBtn.addEventListener("click", () => {

    let subject = subjectInput.value.trim();
    let assignment = assignmentInput.value.trim();
    let date = dateInput.value;
    let status = statusInput.value.trim().toLowerCase();

    // VALIDATION
    if (!subject || !assignment || !date || !status) {
        alert("Please fill all the fields");
        return;
    }

    // SAVE TO TABLE
    addAssignmentToTable(subject, assignment, date, status);

    // SAVE TO LOCAL STORAGE
    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    assignments.push({
        subject,
        assignment,
        date,
        status
    });

    localStorage.setItem("assignments", JSON.stringify(assignments));

    // UPDATE STATS
    saveAssignmentStats();

    // CLEAR INPUTS
    subjectInput.value = "";
    assignmentInput.value = "";
    dateInput.value = "";
    statusInput.value = "";
});

// FUNCTION TO ADD ASSIGNMENT ROW
function addAssignmentToTable(subject, assignment, date, status) {

    // FORMAT DATE
    const formattedDate = new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short"
    });

    // CREATE ROW
    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>${subject}</td>
        <td>${assignment}</td>
        <td>${formattedDate}</td>
        <td class="${status === "completed" ? "completed" : "pending"}">
            ${status.charAt(0).toUpperCase() + status.slice(1)}
        </td>
        <td>
            <button class="delete-row">Delete</button>
        </td>
    `;

    tableBody.appendChild(newRow);
}

// DELETE ROW
tableBody.addEventListener("click", (e) => {

    if (e.target.classList.contains("delete-row")) {

        let row = e.target.closest("tr");

        let subject = row.children[0].textContent;
        let assignment = row.children[1].textContent;

        // REMOVE FROM LOCAL STORAGE
        let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

        assignments = assignments.filter(item =>
            !(item.subject === subject && item.assignment === assignment)
        );

        localStorage.setItem("assignments", JSON.stringify(assignments));

        // REMOVE FROM TABLE
        row.remove();

        // UPDATE STATS
        saveAssignmentStats();
    }
});

// SAVE ASSIGNMENT STATS
function saveAssignmentStats() {

    let rows = document.querySelectorAll(".assignment-table tbody tr");

    let pending = 0;
    let todayDue = 0;

    let today = new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short"
    });

    rows.forEach(row => {

        let status = row.children[3].textContent.trim();

        let dueDate = row.children[2].textContent.trim();

        if (status === "Pending") {
            pending++;
        }

        if (dueDate === today) {
            todayDue++;
        }
    });

    localStorage.setItem("assignmentPending", pending);
    localStorage.setItem("assignmentToday", todayDue);
}

// LOGOUT BUTTON
document.getElementById("log-out").addEventListener("click", () => {

    let confirmLogout = confirm("Are you sure you want to log out?");

    if (confirmLogout) {

        localStorage.removeItem("currentUser");

        // DJANGO URL
        window.location.href = "/";
    }
});