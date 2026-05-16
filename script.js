const taskInput =
  document.getElementById("taskInput");

const pendingList =
  document.getElementById("pendingList");

const completedList =
  document.getElementById("completedList");

const uncompletedList =
  document.getElementById("uncompletedList");

const progressBar =
  document.getElementById("progressBar");

const progressText =
  document.getElementById("progressText");

const quote =
  document.getElementById("quote");

const quotes = [
  "Success is built daily.",
  "Small progress is still progress.",
  "Study now, shine later.",
  "Discipline beats motivation.",
  "Consistency creates champions."
];

// RANDOM QUOTE
function showQuote() {

  const random =
    Math.floor(Math.random() * quotes.length);

  quote.textContent = quotes[random];
}

showQuote();

// ADD TASK
function addTask() {

  const taskText = taskInput.value.trim();

  if(taskText === "") {

    alert("Please enter a task!");

    return;
  }

  const li =
    createTaskElement(taskText);

  pendingList.appendChild(li);

  taskInput.value = "";

  saveTasks();

  updateProgress();
}

// CREATE TASK
function createTaskElement(taskText) {

  const li =
    document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>

    <div>

      <button onclick="completeTask(this)">
        ✔
      </button>

      <button onclick="uncompleteTask(this)">
        ❌
      </button>

      <button onclick="deleteTask(this)">
        🗑
      </button>

    </div>
  `;

  return li;
}

// COMPLETE TASK
function completeTask(button) {

  const li =
    button.parentElement.parentElement;

  li.classList.remove("uncompleted");

  li.classList.add("completed");

  completedList.appendChild(li);

  saveTasks();

  updateProgress();
}

// UNCOMPLETE TASK
function uncompleteTask(button) {

  const li =
    button.parentElement.parentElement;

  li.classList.remove("completed");

  li.classList.add("uncompleted");

  uncompletedList.appendChild(li);

  saveTasks();

  updateProgress();
}

// DELETE TASK
function deleteTask(button) {

  const li =
    button.parentElement.parentElement;

  li.remove();

  saveTasks();

  updateProgress();
}

// UPDATE PROGRESS
function updateProgress() {

  const completed =
    completedList.querySelectorAll("li").length;

  const pending =
    pendingList.querySelectorAll("li").length;

  const uncompleted =
    uncompletedList.querySelectorAll("li").length;

  const total =
    completed + pending + uncompleted;

  let percent = 0;

  if(total > 0) {

    percent =
      (completed / total) * 100;
  }

  progressBar.style.width =
    percent + "%";

  progressText.textContent =
    Math.round(percent) + "% Completed";
}

// SAVE TASKS
function saveTasks() {

  const tasks = {

    pending:
      pendingList.innerHTML,

    completed:
      completedList.innerHTML,

    uncompleted:
      uncompletedList.innerHTML
  };

  localStorage.setItem(
    "studyTasks",
    JSON.stringify(tasks)
  );
}

// LOAD TASKS
function loadTasks() {

  const saved =
    JSON.parse(
      localStorage.getItem("studyTasks")
    );

  if(saved) {

    pendingList.innerHTML =
      saved.pending;

    completedList.innerHTML =
      saved.completed;

    uncompletedList.innerHTML =
      saved.uncompleted;
  }

  updateProgress();
}

loadTasks();

// DARK MODE
function toggleDarkMode() {

  document.body.classList.toggle(
    "light-mode"
  );
}

// RESET TASKS
function resetTasks() {

  const confirmReset =
    confirm("Reset all tasks?");

  if(confirmReset) {

    pendingList.innerHTML = "";

    completedList.innerHTML = "";

    uncompletedList.innerHTML = "";

    localStorage.removeItem(
      "studyTasks"
    );

    updateProgress();

    alert("✅ Tasks Reset!");
  }
}