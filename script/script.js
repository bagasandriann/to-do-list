// Untuk mengambil nama dan jabatan user
const name = prompt("Nama:");
const position = prompt("Jabatan:");

if (name === "" || position === "") {
  alert("Nama dan jabatan harus diisi!");
} else {
  document.getElementById("name").textContent = name;
  document.getElementById("position").textContent = position;
}

// Untuk setter data task dari form ke taskList
const taskList = [];

const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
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
});
