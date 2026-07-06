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

const addTaskButton = document.getElementById("add-task-button");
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

  console.log("taskInput:", taskInput.value);
  console.log("taskDate:", taskDate.value);
  console.log("Priority Value:", priorityValue);

  const task = {
    id: taskText.toLowerCase().replace(/\s+/g, "-") + "-" + taskDateValue,
    text: taskText,
    date: taskDateValue,
    priority: priorityValue,
  };
  taskList.push(task);
  console.log("Task List:", taskList);
  renderTasks();
});

// untuk render task
function renderTasks() {
  const toDoTable = document.getElementById("to-do-table-body");
  toDoTable.innerHTML = "";

  const selectedDate = toDoDate.value;

  taskList.forEach((task) => {
    if (task.date !== selectedDate) {
      return;
    }

    const badgeClass = task.priority ? `badge-${task.priority}` : "";
    console.log("Badge Class:", badgeClass);
    const taskPriority =
      task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="check-cell"><input type="checkbox" aria-label="Mark task as done"></td>
      <td>${task.text}</td>
      <td>${task.date}</td>
      <td><span class="badge ${badgeClass}">${taskPriority}</span></td>
      <td><button class="delete-button" type="button">Delete</button></td>
    `;
    toDoTable.appendChild(row);
  });
}

toDoDate.addEventListener("change", renderTasks);
