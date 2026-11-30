const STORAGE_KEY = "team_board_tasks_v1";
const THEME_KEY = "team_board_theme_v1";
const COLUMNS = ["todo", "doing", "done"];

const DEFAULT_TASKS = [
  { id: "1", title: "Set up project repo", priority: "high", column: "done" },
  { id: "2", title: "Draft sprint backlog", priority: "med", column: "doing" },
  { id: "3", title: "Review PR #12", priority: "low", column: "todo" },
];

let tasks = loadTasks();

const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const priorityInput = document.getElementById("task-priority");
const columnInput = document.getElementById("task-column");
const themeToggle = document.getElementById("theme-toggle");

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_TASKS.slice();
  } catch {
    return DEFAULT_TASKS.slice();
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  localStorage.setItem(THEME_KEY, theme);
}

function moveTask(id, delta) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  const nextIndex = COLUMNS.indexOf(task.column) + delta;
  if (nextIndex < 0 || nextIndex >= COLUMNS.length) return;
  task.column = COLUMNS[nextIndex];
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function render() {
  for (const col of COLUMNS) {
    const list = document.getElementById(`list-${col}`);
    const colTasks = tasks.filter((t) => t.column === col);
    document.querySelector(`[data-count="${col}"]`).textContent = String(colTasks.length);
    list.innerHTML = "";

    for (const task of colTasks) {
      const li = document.createElement("li");
      li.className = "task-card";

      const top = document.createElement("div");
      top.className = "task-top";

      const title = document.createElement("span");
      title.className = "task-title";
      title.textContent = task.title;

      const badge = document.createElement("span");
      badge.className = `badge badge-${task.priority}`;
      badge.textContent = task.priority;

      top.append(title, badge);

      const actions = document.createElement("div");
      actions.className = "task-actions";

      const colIndex = COLUMNS.indexOf(col);
      if (colIndex > 0) {
        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.textContent = "←";
        prevBtn.ariaLabel = "Move left";
        prevBtn.onclick = () => moveTask(task.id, -1);
        actions.appendChild(prevBtn);
      }

      if (colIndex < COLUMNS.length - 1) {
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.textContent = "→";
        nextBtn.ariaLabel = "Move right";
        nextBtn.onclick = () => moveTask(task.id, 1);
        actions.appendChild(nextBtn);
      }

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "delete-btn";
      delBtn.textContent = "Delete";
      delBtn.onclick = () => deleteTask(task.id);
      actions.appendChild(delBtn);

      li.append(top, actions);
      list.appendChild(li);
    }
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  tasks.push({
    id: String(Date.now()),
    title,
    priority: priorityInput.value,
    column: columnInput.value,
  });
  saveTasks();
  titleInput.value = "";
  render();
});

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "dark" ? "light" : "dark");
});

applyTheme(localStorage.getItem(THEME_KEY) || "light");
render();
