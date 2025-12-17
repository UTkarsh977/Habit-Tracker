// ===== State =====
let habits = [];
let habitChart = null;

// ===== Elements =====
const form = document.getElementById("habitForm");
const habitsContainer = document.getElementById("habitsContainer");

const activeHabitsEl = document.getElementById("activeHabits");
const streakEl = document.getElementById("totalStreak");
const completionEl = document.getElementById("completionRate");

const chartCtx = document.getElementById("habitChart");

// ===== Initialize Chart =====
function initChart() {
    const config = {
        type: "doughnut",
        data: {
            labels: ["Completed", "Pending"],
            datasets: [{
                data: [0, 0],
                backgroundColor: ["#22c55e", "#f97316"],
                borderWidth: 0
            }]
        },
        options: {
            maintainAspectRatio: false,
            cutout: "70%",
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    };
    habitChart = new Chart(chartCtx, config);
}

// ===== Update Chart =====
function updateChart() {
    const completed = habits.filter(h => h.progress >= h.goal).length;
    const pending = habits.length - completed;

    habitChart.data.datasets[0].data = [completed, pending];
    habitChart.update();
}

// ===== Render Habits =====
function renderHabits() {
    habitsContainer.innerHTML = "";

    habits.forEach(habit => {
        const card = document.createElement("div");
        card.className = "habit-card glass-effect rounded-2xl p-6";
        card.innerHTML = `
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="text-lg font-semibold">${habit.name}</h3>
                    <p class="text-sm text-gray-600">${habit.progress} / ${habit.goal}</p>
                </div>

                <button onclick="deleteHabit(${habit.id})" class="text-red-400 hover:text-red-600">
                    <i class="fas fa-trash"></i>
                </button>
            </div>

            <div class="mt-4">
                <div class="w-full bg-gray-200 rounded-full h-3">
                    <div class="bg-primary-500 h-3 rounded-full" style="width: ${(habit.progress / habit.goal) * 100}%"></div>
                </div>
            </div>

            <button onclick="incrementHabit(${habit.id})" class="mt-4 w-full bg-primary-500 text-white py-2 rounded-xl">
                Mark Progress
            </button>
        `;
        habitsContainer.appendChild(card);
    });
}

// ===== Add Habit =====
form.addEventListener("submit", e => {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();
    const goal = Number(form.querySelector("input[type='number']").value);

    if (!name || goal <= 0) return;

    habits.push({
        id: Date.now(),
        name,
        goal,
        progress: 0
    });

    form.reset();
    renderHabits();
    updateStats();
    updateChart();
});

// ===== Increment Habit =====
function incrementHabit(id) {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;

    if (habit.progress < habit.goal) habit.progress++;

    renderHabits();
    updateStats();
    updateChart();
}

// ===== Delete Habit =====
function deleteHabit(id) {
    if (!confirm("Delete this habit?")) return;

    habits = habits.filter(h => h.id !== id);
    renderHabits();
    updateStats();
    updateChart();
}

// ===== Update Stats =====
function updateStats() {
    activeHabitsEl.textContent = habits.length;

    const totalCompleted = habits.filter(h => h.progress >= h.goal).length;
    streakEl.textContent = totalCompleted;

    const completionRate = habits.length ? Math.round((totalCompleted / habits.length) * 100) : 0;
    completionEl.textContent = completionRate + "%";
}

// ===== Initialize =====
initChart();
