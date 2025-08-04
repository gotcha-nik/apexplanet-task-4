// Load saved tasks
document.addEventListener("DOMContentLoaded", loadTasks);

// Add Task
document.getElementById("task-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const taskInput = document.getElementById("task-input");
  const task = taskInput.value.trim();
  if (task !== "") {
    addTaskToDOM(task);
    saveTask(task);
    taskInput.value = "";
  }
});

// Add to DOM
function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.textContent = task;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = function () {
    li.remove();
    deleteTask(task);
  };

  li.appendChild(deleteBtn);
  document.getElementById("task-list").appendChild(li);
}

// Save to localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToDOM(task));
}

// Delete from localStorage
function deleteTask(taskToDelete) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task !== taskToDelete);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
