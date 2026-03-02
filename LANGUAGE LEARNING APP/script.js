let words = JSON.parse(localStorage.getItem("words")) || [
    { word: "Hola", meaning: "Hello" },
    { word: "Gracias", meaning: "Thank you" },
    { word: "Adiós", meaning: "Goodbye" },
    { word: "Por favor", meaning: "Please" },
    { word: "Amigo", meaning: "Friend" }
];

let currentIndex = 0;
let score = 0;
let quizIndex = 0;

const card = document.getElementById("card");
const wordText = document.getElementById("wordText");
const meaningText = document.getElementById("meaningText");
const progress = document.getElementById("progress");

const flashcardSection = document.getElementById("flashcardSection");
const quizSection = document.getElementById("quizSection");

function saveWords() {
    localStorage.setItem("words", JSON.stringify(words));
}

function displayCard() {
    wordText.textContent = words[currentIndex].word;
    meaningText.textContent = words[currentIndex].meaning;
    progress.textContent = `Word ${currentIndex + 1} of ${words.length}`;
    card.classList.remove("flipped");
}

function flipCard() {
    card.classList.toggle("flipped");
}

function nextCard() {
    if (currentIndex < words.length - 1) {
        currentIndex++;
        displayCard();
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
}

function showFlashcards() {
    quizSection.classList.add("hidden");
    flashcardSection.classList.remove("hidden");
    displayCard();
}

/* ---------------- QUIZ MODE ---------------- */

function startQuiz() {
    flashcardSection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    score = 0;
    quizIndex = 0;
    showQuizQuestion();
}

function showQuizQuestion() {
    const question = words[quizIndex];
    document.getElementById("quizQuestion").textContent =
        `What is the meaning of "${question.word}"?`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    let options = words.map(w => w.meaning);
    options.sort(() => Math.random() - 0.5);

    options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(option);
        optionsDiv.appendChild(btn);
    });

    document.getElementById("score").textContent =
        `Score: ${score}`;
}

function checkAnswer(selected) {
    if (selected === words[quizIndex].meaning) {
        score++;
        alert("Correct!");
    } else {
        alert("Wrong!");
    }
}

function nextQuizQuestion() {
    if (quizIndex < words.length - 1) {
        quizIndex++;
        showQuizQuestion();
    } else {
        alert(`Quiz Finished! Final Score: ${score}/${words.length}`);
        showFlashcards();
    }
}

displayCard();