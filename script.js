// --- 1. POMODORO FOCUS TIMER ---
let timeLeft = 25 * 60;
let timerInterval = null;
const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("start-timer-btn");

function updateTimerDisplay() {
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");
  timerDisplay.textContent = `${mins}:${secs}`;
}

startBtn.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.textContent = "Start";
  } else {
    startBtn.textContent = "Pause";
    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        alert("25-minute focus session complete! +50 XP!");
      }
    }, 1000);
  }
});

document.getElementById("reset-timer-btn").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timeLeft = 25 * 60;
  startBtn.textContent = "Start";
  updateTimerDisplay();
});

// --- 2. UNIFIED QUESTION & FLASHCARD BANK ---
const defaultQuestions = [
  {
    subject: "Programming",
    lesson: "Lesson 1: Intro to Programming",
    question: "What does console.log() do in JavaScript?",
    choices: [
      "Prints messages or values to the developer console for testing",
      "Changes the background color of a webpage",
      "Deletes a variable permanently",
      "Creates an HTML button"
    ],
    correctIndex: 0
  },
  {
    subject: "Programming",
    lesson: "Lesson 1: Intro to Programming",
    question: "What does 'commenting out' a line of code with // do?",
    choices: [
      "Makes the code run twice as fast",
      "Tells the computer to skip running that line without deleting it",
      "Turns the text bold on the webpage",
      "Saves the file automatically"
    ],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Lesson 2: Calculations & Strings",
    question: "What does console.log('5 + 3') output when wrapped in quotes?",
    choices: ["8", "5 + 3", "Error", "undefined"],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Lesson 3: Variables",
    question: "What is the difference between declaring and assigning a variable?",
    choices: [
      "Declaring creates the variable (let x;); assigning gives it a value (x = 5;)",
      "They mean the exact same thing",
      "Assigning deletes the variable; declaring prints it",
      "Declaring only works for numbers"
    ],
    correctIndex: 0
  },
  {
    subject: "Programming",
    lesson: "Lessons 5–7: Conditionals",
    question: "In an if / else if / else chain, how many code blocks can execute?",
    choices: [
      "All of them",
      "At most ONE — the first condition that evaluates to true",
      "Always two",
      "None unless a loop is used"
    ],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Lessons 5–7: Conditionals",
    question: "What does 5 === '5' evaluate to in JavaScript?",
    choices: ["true", "false", "5", "Error"],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Lesson 9: Logical Operators",
    question: "When does the && (AND) logical operator return true?",
    choices: [
      "When at least one condition is true",
      "ONLY when BOTH conditions are true",
      "When both conditions are false",
      "Always"
    ],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Lessons 10 & 49: Loops",
    question: "What is the difference between 'break' and 'continue' inside a loop?",
    choices: [
      "'break' exits the loop completely; 'continue' skips only the current turn",
      "They do the exact same thing",
      "'continue' stops the program; 'break' pauses for 1 second",
      "'break' only works in HTML"
    ],
    correctIndex: 0
  },
  {
    subject: "Programming",
    lesson: "Lessons 12–13: Functions",
    question: "What does the 'return' keyword do inside a function?",
    choices: [
      "Sends a value back from the function and stops its execution",
      "Refreshes the browser tab",
      "Creates a CSS border",
      "Repeats the function 10 times"
    ],
    correctIndex: 0
  },
  {
    subject: "Programming",
    lesson: "Chapters 16 & 53: Arrays",
    question: "Which array method adds a new item to the END of an array?",
    choices: [".unshift()", ".push()", ".pop()", ".shift()"],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Chapter 53: Array Operations (2)",
    question: "Which array method removes the FIRST item from the beginning of an array?",
    choices: [".pop()", ".shift()", ".unshift()", ".reverse()"],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Chapter 50: Arrays (3)",
    question: "What does ['HTML', 'CSS', 'JS'].indexOf('CSS') return?",
    choices: ["0", "1", "2", "true"],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Chapters 18 & 44: HTML",
    question: "Which HTML tag connects an external style.css file to index.html?",
    choices: [
      "<script src='style.css'>",
      "<link rel='stylesheet' href='style.css'>",
      "<css href='style.css'>",
      "<style src='style.css'>"
    ],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Chapters 19 & 35: CSS",
    question: "Which CSS property adds space INSIDE an element's border?",
    choices: ["margin", "padding", "gap", "border-radius"],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Chapter 38: Modulo",
    question: "What does 17 % 5 evaluate to?",
    choices: ["3", "2", "12", "5"],
    correctIndex: 1
  },
  {
    subject: "Programming",
    lesson: "Chapter 40: const",
    question: "What happens if you try to reassign a variable declared with 'const'?",
    choices: [
      "It updates normally",
      "JavaScript throws a TypeError because const cannot be reassigned",
      "It turns into an array",
      "It deletes the variable"
    ],
    correctIndex: 1
  },
  {
    subject: "English",
    lesson: "Academic Writing",
    question: "What is a thesis statement in an essay?",
    choices: [
      "The final concluding sentence",
      "The main argument or central claim of the essay, usually at the end of the introduction",
      "A list of sources at the end",
      "A transition word between paragraphs"
    ],
    correctIndex: 1
  },
  {
    subject: "English",
    lesson: "Literary Devices",
    question: "What is the difference between a simile and a metaphor?",
    choices: [
      "A simile compares using 'like' or 'as'; a metaphor states one thing IS another",
      "A metaphor uses 'like' or 'as'; a simile never compares",
      "They are identical",
      "Similes only appear in non-fiction"
    ],
    correctIndex: 0
  },
  {
    subject: "History",
    lesson: "Historical Thinking",
    question: "What is a primary source in history?",
    choices: [
      "A modern textbook summary",
      "A firsthand record created during the time period being studied (e.g., letters, treaties)",
      "An encyclopedia article written centuries later",
      "A fictional movie"
    ],
    correctIndex: 1
  },
  {
    subject: "History",
    lesson: "Historical Context",
    question: "Why is historical context important when analyzing an event?",
    choices: [
      "It explains the political, social, and economic conditions surrounding the event",
      "It replaces the need for evidence",
      "It only applies to modern technology",
      "It tells us the exact page number in a textbook"
    ],
    correctIndex: 0
  }
];

