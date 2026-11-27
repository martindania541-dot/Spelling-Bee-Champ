const words = [
  { word: "elephant", hint: "A big animal with a trunk" },
  { word: "banana", hint: "A yellow fruit" },
  { word: "adventure", hint: "An exciting journey" },
  { word: "magic", hint: "Wizards use this" },
  { word: "dragon", hint: "A fire-breathing creature" },
  { word: "castle", hint: "A king lives here" },
  { word: "rainbow", hint: "Appears after rain" },
  { word: "butterfly", hint: "A colorful flying insect" },
  { word: "chocolate", hint: "Sweet brown treat" },
  { word: "island", hint: "Land surrounded by water" },
  { word: "ocean", hint: "A vast body of salt water" },
  { word: "mountain", hint: "A very high area of land" },
  { word: "forest", hint: "A large area filled with trees" },
  { word: "garden", hint: "A place where flowers or vegetables grow" },
  { word: "bicycle", hint: "A vehicle with two wheels" },
  { word: "pencil", hint: "A tool used for writing" },
  { word: "paper", hint: "You can write or draw on it" },
  { word: "picture", hint: "An image made with a camera or drawing" },
  { word: "computer", hint: "An electronic machine that processes information" },
  { word: "window", hint: "An opening that lets in light" },
  { word: "sandwich", hint: "Food served between slices of bread" },
  { word: "pizza", hint: "A round dish topped with cheese" },
  { word: "cookie", hint: "A small baked sweet treat" },
  { word: "strawberry", hint: "A small red fruit with seeds" },
  { word: "orange", hint: "A citrus fruit and a color" },
  { word: "grape", hint: "A small fruit that grows in bunches" },
  { word: "apple", hint: "A crisp fruit that may be red or green" },
  { word: "watermelon", hint: "A large fruit with pink flesh" },
  { word: "robot", hint: "A machine that can perform tasks" },
  { word: "astronaut", hint: "A person trained to travel in space" },
  { word: "planet", hint: "A world that travels around a star" },
  { word: "moon", hint: "Earth's natural satellite" },
  { word: "star", hint: "A bright object seen in the night sky" },
  { word: "comet", hint: "An icy object with a glowing tail" },
  { word: "telescope", hint: "An instrument used to view distant objects" },
  { word: "dinosaur", hint: "A prehistoric reptile" },
  { word: "tiger", hint: "A large striped wild cat" },
  { word: "zebra", hint: "A black-and-white striped animal" },
  { word: "rabbit", hint: "A small animal with long ears" },
  { word: "dolphin", hint: "A playful intelligent sea mammal" },
  { word: "penguin", hint: "A black-and-white bird that swims" },
  { word: "eagle", hint: "A powerful bird of prey" },
  { word: "turtle", hint: "A reptile with a protective shell" },
  { word: "frog", hint: "A small amphibian that leaps" },
  { word: "lion", hint: "A large cat known as king of the jungle" },
  { word: "horse", hint: "An animal often ridden by people" },
  { word: "guitar", hint: "A stringed instrument with a hollow body" },
  { word: "piano", hint: "An instrument played with keys" },
  { word: "violin", hint: "A small string instrument played with a bow" },
  { word: "trumpet", hint: "A bright brass instrument" },
  { word: "drum", hint: "An instrument you beat with sticks or hands" },
  { word: "school", hint: "A place where students learn" },
  { word: "teacher", hint: "A person who helps students learn" },
  { word: "student", hint: "A person who studies" },
  { word: "library", hint: "A place with many books" },
  { word: "museum", hint: "A place that displays important objects" },
  { word: "hospital", hint: "A place where people receive medical care" },
  { word: "playground", hint: "An outdoor place to play" },
  { word: "kitchen", hint: "The room where food is prepared" },
  { word: "bedroom", hint: "A room used for sleeping" },
  { word: "bathroom", hint: "A room with a bath or shower" },
  { word: "umbrella", hint: "It keeps you dry in the rain" },
  { word: "backpack", hint: "A bag worn on the back" },
  { word: "jacket", hint: "A piece of clothing worn for warmth" },
  { word: "shoe", hint: "Footwear worn outside" },
  { word: "glove", hint: "Clothing that covers the hand" },
  { word: "clock", hint: "It tells the time" },
  { word: "calendar", hint: "It displays days, weeks, and months" },
  { word: "camera", hint: "A device used to take photographs" },
  { word: "telephone", hint: "A device used to speak with someone far away" },
  { word: "internet", hint: "A worldwide computer network" },
  { word: "message", hint: "A piece of information sent to someone" },
  { word: "friend", hint: "Someone you know, trust, and enjoy" },
  { word: "family", hint: "Your relatives and closest household" },
  { word: "neighbor", hint: "A person who lives near you" },
  { word: "community", hint: "A group living or working together" },
  { word: "kindness", hint: "The quality of being caring and helpful" },
  { word: "courage", hint: "Strength in the face of fear" },
  { word: "honesty", hint: "The quality of telling the truth" },
  { word: "respect", hint: "Showing care for others or yourself" },
  { word: "dream", hint: "A hope or vision for the future" },
  { word: "hope", hint: "A positive expectation for the future" },
  { word: "happiness", hint: "The feeling of being joyful" },
  { word: "laughter", hint: "The sound made when something is funny" },
  { word: "birthday", hint: "The yearly anniversary of being born" },
  { word: "holiday", hint: "A special or festive day" },
  { word: "celebration", hint: "A joyful gathering or event" },
  { word: "picnic", hint: "A meal eaten outdoors" },
  { word: "treasure", hint: "Something valuable or precious" },
  { word: "puzzle", hint: "A problem that requires thought to solve" },
  { word: "secret", hint: "Information kept hidden" },
  { word: "monster", hint: "An imaginary frightening creature" },
  { word: "hero", hint: "A person admired for courage or good deeds" },
  { word: "princess", hint: "A royal daughter or woman" },
  { word: "knight", hint: "A mounted warrior in medieval times" },
  { word: "fairy", hint: "A tiny magical creature" },
  { word: "unicorn", hint: "A mythical horse with a single horn" },
  { word: "spaceship", hint: "A vehicle that travels through space" },
  { word: "volcano", hint: "A mountain that can erupt with lava" },
  { word: "notebook", hint: "A small book used for writing notes" }
];

