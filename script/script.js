// Untuk mengambil nama dan jabatan user
const name = prompt("Nama:");
const position = prompt("Jabatan:");

if (name === "" || position === "") {
  alert("Nama dan jabatan harus diisi!");
} else {
  document.getElementById("name").textContent = name;
  document.getElementById("position").textContent = position;
}

document.getElementById("current-time").textContent =
  new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
const taskDate = document.getElementById("task-date");
const toDoDate = document.getElementById("todo-date");

taskDate.valueAsDate = new Date();
toDoDate.valueAsDate = new Date();

// Untuk setter data task dari form ke taskList
const taskList = [];

const taskInput = document.getElementById("task-input");
const taskPriority = document.getElementById("task-priority");
const toDoTable = document.getElementById("to-do-table-body");
const doneTable = document.getElementById("done-table-body");
const addTaskButton = document.getElementById("add-task-button");
const deleteAllButton = document.getElementById("delete-all-button");

addTaskButton.addEventListener("click", function () {
  const taskText = taskInput.value.trim();
  const taskDateValue = taskDate.value;
  const checkedRadio = taskPriority.querySelector(
    'input[name="priority"]:checked',
  );
  const priorityValue = checkedRadio ? checkedRadio.value : null;

  if (taskText === "") {
    alert("Task cannot be empty!");
    return;
  }

  if (taskDateValue < new Date().toISOString().split("T")[0]) {
    alert("Task date cannot be in the past!");
    return;
  }

  console.log("taskInput:", taskInput.value);
  console.log("taskDate:", taskDate.value);
  console.log("Priority Value:", priorityValue);

  const task = {
    id: Date.now().toString(),
    text: taskText,
    date: taskDateValue,
    priority: priorityValue,
    isDone: false,
  };
  taskList.push(task);
  console.log("Task List:", taskList);
  renderTasks();
  renderDoneTasks();

  taskInput.value = "";
});

// untuk render task
function renderTasks() {
  toDoTable.innerHTML = "";

  const selectedDate = toDoDate.value;

  taskList.forEach((task) => {
    if (task.date !== selectedDate || task.isDone === true) {
      return;
    }

    const badgeClass = task.priority ? `badge-${task.priority}` : "";
    console.log("Badge Class:", badgeClass);
    const taskPriority = task.priority
      ? task.priority.charAt(0).toUpperCase() + task.priority.slice(1)
      : "None";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="check-cell"><input type="checkbox" aria-label="Mark task as done" onchange="markTaskAsDone('${task.id}')"></td>
      <td>${task.text}</td>
      <td>${task.date}</td>
      <td><span class="badge ${badgeClass}">${taskPriority}</span></td>
      <td><button class="delete-button" type="button" onclick="deleteTask('${task.id}')">Delete</button></td>
    `;
    toDoTable.appendChild(row);
  });
}

// untuk render task yang sudah selesai
function renderDoneTasks() {
  doneTable.innerHTML = "";

  taskList.forEach((task) => {
    if (task.isDone !== true) {
      return;
    }

    const badgeClass = task.priority ? `badge-${task.priority}` : "";
    const taskPriority = task.priority
      ? task.priority.charAt(0).toUpperCase() + task.priority.slice(1)
      : "None";

    const row = document.createElement("tr");
    row.classList.add("done-row");
    row.innerHTML = `
      <td class="check-cell"><input type="checkbox" checked aria-label="Completed task"></td>
      <td>${task.text}</td>
      <td>${task.date}</td>
      <td><span class="badge ${badgeClass}">${taskPriority}</span></td>
      <td><button class="delete-button" type="button" onclick="deleteTask('${task.id}')">Delete</button></td>
      <td></td>
    `;
    doneTable.appendChild(row);
  });
}

toDoDate.addEventListener("change", renderTasks);

// untuk merubah task menjadi done
function markTaskAsDone(taskId) {
  const task = taskList.find((item) => item.id === taskId);

  console.log("Marking task as done ID: ", taskId);

  if (!task) {
    return;
  }

  task.isDone = true;
  renderTasks();
  renderDoneTasks();
}

// untuk menghapus salah satu task
function deleteTask(taskId) {
  const taskIndex = taskList.findIndex((item) => item.id === taskId);

  console.log("Deleting task ID: ", taskId);

  if (taskIndex === -1) {
    return;
  }

  taskList.splice(taskIndex, 1);
  renderTasks();
  renderDoneTasks();
}

// untuk menghapus semua task
function deleteAllTasks() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    taskList.length = 0;
    renderTasks();
    renderDoneTasks();
  }
}

deleteAllButton.addEventListener("click", deleteAllTasks);
