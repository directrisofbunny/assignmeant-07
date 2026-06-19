let taskButton = document.querySelector("header button");
let taskAddboard = document.querySelector("#taskaddboard");
let taskAddButton = document.querySelector("#taskaddboard button");
let taskAddHeading = document.querySelector("#taskaddboard input");
let taskAddDiscription = document.querySelector("#taskaddboard textarea");
let colum1 = document.querySelector("#colum1");
let colum2 = document.querySelector("#colum2");
let colum3 = document.querySelector("#colum3");

let tasks = JSON.parse(localStorage.getItem("tasks"));
if (!Array.isArray(tasks)) tasks = [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTaskElement(taskData) {
  let task = document.createElement("DIV");
  let taskTop = document.createElement("DIV");
  let taskheading = document.createElement("h2");
  let discription = document.createElement("P");
  let taskBottom = document.createElement("DIV");
  let progressButton = document.createElement("BUTTON");
  let completeButton = document.createElement("BUTTON");
  let deletButton = document.createElement("BUTTON");

  task.appendChild(taskTop);
  taskTop.appendChild(taskheading);
  taskTop.appendChild(completeButton);
  task.appendChild(discription);
  task.appendChild(taskBottom);
  taskBottom.appendChild(progressButton);
  taskBottom.appendChild(deletButton);

  taskheading.innerText = taskData.title;
  discription.innerText = taskData.desc;
  progressButton.innerHTML = 'mark as progress<i class="ri-progress-3-line"></i>';
  completeButton.innerHTML = 'completed <i class="ri-checkbox-circle-line"></i>';
  deletButton.innerHTML = 'delete <i class="ri-delete-bin-line"></i>';

  task.id = "task";
  taskTop.id = "tasktop";
  taskBottom.id = "taskbottom";

  deletButton.addEventListener("click", () => {
    task.remove();
    tasks = tasks.filter(t => t.id !== taskData.id);
    saveTasks();
  });

  progressButton.addEventListener("click", () => {
    colum2.appendChild(task);
    let found = tasks.find(t => t.id === taskData.id);
    if (found) found.column = "colum2";
    saveTasks();
  });

  completeButton.addEventListener("click", () => {
    colum3.appendChild(task);
    let found = tasks.find(t => t.id === taskData.id);
    if (found) found.column = "colum3";
    saveTasks();
  });

  return task;
}

function loadTasks() {
  const columnMap = { colum1, colum2, colum3 };
  tasks.forEach(taskData => {
    let taskEl = createTaskElement(taskData);
    columnMap[taskData.column].appendChild(taskEl);
  });
}

taskButton.addEventListener("click", () => {
  taskAddboard.style.display = "flex";
});

taskAddboard.addEventListener("click", (e) => {
  if (e.target === taskAddboard) {
    taskAddboard.style.display = "none";
  }
});

taskAddButton.addEventListener("click", () => {
  let taskData = {
    id: Date.now(),
    title: taskAddHeading.value,
    desc: taskAddDiscription.value,
    column: "colum1"
  };

  tasks.push(taskData);
  saveTasks();

  let taskEl = createTaskElement(taskData);
  colum1.appendChild(taskEl);

  taskAddboard.style.display = "none";
  taskAddHeading.value = "";
  taskAddDiscription.value = "";
});

loadTasks();
