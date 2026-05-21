// SELECT ELEMENTS
const addBtn = document.getElementById("add");
const formDiv = document.querySelector(".form");

const subjectInput = document.getElementById("subject");
const attendanceInput = document.getElementById("attendance");
const dateInput = document.getElementById("date");
const presentInput = document.getElementById("pre");

const submitBtn = document.getElementById("submit");

const tableBody = document.querySelector(".assignment-table tbody");

// SHOW / HIDE FORM
addBtn.addEventListener("click", () => {
    formDiv.classList.toggle("show");
});

// LOAD SAVED ATTENDANCE
window.addEventListener("DOMContentLoaded", () => {

    let attendanceData = JSON.parse(localStorage.getItem("attendanceData")) || [];

    attendanceData.forEach(item => {
        addAttendanceToTable(
            item.subject,
            item.attendance,
            item.date,
            item.present
        );
    });

    saveAttendanceStats();
});

// ADD ATTENDANCE
submitBtn.addEventListener("click", () => {

    const subject = subjectInput.value.trim();
    const attendance = attendanceInput.value.trim();
    const date = dateInput.value;
    const present = presentInput.value.trim().toLowerCase();

    // VALIDATION
    if (!subject || !attendance || !date || !present) {
        alert("Please fill all fields");
        return;
    }

    // VALID PRESENT / ABSENT
    if (present !== "present" && present !== "absent") {
        alert("Enter only Present or Absent");
        return;
    }

    // ADD TO TABLE
    addAttendanceToTable(subject, attendance, date, present);

    // SAVE TO LOCAL STORAGE
    let attendanceData = JSON.parse(localStorage.getItem("attendanceData")) || [];

    attendanceData.push({
        subject,
        attendance,
        date,
        present
    });

    localStorage.setItem("attendanceData", JSON.stringify(attendanceData));

    // UPDATE STATS
    saveAttendanceStats();

    // CLEAR INPUTS
    subjectInput.value = "";
    attendanceInput.value = "";
    dateInput.value = "";
    presentInput.value = "";
});

// FUNCTION TO ADD ROW
function addAttendanceToTable(subject, attendance, date, present) {

    // FORMAT DATE
    const formattedDate = new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short"
    });

    // STATUS CLASS
    const statusClass = present === "present" ? "present" : "absent";

    // CREATE ROW
    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>${subject}</td>
        <td>${attendance}</td>
        <td>${formattedDate}</td>
        <td class="${statusClass}">
            ${present.charAt(0).toUpperCase() + present.slice(1)}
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
        let attendance = row.children[1].textContent;

        // REMOVE FROM STORAGE
        let attendanceData = JSON.parse(localStorage.getItem("attendanceData")) || [];

        attendanceData = attendanceData.filter(item =>
            !(item.subject === subject && item.attendance === attendance)
        );

        localStorage.setItem("attendanceData", JSON.stringify(attendanceData));

        // REMOVE ROW
        row.remove();

        // UPDATE STATS
        saveAttendanceStats();
    }
});

// SAVE ATTENDANCE STATS
function saveAttendanceStats() {

    let rows = document.querySelectorAll(".assignment-table tbody tr");

    let present = 0;
    let absent = 0;

    rows.forEach(row => {

        let status = row.children[3].textContent.trim().toLowerCase();

        if (status === "present") {
            present++;
        }

        else if (status === "absent") {
            absent++;
        }
    });

    let total = present + absent;

    let percentage = total
        ? Math.round((present / total) * 100)
        : 0;

    localStorage.setItem("presentCount", present);
    localStorage.setItem("absentCount", absent);
    localStorage.setItem("attendancePercent", percentage);
}

// LOGOUT BUTTON
document.getElementById("log-out").addEventListener("click", () => {

    let confirmLogout = confirm("Are you sure you want to log out?");

    if (confirmLogout) {

        localStorage.removeItem("currentUser");

        // DJANGO REDIRECT
        window.location.href = "/";
    }
});