let currentIndex = 0;
let score = 0;
let answered = false;
let gameWords = [];

const scoreEl = document.getElementById("score");
const roundEl = document.getElementById("round");
const hintEl = document.getElementById("hint");
const answerEl = document.getElementById("answer");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function loadWord() {
  const current = gameWords[currentIndex];
  hintEl.textContent = "Hint: " + current.hint;
  roundEl.textContent = currentIndex + 1;
  progressBar.style.width = `${((currentIndex + 1) / gameWords.length) * 100}%`;
  answerEl.value = "";
  answerEl.disabled = false;
  feedbackEl.textContent = "";
  feedbackEl.className = "";
  answered = false;
  nextBtn.textContent = currentIndex === gameWords.length - 1 ? "Finish Game" : "Next Word →";
  answerEl.focus();
}

function speakWord() {
  const utterance = new SpeechSynthesisUtterance(gameWords[currentIndex].word);
  utterance.rate = 0.8;
  speechSynthesis.speak(utterance);
}

function checkAnswer() {
  if (answered) return;
  const userAnswer = answerEl.value.trim().toLowerCase();
  const correct = gameWords[currentIndex].word;

  if (userAnswer === correct) {
    feedbackEl.textContent = "✅ Correct! Great job!";
    feedbackEl.className = "correct";
    score += 10;
    scoreEl.textContent = score;
  } else {
    feedbackEl.textContent = `❌ Not quite. The correct spelling is: ${correct}`;
    feedbackEl.className = "wrong";
  }

  answered = true;
  answerEl.disabled = true;
  nextBtn.focus();
}

function nextWord() {
  if (!answered) {
    feedbackEl.textContent = "Check your spelling before moving on!";
    feedbackEl.className = "wrong";
    return;
  }

  currentIndex++;
  if (currentIndex >= gameWords.length) {
    hintEl.textContent = "";
    answerEl.disabled = true;
    nextBtn.classList.add("hidden");
    progressBar.style.width = "100%";
    feedbackEl.textContent = `🏆 Game Complete! Final Score: ${score}/1000`;
    feedbackEl.className = "correct";
    document.getElementById("restartBtn").classList.remove("hidden");
    document.getElementById("restartBtn").focus();
    return;
  }
  loadWord();
}

function startGame() {
  gameWords = shuffle(words);
  currentIndex = 0;
  score = 0;
  scoreEl.textContent = "0";
  document.getElementById("restartBtn").classList.add("hidden");
  nextBtn.classList.remove("hidden");
  loadWord();
}

document.getElementById("hearBtn").addEventListener("click", speakWord);
document.getElementById("checkBtn").addEventListener("click", checkAnswer);
document.getElementById("nextBtn").addEventListener("click", nextWord);
document.getElementById("restartBtn").addEventListener("click", startGame);

// Allow Enter key to check
answerEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkAnswer();
});

startGame();