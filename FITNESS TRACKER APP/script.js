let activities = JSON.parse(localStorage.getItem("activities")) || [];

const activityList = document.getElementById("activityList");
const totalActivities = document.getElementById("totalActivities");
const totalCalories = document.getElementById("totalCalories");
const progressBar = document.getElementById("progressBar");

const calorieGoal = 500; // daily goal

function saveToStorage() {
    localStorage.setItem("activities", JSON.stringify(activities));
}

function addActivity() {
    const name = document.getElementById("activityName").value;
    const duration = document.getElementById("duration").value;
    const calories = document.getElementById("calories").value;

    if (name === "" || duration === "" || calories === "") {
        alert("Please fill all fields");
        return;
    }

    activities.push({
        name,
        duration: Number(duration),
        calories: Number(calories)
    });

    saveToStorage();
    renderActivities();
    clearInputs();
}

function deleteActivity(index) {
    activities.splice(index, 1);
    saveToStorage();
    renderActivities();
}

function clearInputs() {
    document.getElementById("activityName").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("calories").value = "";
}

function renderActivities() {
    activityList.innerHTML = "";

    let totalCal = 0;

    activities.forEach((activity, index) => {
        totalCal += activity.calories;

        const li = document.createElement("li");
        li.innerHTML = `
            ${activity.name} - ${activity.duration} min - ${activity.calories} cal
            <button class="delete-btn" onclick="deleteActivity(${index})">X</button>
        `;
        activityList.appendChild(li);
    });

    totalActivities.textContent = activities.length;
    totalCalories.textContent = totalCal;

    updateProgress(totalCal);
    updateChart();
}

function updateProgress(totalCal) {
    let percent = (totalCal / calorieGoal) * 100;
    if (percent > 100) percent = 100;
    progressBar.style.width = percent + "%";
}

let chart;

function updateChart() {
    const ctx = document.getElementById("calorieChart").getContext("2d");

    const labels = activities.map(a => a.name);
    const data = activities.map(a => a.calories);

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Calories Burned",
                data: data,
                backgroundColor: "#667eea"
            }]
        }
    });
}

renderActivities();