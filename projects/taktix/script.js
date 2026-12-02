
function playBootChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);       // C5
    osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.14); // G5

    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    // Ignore if browser blocks autoplay audio before user click
  }
}

let loaderRunning = false;

function runBootLoader() {
  const loader = document.getElementById("loader");
  const fill = document.getElementById("loaderFill");
  const pctText = document.getElementById("loaderPercent");
  const statusText = document.getElementById("loaderStatus");

  if (!loader || loaderRunning) return;
  loaderRunning = true;

  // Reset state and show loader
  fill.style.transition = "none";
  fill.style.width = "0%";
  pctText.textContent = "0%";
  statusText.textContent = "INITIALIZING LOCAL ENGINE...";
  loader.classList.remove("hidden");

  // Re-enable smooth bar transition on next frame
  requestAnimationFrame(() => {
    fill.style.transition = "width 0.12s ease-out";
  });

  const stages = [
    { at: 25, msg: "MOUNTING LOCAL STORAGE..." },
    { at: 60, msg: "LOADING TASK & WORKOUT MODULES..." },
    { at: 90, msg: "SYNCING DAILY VITALS..." },
    { at: 100, msg: "SYSTEM READY." }
  ];

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 8;
    if (progress > 100) progress = 100;

    fill.style.width = `${progress}%`;
    pctText.textContent = `${progress}%`;

    const currentStage = stages.find(s => progress <= s.at);
    if (currentStage) statusText.textContent = currentStage.msg;

    if (progress === 100) {
      clearInterval(interval);
      playBootChime();

      setTimeout(() => {
        loader.classList.add("hidden");
        loaderRunning = false;
      }, 250);
    }
  }, 85);
}

// Trigger on page load / refresh
runBootLoader();

// Trigger when clicking the TAKTIX logo
const brandLogo = document.querySelector(".brand");
if (brandLogo) {
  brandLogo.style.cursor = "pointer";
  brandLogo.title = "Reboot Taktix";
  brandLogo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    runBootLoader();
  });
}



const STORAGE_KEY = "taktix_os_v2";

const defaultState = {
  darkMode: false,
  water: 2.5,
  focusBlocks: 2,
  notes: "Focus on progressive overload on compound lifts. Keep rest periods strict at 90s.",
  weekDays: [
    { day: "MON", done: true },
    { day: "TUE", done: true },
    { day: "WED", done: true },
    { day: "THU", done: false },
    { day: "FRI", done: false },
    { day: "SAT", done: false },
    { day: "SUN", done: false }
  ],
  tasks: [
    { id: 1, title: "Finalize Portfolio Case Study Cards", tag: "Work", priority: "High", time: "10:00", done: true },
    { id: 2, title: "JavaScript Array & DOM Practice", tag: "Study", priority: "Med", time: "14:30", done: true },
    { id: 3, title: "Creatine + 4L Hydration Check-in", tag: "Habit", priority: "High", time: "18:00", done: true },
    { id: 4, title: "Push Taktix Project to GitHub", tag: "Work", priority: "Med", time: "20:30", done: false }
  ],
  workouts: [
    { id: 101, title: "Barbell Bench Press", sets: 4, reps: 8, load: 70, doneSets: 4 },
    { id: 102, title: "Incline Dumbbell Press", sets: 3, reps: 10, load: 22.5, doneSets: 3 },
    { id: 103, title: "Lat Pulldowns", sets: 4, reps: 10, load: 55, doneSets: 2 },
    { id: 104, title: "Cable Lateral Raises", sets: 3, reps: 15, load: 10, doneSets: 0 }
  ]
};

function cloneDefaultState() {
  if (typeof structuredClone === "function") {
    return structuredClone(defaultState);
  }
  return JSON.parse(JSON.stringify(defaultState));
}

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function loadState() {
  const fallback = cloneDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fallback;

    return {
      ...fallback,
      ...parsed,
      weekDays: Array.isArray(parsed.weekDays) && parsed.weekDays.length === 7
        ? parsed.weekDays
        : fallback.weekDays,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : fallback.tasks,
      workouts: Array.isArray(parsed.workouts) ? parsed.workouts : fallback.workouts
    };
  } catch {
    return fallback;
  }
}

let state = loadState();
let activeFilter = "All";

// Rest Timer State
let selectedTimerSeconds = 90;
let timerSeconds = 90;
let timerInterval = null;

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
  const now = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  setText("lastSavedText", `● Synced to LocalStorage // ${now}`);
}

function applyTheme() {
  document.body.classList.toggle("dark", Boolean(state.darkMode));
}

function startClock() {
  const update = () => {
    const now = new Date();
    setText(
      "currentDate",
      now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
      }).toUpperCase()
    );
    setText("liveClock", now.toLocaleTimeString("en-GB"));
  };
  update();
  setInterval(update, 1000);
}

