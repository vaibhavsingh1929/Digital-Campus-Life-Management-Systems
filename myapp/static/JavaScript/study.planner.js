// Make every table cell editable except headers
document.querySelectorAll("table td").forEach(cell => {

    cell.addEventListener("click", function () {

        let oldValue = cell.textContent.trim();

        // Prevent multiple inputs
        if (cell.querySelector("input")) return;

        // Create input
        let input = document.createElement("input");

        input.type = "text";
        input.value = oldValue;

        input.style.width = "90%";
        input.style.fontSize = "18px";
        input.style.textAlign = "center";

        // Replace text with input
        cell.textContent = "";
        cell.appendChild(input);

        input.focus();

        // Save function
        function save() {

            let newValue = input.value.trim();

            if (newValue === "") {
                newValue = oldValue;
            }

            cell.textContent = newValue;

            // Update dashboard stats
            saveStudyStats();
        }

        // Save on Enter
        input.addEventListener("keypress", function (e) {

            if (e.key === "Enter") {
                save();
            }
        });

        // Save on click outside
        input.addEventListener("blur", save);
    });
});


// Save Study Planner Stats
function saveStudyStats() {

    let rows = document.querySelectorAll("table tr");

    let tasksToday = 0;

    // Sunday = 0
    let today = new Date().getDay();

    rows.forEach(row => {

        let todayCell = row.children[today];

        if (
            todayCell &&
            todayCell.textContent.trim() !== "" &&
            row.rowIndex !== 0
        ) {
            tasksToday++;
        }
    });

    localStorage.setItem("tasksToday", tasksToday);

    // Example fixed value
    localStorage.setItem("hoursPlanned", 2);
}


// Run once on page load
saveStudyStats();


// LOGOUT BUTTON
document.getElementById("log-out").addEventListener("click", function () {

    let confirmLogout = confirm("Are you sure you want to log out?");

    if (confirmLogout) {

        // Remove only login session
        localStorage.removeItem("currentUser");

        // Redirect to Django login page
        window.location.href = "/";
    }
});