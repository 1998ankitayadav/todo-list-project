const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = [];

function renderTasks(filteredTasks = tasks) {

  taskList.innerHTML = "";

  filteredTasks.forEach((task) => {

    // Original index find karega
    const originalIndex = tasks.indexOf(task);

    const li = document.createElement("li");
    li.classList.add("task");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${task.text}</span>

      <div class="task-buttons">

        <button class="toggle" onclick="toggleTask(${originalIndex})">
          ${task.completed ? "Undo" : "Complete"}
        </button>

        <button class="edit" onclick="editTask(${originalIndex})">
          Edit
        </button>

        <button class="delete" onclick="deleteTask(${originalIndex})">
          Delete
        </button>

      </div>
    `;

    taskList.appendChild(li);
  });
}

document.getElementById("addBtn").addEventListener("click", () => {

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push({
    text: taskText,
    completed: false
  });

  taskInput.value = "";

  renderTasks();
});

function deleteTask(index) {

  tasks.splice(index, 1);

  renderTasks();
}

function toggleTask(index) {

  tasks[index].completed = !tasks[index].completed;

  renderTasks();
}

function editTask(index) {

  const updatedTask = prompt(
    "Edit your task",
    tasks[index].text
  );

  if (updatedTask !== null && updatedTask.trim() !== "") {

    tasks[index].text = updatedTask;

    renderTasks();
  }
}

function filterTasks(type) {

  if (type === "completed") {

    const completedTasks = tasks.filter(
      task => task.completed
    );

    renderTasks(completedTasks);

  }

  else if (type === "pending") {

    const pendingTasks = tasks.filter(
      task => !task.completed
    );

    renderTasks(pendingTasks);

  }

  else {

    renderTasks();
  }
}

function deleteAllTasks() {

  tasks = [];

  renderTasks();
}