function updateVitalsAndProgress() {
  // Hydration
  const waterPct = Math.min(100, Math.round((state.water / 4.0) * 100));
  setText("waterVal", `${state.water.toFixed(1)} / 4.0 L`);
  const waterBar = document.getElementById("waterBar");
  if (waterBar) waterBar.style.width = `${waterPct}%`;

  // Focus Blocks
  const focusPct = Math.min(100, Math.round((state.focusBlocks / 4) * 100));
  setText("focusVal", `${state.focusBlocks} / 4 Sessions`);
  const focusBar = document.getElementById("focusBar");
  if (focusBar) focusBar.style.width = `${focusPct}%`;

  // Training Volume (completed sets * reps * load)
  const totalVolume = state.workouts.reduce(
    (sum, w) => sum + (Number(w.doneSets) || 0) * (Number(w.reps) || 0) * (Number(w.load) || 0),
    0
  );
  setText("volumeVal", `${totalVolume.toLocaleString()} kg Lifted`);

  // Overall Progress
  const totalTasks = state.tasks.length;
  const doneTasks = state.tasks.filter(t => t.done).length;
  const totalWorkouts = state.workouts.length;
  const doneWorkouts = state.workouts.filter(w => w.doneSets >= w.sets).length;

  const total = totalTasks + totalWorkouts;
  const completed = doneTasks + doneWorkouts;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  setText("progressHeading", `OVERALL DAILY EXECUTION // ${pct}%`);
  setText("progressPercent", `${pct}%`);
  const progressBar = document.getElementById("progressBar");
  if (progressBar) progressBar.style.width = `${pct}%`;
  setText("progressCount", `${completed} of ${total} objectives completed today`);

  setText("taskStats", `${doneTasks}/${totalTasks}`);
  setText("workoutStats", `${doneWorkouts}/${totalWorkouts}`);
}

function renderAll() {
  // Render Tasks
  const taskList = document.getElementById("taskList");
  if (taskList) {
    taskList.innerHTML = "";
    const filtered = activeFilter === "All"
      ? state.tasks
      : state.tasks.filter(t => t.tag === activeFilter);

    if (filtered.length === 0) {
      taskList.innerHTML = `<li class="empty-msg">No tasks in this category.</li>`;
    } else {
      filtered.forEach(task => {
        const li = document.createElement("li");
        li.className = `item-row ${task.done ? "done" : ""}`;
        li.innerHTML = `
          <div class="item-left" onclick="toggleTask('${escapeAttr(task.id)}')">
            <span class="checkbox">${task.done ? "✓" : ""}</span>
            <span class="item-title">${escapeHtml(task.title)}</span>
          </div>
          <div class="item-right">
            <span class="pill prio-${escapeHtml(task.priority)}">${escapeHtml(task.priority)}</span>
            <span class="pill">${escapeHtml(task.tag)}</span>
            ${task.time ? `<span class="pill">${escapeHtml(task.time)}</span>` : ""}
            <button type="button" class="delete-btn" onclick="deleteTask('${escapeAttr(task.id)}')" title="Delete">&times;</button>
          </div>
        `;
        taskList.appendChild(li);
      });
    }
  }

  // Render Workouts (single increment path; stop propagation on button)
  const workoutList = document.getElementById("workoutList");
  if (workoutList) {
    workoutList.innerHTML = "";
    if (state.workouts.length === 0) {
      workoutList.innerHTML = `<li class="empty-msg">No exercises logged yet.</li>`;
    } else {
      state.workouts.forEach(w => {
        const isComplete = w.doneSets >= w.sets;
        const li = document.createElement("li");
        li.className = `item-row ${isComplete ? "done" : ""}`;
        li.innerHTML = `
          <div class="item-left" onclick="incrementSet('${escapeAttr(w.id)}')">
            <span class="item-title">${escapeHtml(w.title)} — ${w.sets}×${w.reps}</span>
          </div>
          <div class="item-right">
            <span class="pill">${w.load}kg</span>
            <button type="button" class="toggle-pill" onclick="event.stopPropagation(); incrementSet('${escapeAttr(w.id)}')" title="Click to log a set">
              ${isComplete ? `✓ ${w.doneSets}/${w.sets} Sets` : `${w.doneSets}/${w.sets} Sets`}
            </button>
            <button type="button" class="delete-btn" onclick="event.stopPropagation(); deleteWorkout('${escapeAttr(w.id)}')" title="Delete">&times;</button>
          </div>
        `;
        workoutList.appendChild(li);
      });
    }
  }

  // Render Weekly Grid
  const weekGrid = document.getElementById("weekGrid");
  if (weekGrid) {
    weekGrid.innerHTML = "";
    state.weekDays.forEach((d, idx) => {
      const div = document.createElement("div");
      div.className = `day-box ${d.done ? "checked" : ""}`;
      div.innerHTML = `
        <span class="day-name">${escapeHtml(d.day)}</span>
        <span class="day-mark">${d.done ? "✓" : "·"}</span>
      `;
      div.onclick = () => {
        state.weekDays[idx].done = !state.weekDays[idx].done;
        saveState();
        renderAll();
      };
      weekGrid.appendChild(div);
    });
  }

  const scratchpad = document.getElementById("scratchpad");
  if (scratchpad) scratchpad.value = state.notes || "";

  updateVitalsAndProgress();
}

