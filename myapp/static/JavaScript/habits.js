// Edit Habit Names
document.querySelectorAll(".habit-table tbody td:first-child").forEach(cell => {

    cell.addEventListener("click", function () {

        let oldValue = cell.innerHTML.trim();

        // Prevent multiple inputs
        if (cell.querySelector("input")) return;

        // Create input
        let input = document.createElement("input");
        input.type = "text";
        input.value = oldValue.replace(/<br>/g, " ");
        input.style.width = "90%";

        cell.innerHTML = "";
        cell.appendChild(input);

        input.focus();

        // Save function
        function save() {

            let newValue = input.value.trim();

            if (newValue === "") {
                newValue = oldValue;
            }

            cell.innerHTML = newValue.replace(/\n/g, "<br>");
        }

        // Save on blur
        input.addEventListener("blur", save);

        // Save on Enter
        input.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                save();
            }
        });

    });

});


// Toggle Habit Check Marks
document.querySelectorAll(".habit-table tbody td:not(:first-child)").forEach(cell => {

    cell.addEventListener("click", function () {

        if (cell.textContent.trim() === "✔") {

            cell.textContent = "";
            cell.classList.remove("done");

        } else {

            cell.textContent = "✔";
            cell.classList.add("done");
        }

        // Update dashboard stats
        saveHabitStats();
    });

});


// Save Habit Stats
function saveHabitStats() {

    let habits = document.querySelectorAll(".habit-table tbody tr").length;

    let streak = document.querySelectorAll(".done").length;

    localStorage.setItem("habitCount", habits);

    localStorage.setItem("habitStreak", streak);
}


// Run once on page load
saveHabitStats();


// Logout Button
document.getElementById("log-out").addEventListener("click", function () {

    let confirmLogout = confirm("Are you sure you want to log out?");

    if (confirmLogout) {

        // Remove current user only
        localStorage.removeItem("currentUser");

        // Redirect to login page
        window.location.href = "/";
    }

});