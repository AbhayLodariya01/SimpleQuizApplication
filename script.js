//Quiz Questions
const quizData = [
  {
    question: "1. What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Hyper Transfer Markup Language",
    ],
    correct: 1,
  },
  {
    question: "2. Which is a JavaScript framework?",
    options: ["React", "Laravel", "Django", "Spring Boot"],
    correct: 0,
  },
  {
    question: "3. What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Colorful Style Syntax",
      "Computer Style Sheets",
    ],
    correct: 0,
  },
];

//  DOM Elements
const question = document.getElementById("question");
const optionsList = document.getElementById("options-list");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

let index = 0;
let score = 0;
let selected = null;

// Load Question
function loadQuestion() {
  let q = quizData[index];
  question.textContent = q.question;
  optionsList.innerHTML = q.options
    .map(
      (opt, i) => `<li onclick="selectOption(this, ${i})">${opt}</li>`
    )
    .join("");
}

// Select Option
function selectOption(element, i) {
  document.querySelectorAll("li").forEach(li => li.classList.remove("selected"));
  element.classList.add("selected");
  selected = i;
}

// Next Button Click
nextBtn.onclick = () => {
  if (selected === null) {
    alert("⚠️ Please select an answer first!");
    return;
  }

  if (selected === quizData[index].correct) score++;

  selected = null;
  index++;

  if (index < quizData.length) loadQuestion();
  else showResult();
};

//  Show Result
function showResult() {
  quizBox.style.display = "none";
  resultBox.style.display = "block";
  scoreEl.textContent = `You scored ${score} out of ${quizData.length}! 🎉`;
}

// Restart Quiz
restartBtn.onclick = () => {
  index = 0;
  score = 0;
  selected = null;
  resultBox.style.display = "none";
  quizBox.style.display = "block";
  loadQuestion();
};

//  Start Quiz
loadQuestion();
