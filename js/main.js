// Sample vocabulary data
const vocabulary = [
  {
    word: "Ephemeral",
    pos: "adj",
    meaning: "lasting for a very short time",
    example: "The beauty of cherry blossoms is ephemeral.",
  },
  {
    word: "Quixotic",
    pos: "adj",
    meaning: "exceedingly idealistic; unrealistic and impractical",
    example:
      "His quixotic quest to save the world single-handedly was admirable.",
  },
  {
    word: "Perspicuous",
    pos: "adj",
    meaning: "clearly expressed, easy to understand",
    example: "Her perspicuous explanation made the complex topic accessible.",
  },
  {
    word: "Lugubrious",
    pos: "adj",
    meaning: "looking or sounding sad and dismal",
    example: "The lugubrious music set a melancholic mood.",
  },
  {
    word: "Obstreperous",
    pos: "adj",
    meaning: "noisy and difficult to control",
    example: "The obstreperous crowd refused to be quieted.",
  },
];

let currentFlashIndex = 0;
let currentQuizIndex = 0;
let quizScore = 0;
let quizAnswers = [];

// Initialize app
document.addEventListener("DOMContentLoaded", function () {
  initWordsList();
  initFlashcards();
  updateBottomNav();
});

function showScreen(screenId) {
  // Hide all screens
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.remove("active");
  });

  // Show selected screen
  document.getElementById(screenId).classList.add("active");

  // Show back button for non-home screens
  if (screenId === "home") {
    document.getElementById("backBtn").classList.add("hidden");
  } else {
    document.getElementById("backBtn").classList.remove("hidden");
  }

  // Reset states
  if (screenId === "flashcards") initFlashcards();
  if (screenId === "quiz") initQuiz();
}

function goHome() {
  showScreen("home");
  updateNav("home");
}

function updateNav(screenId) {
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active");
  });
  event.target.closest(".nav-item").classList.add("active");
}

function updateBottomNav() {
  if (window.innerWidth <= 768) {
    document.getElementById("bottomNav").classList.add("active");
  }
}

// Today's Words List
function initWordsList() {
  const container = document.getElementById("wordsList");
  container.innerHTML = "";

  vocabulary.forEach((vocab, index) => {
    const card = document.createElement("div");
    card.className = "word-card glass-card";
    card.innerHTML = `
            <div class="word-title">${vocab.word}</div>
            <div class="word-pos">${vocab.pos}</div>
            <div class="word-meaning">${vocab.meaning}</div>
            <button class="mark-known btn" onclick="markAsKnown(${index})">
                <i class="fas fa-check"></i> Mark as Known
            </button>
        `;
    container.appendChild(card);
  });
}

function markAsKnown(index) {
  const btn = event.target.closest(".mark-known");
  btn.innerHTML = '<i class="fas fa-check-circle"></i> Known!';
  btn.style.background = "rgba(34, 197, 94, 0.4)";
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check"></i> Mark as Known';
    btn.style.background = "rgba(92, 60, 255, 0.3)";
  }, 1500);
}

// Flashcards
function initFlashcards() {
  currentFlashIndex = 0;
  showFlashcard();
}

function showFlashcard() {
  const vocab = vocabulary[currentFlashIndex];
  document.getElementById("flash-front").textContent = vocab.word;
  document.getElementById("flash-back").textContent = vocab.word;
  document.getElementById("flash-meaning-front").textContent = vocab.pos;
  document.getElementById("flash-example").textContent = `"${vocab.example}"`;
  document.getElementById("flash-progress").textContent = `${
    currentFlashIndex + 1
  } / ${vocabulary.length}`;

  // Reset flip
  document.getElementById("flashcard").classList.remove("flipped");
}

document.getElementById("flashcard").addEventListener("click", function () {
  this.classList.toggle("flipped");
});

function nextCard() {
  currentFlashIndex = (currentFlashIndex + 1) % vocabulary.length;
  showFlashcard();
}

function prevCard() {
  currentFlashIndex =
    (currentFlashIndex - 1 + vocabulary.length) % vocabulary.length;
  showFlashcard();
}

// Quiz
function initQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  quizAnswers = [];
  showQuizQuestion();
}

function showQuizQuestion() {
  const vocab = vocabulary[currentQuizIndex];
  const options = [vocab.meaning];

  // Add 3 wrong answers
  const wrongAnswers = vocabulary
    .filter((v) => v.meaning !== vocab.meaning)
    .slice(0, 3)
    .map((v) => v.meaning);
  options.push(...wrongAnswers);

  // Shuffle
  options.sort(() => Math.random() - 0.5);

  document.getElementById("quiz-question").textContent = vocab.word;

  const container = document.getElementById("quiz-options");
  container.innerHTML = "";

  options.forEach((option) => {
    const btn = document.createElement("div");
    btn.className = "quiz-option glass-card";
    btn.textContent = option;
    btn.onclick = () => selectQuizAnswer(option === vocab.meaning, option);
    container.appendChild(btn);
  });

  document.getElementById("quiz-score").innerHTML = "";
  document.getElementById("next-quiz-btn").style.display = "none";
}

function selectQuizAnswer(isCorrect, selected) {
  document.querySelectorAll(".quiz-option").forEach((opt) => {
    opt.style.pointerEvents = "none";
    if (opt.textContent === vocabulary[currentQuizIndex].meaning) {
      opt.classList.add("correct");
    } else if (opt.textContent === selected) {
      opt.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    quizScore++;
  }

  document.getElementById("next-quiz-btn").style.display = "block";
}

function nextQuiz() {
  currentQuizIndex++;
  if (currentQuizIndex < vocabulary.length) {
    showQuizQuestion();
  } else {
    showQuizResults();
  }
}

function showQuizResults() {
  const accuracy = Math.round((quizScore / vocabulary.length) * 100);
  document.getElementById("quiz-score").innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 1rem;">
            ${quizScore}/${vocabulary.length} Correct
        </div>
        <div style="font-size: 3rem; font-weight: 700; background: linear-gradient(135deg, #22c55e, #4ade80); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
            ${accuracy}%
        </div>
    `;
  document.getElementById("next-quiz-btn").style.display = "none";
}

// Responsive nav
window.addEventListener("resize", updateBottomNav);
