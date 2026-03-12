// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const completedCount = document.getElementById("completedCount");
const totalCount = document.getElementById("totalCount");

// Array to store tasks
let tasks = [];

// Load tasks from browser storage when page opens
function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = JSON.parse(saved);
    renderTasks();
  }
}

// Save tasks to browser storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  // Check if input is empty
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create task object
  const task = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  // Add to tasks array
  tasks.push(task);

  // Clear input
  taskInput.value = "";

  // Save and render
  saveTasks();
  renderTasks();
}

// Delete a task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

// Toggle task completion
function toggleTask(id) {
  const task = tasks.find((task) => task.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }
}

// Render/display all tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    // Create list item
    const li = document.createElement("li");
    li.className = "task-item";
    if (task.completed) {
      li.classList.add("completed");
    }

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    // Create task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    // Add elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add to task list
    taskList.appendChild(li);
  });

  // Update stats
  updateStats();
}

// Update task statistics
function updateStats() {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;

  completedCount.textContent = completed;
  totalCount.textContent = total;
}

// Event listeners
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Load tasks when page opens
loadTasks();
