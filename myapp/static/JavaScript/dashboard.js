// DASHBOARD DATA LOAD
window.onload = function () {

    const boxes = document.querySelectorAll("#box");

    // ASSIGNMENT
    boxes[0].children[1].textContent =
        "Pending: " + (localStorage.getItem("assignmentPending") || 0);

    boxes[0].children[2].textContent =
        "Due Today: " + (localStorage.getItem("assignmentToday") || 0);


    // ATTENDANCE
    boxes[1].children[1].textContent =
        "Present: " + (localStorage.getItem("presentCount") || 0) +
        " | Absent: " + (localStorage.getItem("absentCount") || 0);

    boxes[1].children[2].textContent =
        "Percentage: " + (localStorage.getItem("attendancePercent") || 0) + "%";


    // HABITS
    boxes[2].children[1].textContent =
        "Habits: " + (localStorage.getItem("habitCount") || 0);

    boxes[2].children[2].textContent =
        "Streak: " + (localStorage.getItem("habitStreak") || 0) + " days";


    // STUDY PLANNER
    boxes[3].children[1].textContent =
        "Tasks Today: " + (localStorage.getItem("tasksToday") || 0);

    boxes[3].children[2].textContent =
        "Hours Planned: " + (localStorage.getItem("hoursPlanned") || 0);


    // TIMETABLE
    boxes[4].children[1].textContent =
        "Next Class: " + (localStorage.getItem("nextClass") || "None");

    boxes[4].children[2].textContent =
        localStorage.getItem("nextClassTime") || "--";
};


// LOGOUT BUTTON
document.getElementById("log-out").addEventListener("click", () => {

    let confirmLogout = confirm("Are you sure you want to log out?");

    if (confirmLogout) {

        // Remove only login session
        localStorage.removeItem("currentUser");

        // Redirect to Django home/login page
        window.location.href = "/";
    }
});