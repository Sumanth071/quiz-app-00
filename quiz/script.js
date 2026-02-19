const questions = [
  // Geography (12)
  { question: "What is the capital of France?", choices: ["London", "Berlin", "Paris", "Madrid"], correct: 2, category: "geography" },
  { question: "How many continents are there?", choices: ["5", "6", "7", "8"], correct: 2, category: "geography" },
  { question: "What is the largest ocean on Earth?", choices: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3, category: "geography" },
  { question: "Which country has the most population?", choices: ["India", "USA", "China", "Indonesia"], correct: 2, category: "geography" },
  { question: "What is the longest river in the world?", choices: ["Amazon", "Nile", "Yangtze", "Mississippi"], correct: 1, category: "geography" },
  { question: "Which continent is the Sahara Desert located in?", choices: ["Asia", "Australia", "Africa", "South America"], correct: 2, category: "geography" },
  { question: "What is the capital of Japan?", choices: ["Seoul", "Beijing", "Tokyo", "Bangkok"], correct: 2, category: "geography" },
  { question: "Which country is the Eiffel Tower in?", choices: ["Italy", "Spain", "France", "Germany"], correct: 2, category: "geography" },
  { question: "What is the smallest country in the world?", choices: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1, category: "geography" },
  { question: "Which mountain is the tallest in the world?", choices: ["K2", "Mount Everest", "Kilimanjaro", "Denali"], correct: 1, category: "geography" },
  { question: "What is the capital of Australia?", choices: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correct: 2, category: "geography" },
  { question: "Which ocean is the Bermuda Triangle located in?", choices: ["Pacific", "Indian", "Atlantic", "Arctic"], correct: 2, category: "geography" },
  // Science (12)
  { question: "Which planet is known as the Red Planet?", choices: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1, category: "science" },
  { question: "What is the chemical symbol for gold?", choices: ["Go", "Gd", "Au", "Ag"], correct: 2, category: "science" },
  { question: "What is the speed of light in vacuum (approx)?", choices: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1 million km/s"], correct: 0, category: "science" },
  { question: "How many bones are in the adult human body?", choices: ["186", "206", "226", "246"], correct: 1, category: "science" },
  { question: "What is H2O commonly known as?", choices: ["Salt", "Water", "Oxygen", "Hydrogen"], correct: 1, category: "science" },
  { question: "Which planet is closest to the Sun?", choices: ["Venus", "Mercury", "Mars", "Earth"], correct: 1, category: "science" },
  { question: "What is the largest organ in the human body?", choices: ["Liver", "Brain", "Heart", "Skin"], correct: 3, category: "science" },
  { question: "What force keeps us on the ground?", choices: ["Magnetism", "Gravity", "Friction", "Inertia"], correct: 1, category: "science" },
  { question: "What is the chemical symbol for iron?", choices: ["Ir", "Fe", "In", "I"], correct: 1, category: "science" },
  { question: "How many planets are in our Solar System?", choices: ["7", "8", "9", "10"], correct: 1, category: "science" },
  { question: "What gas do plants absorb from the air?", choices: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correct: 2, category: "science" },
  { question: "What is the boiling point of water in Celsius?", choices: ["90°C", "100°C", "110°C", "120°C"], correct: 1, category: "science" },
  // History (12)
  { question: "In which year did World War II end?", choices: ["1943", "1944", "1945", "1946"], correct: 2, category: "history" },
  { question: "Who wrote Romeo and Juliet?", choices: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], correct: 1, category: "history" },
  { question: "When did the Berlin Wall fall?", choices: ["1987", "1988", "1989", "1990"], correct: 2, category: "history" },
  { question: "In which year did the Titanic sink?", choices: ["1910", "1911", "1912", "1913"], correct: 2, category: "history" },
  { question: "Who was the first president of the United States?", choices: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"], correct: 2, category: "history" },
  { question: "In which year did Christopher Columbus reach the Americas?", choices: ["1490", "1492", "1494", "1500"], correct: 1, category: "history" },
  { question: "Who painted the Mona Lisa?", choices: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"], correct: 2, category: "history" },
  { question: "Which ancient wonder is still standing today?", choices: ["Colossus of Rhodes", "Lighthouse of Alexandria", "Great Pyramid of Giza", "Hanging Gardens of Babylon"], correct: 2, category: "history" },
  { question: "In which year did World War I begin?", choices: ["1912", "1913", "1914", "1915"], correct: 2, category: "history" },
  { question: "Who invented the light bulb?", choices: ["Nikola Tesla", "Thomas Edison", "Alexander Graham Bell", "Benjamin Franklin"], correct: 1, category: "history" },
  { question: "Which empire built the Machu Picchu?", choices: ["Aztec", "Maya", "Inca", "Olmec"], correct: 2, category: "history" },
  { question: "In which year did man first land on the Moon?", choices: ["1967", "1969", "1971", "1973"], correct: 1, category: "history" },
];

const categoryNames = { all: "All Topics", geography: "Geography", science: "Science", history: "History" };
const letters = ["A", "B", "C", "D"];
const TIMER_OPTIONS = [10, 15, 20, 30];

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let timerInterval = null;
let wrongAnswers = [];
let highScore = parseInt(localStorage.getItem("quizHighScore") || "0", 10);
let timerSeconds = 15;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const currentEl = document.getElementById("current");
const totalEl = document.getElementById("total");
const progressFill = document.getElementById("progressFill");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");
const maxEl = document.getElementById("max");
const progressStrip = document.getElementById("progressStrip");
const categoryBadge = document.getElementById("categoryBadge");
const scoreBadge = document.getElementById("scoreBadge");
const timerEl = document.getElementById("timer");
const timerValue = document.getElementById("timerValue");
const questionNum = document.getElementById("questionNum");
const percentRing = document.getElementById("percentRing");
const percentText = document.getElementById("percentText");
const reviewSection = document.getElementById("reviewSection");
const reviewList = document.getElementById("reviewList");
const headerScore = document.getElementById("headerScore");
const highScoreEl = document.getElementById("highScore");

function showScreen(screen) {
  startScreen.classList.remove("active");
  quizScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  screen.classList.add("active");
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getCategoryCounts() {
  const counts = { all: questions.length };
  questions.forEach(q => {
    counts[q.category] = (counts[q.category] || 0) + 1;
  });
  return counts;
}

function startQuiz(category) {
  let filtered = category === "all"
    ? questions
    : questions.filter(q => q.category === category);
  currentQuestions = document.getElementById("shuffleToggle").checked ? shuffle(filtered) : filtered;
  currentIndex = 0;
  score = 0;
  wrongAnswers = [];

  timerSeconds = parseInt(document.getElementById("timerSelect").value, 10) || 15;
  const useTimer = document.getElementById("timerToggle").checked;
  timerEl.classList.toggle("hidden", !useTimer);

  progressStrip.classList.remove("hidden");
  scoreBadge.classList.remove("hidden");
  categoryBadge.textContent = categoryNames[category] || "Quiz";
  categoryBadge.classList.remove("hidden");

  showScreen(quizScreen);
  renderQuestion();
  if (useTimer) startTimer();

  document.addEventListener("keydown", handleKeydown);
}

function handleKeydown(e) {
  if (!document.getElementById("quiz-screen").classList.contains("active")) return;
  if (answered) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      next();
    }
    return;
  }
  const key = parseInt(e.key, 10);
  if (key >= 1 && key <= 4) {
    e.preventDefault();
    selectChoice(key - 1);
  }
}

function startTimer() {
  clearInterval(timerInterval);
  let sec = timerSeconds;
  timerValue.textContent = sec;
  timerEl.classList.remove("warning", "danger");
  timerInterval = setInterval(() => {
    sec--;
    timerValue.textContent = sec;
    if (sec <= 5) {
      timerEl.classList.remove("warning");
      timerEl.classList.add("danger");
    } else if (sec <= Math.ceil(timerSeconds / 2)) {
      timerEl.classList.remove("danger");
      timerEl.classList.add("warning");
    } else {
      timerEl.classList.remove("warning", "danger");
    }
    if (sec <= 0) {
      clearInterval(timerInterval);
      if (!answered) selectChoice(-1);
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function updateProgress() {
  const pct = ((currentIndex + 1) / currentQuestions.length) * 100;
  currentEl.textContent = currentIndex + 1;
  totalEl.textContent = currentQuestions.length;
  progressFill.style.width = pct + "%";
  questionNum.textContent = `Q${currentIndex + 1}`;
  headerScore.textContent = score;
}

function renderQuestion() {
  const q = currentQuestions[currentIndex];
  questionEl.textContent = q.question;
  choicesEl.innerHTML = "";

  q.choices.forEach((choice, i) => {
    const li = document.createElement("li");
    const letter = document.createElement("span");
    letter.className = "choice-letter";
    letter.textContent = letters[i];
    const text = document.createElement("span");
    text.textContent = choice;
    li.appendChild(letter);
    li.appendChild(text);
    li.setAttribute("data-index", i);
    li.addEventListener("click", () => selectChoice(i));
    choicesEl.appendChild(li);
  });

  nextBtn.classList.add("hidden");
  document.getElementById("skipBtn").classList.remove("hidden");
  answered = false;
  updateProgress();
}

function selectChoice(index) {
  if (answered) return;
  answered = true;
  stopTimer();
  document.getElementById("skipBtn").classList.add("hidden");

  const q = currentQuestions[currentIndex];
  const items = choicesEl.querySelectorAll("li");

  if (index === -1) {
    wrongAnswers.push({ q: q.question, correct: q.choices[q.correct], user: null });
  } else if (index !== q.correct) {
    wrongAnswers.push({ q: q.question, correct: q.choices[q.correct], user: q.choices[index] });
  }

  items.forEach((item, i) => {
    item.classList.remove("selected");
    item.classList.add("disabled");
    if (i === q.correct) item.classList.add("correct");
    else if (i === index && i !== q.correct) item.classList.add("wrong");
    if (i === index) item.classList.add("selected");
  });

  if (index === q.correct) score++;
  nextBtn.classList.remove("hidden");
}

function skip() {
  if (answered) return;
  selectChoice(-1);
}

function next() {
  document.removeEventListener("keydown", handleKeydown);
  currentIndex++;
  if (currentIndex >= currentQuestions.length) {
    showResults();
    return;
  }
  document.addEventListener("keydown", handleKeydown);
  renderQuestion();
  if (document.getElementById("timerToggle").checked) startTimer();
}

function showResults() {
  document.removeEventListener("keydown", handleKeydown);
  stopTimer();
  progressStrip.classList.add("hidden");
  scoreBadge.classList.add("hidden");
  categoryBadge.classList.add("hidden");

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("quizHighScore", String(highScore));
  }
  if (highScoreEl) highScoreEl.textContent = highScore;
  const resultHigh = document.getElementById("resultHigh");
  if (resultHigh) resultHigh.textContent = `Best score: ${highScore}`;

  showScreen(resultScreen);
  scoreEl.textContent = score;
  maxEl.textContent = currentQuestions.length;

  const pct = currentQuestions.length ? Math.round((score / currentQuestions.length) * 100) : 0;
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (pct / 100) * circumference;
  percentRing.style.strokeDashoffset = offset;
  percentText.textContent = pct + "%";

  document.getElementById("resultIcon").textContent = pct >= 70 ? "🎉" : pct >= 50 ? "👍" : "📚";

  if (wrongAnswers.length > 0) {
    reviewSection.classList.remove("hidden");
    reviewList.innerHTML = wrongAnswers.map(w => `
      <div class="review-item">
        <div class="review-q">${escapeHtml(w.q)}</div>
        <div class="review-a">Correct: <strong>${escapeHtml(w.correct)}</strong>${w.user ? ` — You chose: ${escapeHtml(w.user)}` : " (timed out)"}</div>
      </div>
    `).join("");
  } else {
    reviewSection.classList.add("hidden");
  }
}

function escapeHtml(s) {
  const div = document.createElement("div");
  div.textContent = s;
  return div.innerHTML;
}

function restart() {
  showScreen(startScreen);
  document.querySelectorAll(".category-card").forEach(c => c.classList.remove("selected"));
  document.querySelector('.category-card[data-category="all"]')?.classList.add("selected");
}

const counts = getCategoryCounts();
document.querySelector('.category-card[data-category="all"] .category-count').textContent = counts.all + " questions";
document.querySelector('.category-card[data-category="geography"] .category-count').textContent = (counts.geography || 0) + " questions";
document.querySelector('.category-card[data-category="science"] .category-count').textContent = (counts.science || 0) + " questions";
document.querySelector('.category-card[data-category="history"] .category-count').textContent = (counts.history || 0) + " questions";

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".category-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
  });
});

document.getElementById("startBtn").addEventListener("click", () => {
  const selected = document.querySelector(".category-card.selected");
  const category = selected ? selected.dataset.category : "all";
  startQuiz(category);
});

nextBtn.addEventListener("click", next);
document.getElementById("skipBtn").addEventListener("click", skip);
document.getElementById("restartBtn").addEventListener("click", restart);

document.querySelector('.category-card[data-category="all"]')?.classList.add("selected");

if (highScoreEl) highScoreEl.textContent = highScore;
