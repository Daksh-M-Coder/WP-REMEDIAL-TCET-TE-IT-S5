let tasks = [
  { id: 1, text: "Complete HTML5 Registration Form (Task 1)", completed: true },
  { id: 2, text: "Build JavaScript DOM To-Do List (Task 4)", completed: false },
  { id: 3, text: "Test Student REST API in Postman (Task 8)", completed: false }
];

let currentFilter = "all";
let editingId = null;

const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskStats = document.getElementById("taskStats");
const filterButtons = document.querySelectorAll(".filter-btn");

// 1. Add a new task
todoForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(newTask);
  taskInput.value = "";
  renderTasks();
});

// Filter tabs
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// 2. Display all tasks via DOM manipulation
function renderTasks() {
  taskList.innerHTML = "";

  const completedCount = tasks.filter((t) => t.completed).length;
  taskStats.textContent = `${completedCount} / ${tasks.length} Completed`;

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "pending") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "No tasks found in this view.";
    taskList.appendChild(emptyLi);
    return;
  }

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    const leftDiv = document.createElement("div");
    leftDiv.className = "task-left";

    // 3. Mark a task as completed
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleComplete(task.id));
    leftDiv.appendChild(checkbox);

    if (editingId === task.id) {
      const editField = document.createElement("input");
      editField.type = "text";
      editField.className = "edit-input";
      editField.value = task.text;
      editField.id = `edit-input-${task.id}`;
      leftDiv.appendChild(editField);
    } else {
      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;
      leftDiv.appendChild(span);
    }

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "task-actions";

    // 4. Update an existing task
    if (editingId === task.id) {
      const saveBtn = document.createElement("button");
      saveBtn.className = "action-btn btn-save";
      saveBtn.textContent = "Save";
      saveBtn.addEventListener("click", () => saveTaskUpdate(task.id));
      actionsDiv.appendChild(saveBtn);
    } else {
      const editBtn = document.createElement("button");
      editBtn.className = "action-btn btn-edit";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => startEdit(task.id));
      actionsDiv.appendChild(editBtn);
    }

    // 5. Delete a task
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "action-btn btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(leftDiv);
    li.appendChild(actionsDiv);
    taskList.appendChild(li);
  });
}

function toggleComplete(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

function startEdit(id) {
  editingId = id;
  renderTasks();
  const input = document.getElementById(`edit-input-${id}`);
  if (input) input.focus();
}

function saveTaskUpdate(id) {
  const input = document.getElementById(`edit-input-${id}`);
  if (!input) return;
  const updatedText = input.value.trim();
  if (updatedText !== "") {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, text: updatedText } : task
    );
  }
  editingId = null;
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  if (editingId === id) editingId = null;
  renderTasks();
}

// Initial render
renderTasks();
