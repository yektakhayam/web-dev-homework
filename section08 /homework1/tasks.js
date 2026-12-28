// Single Source of Truth (State in memory)
let tasks = [
  { id: 1, title: "Review Session 08 notes", completed: false },
  { id: 2, title: "Build Task Tracker", completed: true },
];
let currentFilter = "all";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const filterContainer = document.querySelector("#filter-container");

function renderTasks() {
  taskList.textContent = "";

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.title;
    span.style.cursor = "pointer";
    span.dataset.action = "toggle";
    span.dataset.id = task.id;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.dataset.action = "delete";
    deleteBtn.dataset.id = task.id;

    li.append(span, deleteBtn);
    taskList.appendChild(li);
  });
}

// اضافه کردن تسک جدید
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  tasks.push({ id: Date.now(), title, completed: false });
  taskInput.value = "";
  renderTasks();
});

// Event Delegation برای تیک زدن و حذف کردن
taskList.addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  const id = Number(e.target.dataset.id);
  if (!action || !id) return;

  if (action === "toggle") {
    tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  } else if (action === "delete") {
    tasks = tasks.filter((t) => t.id !== id);
  }
  renderTasks();
});

// فیلتر کردن تسک‌ها
filterContainer.addEventListener("click", (e) => {
  const filter = e.target.dataset.filter;
  if (!filter) return;

  currentFilter = filter;
  filterContainer.querySelectorAll("button").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  renderTasks();
});

renderTasks();