function toggleTask(id) {
  const item = state.tasks.find(t => String(t.id) === String(id));
  if (item) {
    item.done = !item.done;
    saveState();
    renderAll();
  }
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(t => String(t.id) !== String(id));
  saveState();
  renderAll();
}

function incrementSet(id) {
  const item = state.workouts.find(w => String(w.id) === String(id));
  if (item) {
    item.doneSets = item.doneSets >= item.sets ? 0 : item.doneSets + 1;
    saveState();
    renderAll();
  }
}

function deleteWorkout(id) {
  state.workouts = state.workouts.filter(w => String(w.id) !== String(id));
  saveState();
  renderAll();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(str) {
  return String(str).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

// Event Listeners
document.getElementById("themeToggle")?.addEventListener("click", () => {
  state.darkMode = !state.darkMode;
  applyTheme();
  saveState();
});

document.getElementById("waterPlus")?.addEventListener("click", () => {
  state.water = Math.min(8, +(state.water + 0.5).toFixed(1));
  saveState();
  updateVitalsAndProgress();
});

document.getElementById("waterMinus")?.addEventListener("click", () => {
  state.water = Math.max(0, +(state.water - 0.5).toFixed(1));
  saveState();
  updateVitalsAndProgress();
});

document.getElementById("focusPlus")?.addEventListener("click", () => {
  state.focusBlocks = Math.min(10, state.focusBlocks + 1);
  saveState();
  updateVitalsAndProgress();
});

document.getElementById("focusMinus")?.addEventListener("click", () => {
  state.focusBlocks = Math.max(0, state.focusBlocks - 1);
  saveState();
  updateVitalsAndProgress();
});

document.getElementById("taskFilters")?.addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter || "All";
  renderAll();
});

// Rest Timer
function updateTimerDisplay() {
  const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const secs = String(timerSeconds % 60).padStart(2, "0");
  setText("timerDisplay", `${mins}:${secs}`);
}

document.querySelectorAll(".timer-controls [data-seconds]").forEach(btn => {
  btn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    setText("timerToggleBtn", "Start");
    const nextSeconds = Number(btn.dataset.seconds);
    selectedTimerSeconds = Number.isFinite(nextSeconds) && nextSeconds > 0 ? nextSeconds : 90;
    timerSeconds = selectedTimerSeconds;
    updateTimerDisplay();
  });
});

document.getElementById("timerToggleBtn")?.addEventListener("click", () => {
  const btn = document.getElementById("timerToggleBtn");
  if (!btn) return;

  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    btn.textContent = "Start";
    return;
  }

  if (timerSeconds <= 0) {
    timerSeconds = selectedTimerSeconds;
    updateTimerDisplay();
  }

  btn.textContent = "Pause";
  timerInterval = setInterval(() => {
    if (timerSeconds > 1) {
      timerSeconds--;
      updateTimerDisplay();
    } else {
      timerSeconds = 0;
      updateTimerDisplay();
      clearInterval(timerInterval);
      timerInterval = null;
      btn.textContent = "Done!";
    }
  }, 1000);
});

// Forms
document.getElementById("taskForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const titleEl = document.getElementById("taskInput");
  const title = titleEl ? titleEl.value.trim() : "";
  const tag = document.getElementById("taskTag")?.value || "Work";
  const priority = document.getElementById("taskPriority")?.value || "Med";
  const time = document.getElementById("taskTime")?.value || "";
  if (!title) return;

  state.tasks.push({
    id: createId(),
    title,
    tag,
    priority,
    time,
    done: false
  });
  if (titleEl) titleEl.value = "";
  saveState();
  renderAll();
});

document.getElementById("workoutForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const titleEl = document.getElementById("workoutInput");
  const title = titleEl ? titleEl.value.trim() : "";
  const sets = Math.max(1, Number(document.getElementById("workoutSets")?.value) || 3);
  const reps = Math.max(1, Number(document.getElementById("workoutReps")?.value) || 10);
  const load = Math.max(0, Number(document.getElementById("workoutLoad")?.value) || 0);
  if (!title) return;

  state.workouts.push({
    id: createId(),
    title,
    sets,
    reps,
    load,
    doneSets: 0
  });
  if (titleEl) titleEl.value = "";
  saveState();
  renderAll();
});

document.getElementById("scratchpad")?.addEventListener("input", e => {
  state.notes = e.target.value;
  saveState();
});

document.getElementById("exportBtn")?.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "taktix-backup.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("clearCompletedBtn")?.addEventListener("click", () => {
  state.tasks = state.tasks.filter(t => !t.done);
  state.workouts = state.workouts.filter(w => w.doneSets < w.sets);
  saveState();
  renderAll();
});

document.getElementById("resetDemoBtn")?.addEventListener("click", () => {
  state = cloneDefaultState();
  applyTheme();
  saveState();
  renderAll();
});

applyTheme();
startClock();
updateTimerDisplay();
renderAll();