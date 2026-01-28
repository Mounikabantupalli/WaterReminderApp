document.addEventListener("DOMContentLoaded", function () {

    let dailyGoal = 0;
    let totalConsumed = 0;
    let reminderInterval = null;

    const goalInput = document.getElementById("goalInput");
    const waterInput = document.getElementById("waterInput");
    const progressBar = document.getElementById("progressBar");
    const statusText = document.getElementById("statusText");

    const setGoalBtn = document.getElementById("setGoalBtn");
    const addWaterBtn = document.getElementById("addWaterBtn");

    /* SET GOAL */
    setGoalBtn.addEventListener("click", function () {
        const goal = parseInt(goalInput.value);

        if (isNaN(goal) || goal <= 0) {
            alert("Please enter a valid daily goal");
            return;
        }

        dailyGoal = goal;
        totalConsumed = 0;

        progressBar.style.width = "0%";
        progressBar.innerText = "0%";

        statusText.innerText = "Daily goal set to " + dailyGoal + " ml 💧";

        startReminder(); // 🔔 START REMINDER
    });

    /* ADD WATER */
    addWaterBtn.addEventListener("click", function () {
        if (dailyGoal === 0) {
            alert("Please set your daily goal first");
            return;
        }

        const water = parseInt(waterInput.value);

        if (isNaN(water) || water <= 0) {
            alert("Enter a valid water amount");
            return;
        }

        totalConsumed += water;

        if (totalConsumed > dailyGoal) {
            totalConsumed = dailyGoal;
        }

        updateProgress();
        waterInput.value = "";
    });

    /* UPDATE PROGRESS */
    function updateProgress() {
        if (dailyGoal === 0) return;

        const percent = Math.round((totalConsumed / dailyGoal) * 100);
        progressBar.style.width = percent + "%";
        progressBar.innerText = percent + "%";

        if (percent >= 100) {
            statusText.innerText = "Goal completed! Stay hydrated!";
            stopReminder();
        }
    }

    /* START REMINDER */
    function startReminder() {
        stopReminder(); 

        reminderInterval = setInterval(function () {
            alert("⏰ Reminder: Please drink water!");
        }, 60 * 60 * 1000);
        
    }

    /* STOP REMINDER */
    function stopReminder() {
        if (reminderInterval !== null) {
            clearInterval(reminderInterval);
            reminderInterval = null;
        }
    }
});
