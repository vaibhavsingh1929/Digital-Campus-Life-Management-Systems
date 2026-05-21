// Make all timetable cells editable on click
document.querySelectorAll("tbody td").forEach(cell => {

    // Skip lunch break row
    if (cell.parentElement.classList.contains("lunch-row")) return;

    cell.addEventListener("click", function () {

        let oldValue = cell.textContent.trim();

        // Prevent multiple inputs
        if (cell.querySelector("input")) return;

        // Create input
        let input = document.createElement("input");
        input.type = "text";
        input.value = oldValue;

        input.style.width = "90%";
        input.style.padding = "5px";
        input.style.textAlign = "center";

        // Replace cell content with input
        cell.textContent = "";
        cell.appendChild(input);

        input.focus();

        // Save on Enter
        input.addEventListener("keypress", function (e) {

            if (e.key === "Enter") {
                saveChanges();
            }
        });

        // Save when clicked outside
        input.addEventListener("blur", saveChanges);

        function saveChanges() {

            let newValue = input.value.trim();

            // Prevent empty values
            if (newValue === "") {
                newValue = oldValue;
            }

            cell.textContent = newValue;

            // Update dashboard next class
            saveNextClass();
        }
    });
});


// SAVE NEXT CLASS FOR DASHBOARD
function saveNextClass() {

    let currentHour = new Date().getHours();
    let currentMin = new Date().getMinutes();

    let currentTime = currentHour * 60 + currentMin;

    let rows = document.querySelectorAll("tbody tr");

    let nextClass = "None";
    let nextTime = "--";

    rows.forEach(row => {

        // Skip lunch row
        if (row.classList.contains("lunch-row")) return;

        let timeCell = row.children[0];

        if (!timeCell) return;

        let t = timeCell.textContent.trim();

        // Example: 9:30 - 10:30
        let start = t.split("-")[0].trim();

        let parts = start.split(":");

        let h = parseInt(parts[0]);
        let m = parseInt(parts[1]);

        let totalMinutes = h * 60 + m;

        // Get current day column
        let day = new Date().getDay();

        // JS:
        // 0 = Sunday
        // 1 = Monday
        // 2 = Tuesday

        if (day === 0) return;

        let classCell = row.children[day];

        if (
            totalMinutes > currentTime &&
            classCell &&
            classCell.textContent.trim() !== "" &&
            nextClass === "None"
        ) {

            nextClass = classCell.textContent.trim();
            nextTime = start;
        }
    });

    // Save in localStorage
    localStorage.setItem("nextClass", nextClass);
    localStorage.setItem("nextClassTime", nextTime);
}


// Run on page load
saveNextClass();


// LOGOUT BUTTON
document.getElementById("log-out").addEventListener("click", function () {

    let confirmLogout = confirm("Are you sure you want to log out?");

    if (confirmLogout) {

        // Remove only current user session
        localStorage.removeItem("currentUser");

        // Redirect to Django login page
        window.location.href = "/";
    }
});