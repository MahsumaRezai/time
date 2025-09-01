let workTime = 25 * 60; // 25 minutes
let breakTime = 5 * 60; // 5 minutes
let time = workTime;
let isRunning = false;
let isWork = true;
let timerInterval;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const statusText = document.getElementById("status-text");

// task
const taskInput = document.getElementById("taskInput");
const setTaskBtn = document.getElementById("setTask");
const taskText = document.getElementById("taskText");

setTaskBtn.addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (task) {
    taskText.textContent = task;
    taskInput.value = "";
  } else {
    taskText.textContent = "هنوز وارد نشده";
  }
});

function updateDisplay() {
  const minutes = Math.floor(time / 60).toString().padStart(2, '0');
  const seconds = (time % 60).toString().padStart(2, '0');
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timerInterval = setInterval(() => {
      if (time > 0) {
        time--;
        updateDisplay();
      } else {
        clearInterval(timerInterval);
        isRunning = false;
        isWork = !isWork;
        time = isWork ? workTime : breakTime;
        statusText.textContent = isWork ? "⏱ زمان کار" : "🛋 زمان استراحت";
        updateDisplay();
      }
    }, 1000);
  }
}

function pauseTimer() {
  isRunning = false;
  clearInterval(timerInterval);
}

function resetTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  time = isWork ? workTime : breakTime;
  updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// اولیه
updateDisplay();
