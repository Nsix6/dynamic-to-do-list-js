document.addEventListener("DOMContentLoaded", function () {
  const taskInput = document.getElementById("task-input");
  const addButton = document.getElementById("add-task-btn");
  const taskList = document.getElementById("task-list");

  let tasks = [];

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function loadTasks() {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      tasks = JSON.parse(storedTasks);
      tasks.forEach((taskText) => createTaskElement(taskText, false));
    }
  }

  function createTaskElement(taskText, save = true) {
    if (taskText.trim() === "") {
      alert("Please enter a task.");
      return;
    }

    const listItem = document.createElement("li");
    listItem.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Remove";
    deleteButton.classList.add("remove-btn");

    deleteButton.onclick = () => {
      taskList.removeChild(listItem);
      tasks = tasks.filter((task) => task !== taskText);
      saveTasks();
    };

    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);

    if (save) {
      tasks.push(taskText);
      saveTasks();
    }

    taskInput.value = "";
  }

  addButton.addEventListener("click", () => {
    createTaskElement(taskInput.value);
  });

  taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      createTaskElement(taskInput.value);
    }
  });

  loadTasks();
});