let customQuestions = JSON.parse(localStorage.getItem("studyHubCustomQuiz")) || [
  {
    subject: "Custom",
    lesson: "My Custom Cards",
    question: "Click '+ Add Custom Question' below to create your own quiz or flashcard!",
    choices: [
      "Saved automatically in your browser!",
      "Deleted on refresh",
      "Only works offline",
      "Requires a paid account"
    ],
    correctIndex: 0
  }
];

// --- 3. STATE, XP & MODE LOGIC ---
let activeMode = "quiz";
let activeSubject = "Programming";
let currentIndex = 0;
let answeredCurrent = false;

let streak = Number(localStorage.getItem("studyHubStreak")) || 0;
let xp = Number(localStorage.getItem("studyHubXP")) || 0;

const streakEl = document.getElementById("streak-count");
const xpEl = document.getElementById("xp-count");
streakEl.textContent = streak;
xpEl.textContent = xp;

function getList() {
  if (activeSubject === "Custom") return customQuestions;
  return defaultQuestions.filter(item => item.subject === activeSubject);
}

function renderArena() {
  const list = getList();
  const item = list[currentIndex % list.length];
  answeredCurrent = false;

  document.getElementById("card-lesson-tag").textContent = item.lesson;
  document.getElementById("card-counter").textContent = `${(currentIndex % list.length) + 1} / ${list.length}`;
  document.getElementById("question-text").textContent = item.question;

  const choicesGrid = document.getElementById("quiz-choices");
  const feedbackEl = document.getElementById("quiz-feedback");
  const flashcardAnsBox = document.getElementById("flashcard-answer-box");
  const flipBtn = document.getElementById("flip-btn");
  const nextBtn = document.getElementById("next-btn");

  feedbackEl.textContent = "";
  flashcardAnsBox.classList.add("hidden");

  if (activeMode === "quiz") {
    choicesGrid.classList.remove("hidden");
    flipBtn.classList.add("hidden");
    nextBtn.textContent = "Next Question →";
    choicesGrid.innerHTML = "";

    const letters = ["A", "B", "C", "D"];
    item.choices.forEach((choiceText, idx) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.textContent = `${letters[idx]}. ${choiceText}`;

      btn.addEventListener("click", () => {
        if (answeredCurrent) return;
