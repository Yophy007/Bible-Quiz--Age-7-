const quizData = [
    { question: "Who built the ark?", choices: ["Moses", "Noah", "Abraham", "David"], answer: "Noah", reference: "Genesis 6:13-22" },
    { question: "For God so loved the world that He gave His only _______.", choices: ["Law", "Son", "Prophet", "Angel"], answer: "Son", reference: "John 3:16" },
    { question: "Who baptized Jesus?", choices: ["Peter", "John the Baptist", "Paul", "James"], answer: "John the Baptist", reference: "Matthew 3:13-17" },
    { question: "Where was Jesus born?", choices: ["Nazareth", "Bethlehem", "Jerusalem", "Galilee"], answer: "Bethlehem", reference: "Luke 2:4-7" },
    { question: "Who was swallowed by a great fish?", choices: ["Elijah", "Jonah", "Daniel", "Paul"], answer: "Jonah", reference: "Jonah 1:17" },
    { question: "What did David use to kill Goliath?", choices: ["Sword", "Sling and stone", "Bow", "Spear"], answer: "Sling and stone", reference: "1 Samuel 17:40-50" },
    { question: "What is the first book of the Bible?", choices: ["Genesis", "Exodus", "Matthew", "Psalms"], answer: "Genesis", reference: "Genesis 1:1" },
    { question: "Who was the mother of Jesus?", choices: ["Elizabeth", "Mary", "Martha", "Sarah"], answer: "Mary", reference: "Matthew 1:18" },
    { question: "What did Jesus turn water into?", choices: ["Wine", "Oil", "Milk", "Juice"], answer: "Wine", reference: "John 2:1-11" },
    { question: "Who led the Israelites out of Egypt?", choices: ["Aaron", "Joshua", "Moses", "Joseph"], answer: "Moses", reference: "Exodus 3:10" },
    { question: "What is the last book of the Bible?", choices: ["Revelation", "Acts", "Jude", "Romans"], answer: "Revelation", reference: "Revelation 1:1" },
    { question: "Who was thrown into the lions' den?", choices: ["Joseph", "Daniel", "David", "Paul"], answer: "Daniel", reference: "Daniel 6:16-22" },
    { question: "How many days did God take to create the world?", choices: ["5", "6", "7", "8"], answer: "6", reference: "Genesis 1" },
    { question: "What food did God provide for the Israelites in the desert?", choices: ["Bread", "Manna", "Fish", "Meat"], answer: "Manna", reference: "Exodus 16:31" },
    { question: "Who was the strongest man in the Bible?", choices: ["David", "Samson", "Goliath", "Joshua"], answer: "Samson", reference: "Judges 16:17" },
    { question: "What is the shortest verse in the Bible?", choices: ["God is love", "Jesus wept", "Pray always", "Fear not"], answer: "Jesus wept", reference: "John 11:35" },
    { question: "Who wrote many of the Psalms?", choices: ["Solomon", "David", "Moses", "Paul"], answer: "David", reference: "Psalms" },
    { question: "What was the first miracle of Jesus?", choices: ["Feeding 5000", "Walking on water", "Water to wine", "Healing blind man"], answer: "Water to wine", reference: "John 2:1-11" },
    { question: "Who denied Jesus three times?", choices: ["John", "Peter", "Thomas", "Judas"], answer: "Peter", reference: "Luke 22:54-62" },
    { question: "How many disciples did Jesus have?", choices: ["10", "11", "12", "13"], answer: "12", reference: "Matthew 10:1-4" }
];

// Shuffle questions every time
let questions = [...quizData].sort(() => Math.random() - 0.5);
let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const referenceEl = document.getElementById("reference");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const playAgainBtn = document.getElementById("play-again-btn");

const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");
const finishSound = document.getElementById("finish-sound");

function loadQuestion() {
    let q = questions[currentQuestionIndex];
    questionEl.textContent = q.question;
    choicesEl.innerHTML = "";
    referenceEl.textContent = "";
    q.choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.textContent = choice;
        btn.classList.add("choice-btn");
        btn.addEventListener("click", () => selectAnswer(choice));
        choicesEl.appendChild(btn);
    });
}

function selectAnswer(selected) {
    let q = questions[currentQuestionIndex];
    referenceEl.textContent = `📖 Reference: ${q.reference}`;
    if (selected === q.answer) {
        score++;
        correctSound.play();
    } else {
        wrongSound.play();
    }
    Array.from(choicesEl.children).forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === q.answer) {
            btn.style.backgroundColor = "#28a745";
            btn.style.color = "white";
        } else if (btn.textContent === selected) {
            btn.style.backgroundColor = "#dc3545";
            btn.style.color = "white";
        }
    });
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        finishSound.play();
        quizEnd();
    }
});

function quizEnd() {
    document.getElementById("quiz").classList.add("hidden");
    resultEl.classList.remove("hidden");
    scoreEl.textContent = `You scored ${score} out of ${questions.length}`;
}

playAgainBtn.addEventListener("click", () => {
    score = 0;
    currentQuestionIndex = 0;
    questions = [...quizData].sort(() => Math.random() - 0.5);
    resultEl.classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");
    loadQuestion();
});

loadQuestion();

