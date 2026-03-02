let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [
    { question: "What is HTML?", answer: "Markup language for web pages" },
    { question: "What is CSS?", answer: "Used for styling web pages" },
    { question: "What is JavaScript?", answer: "Programming language for web interactivity" },
    { question: "What is React?", answer: "JavaScript library for building user interfaces" },
    { question: "What is Node.js?", answer: "JavaScript runtime for server-side development" },
    { question: "What is Git?", answer: "Version control system for tracking code changes" },
    { question: "What is an API?", answer: "Interface that allows applications to communicate" }
];
let currentIndex = 0;

const card = document.getElementById("card");
const questionText = document.getElementById("questionText");
const answerText = document.getElementById("answerText");

const showAnswerBtn = document.getElementById("showAnswerBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");

const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const counter = document.getElementById("counter");

function saveToStorage() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

function updateButtons() {
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === flashcards.length - 1;
}

function displayCard() {
    if (flashcards.length === 0) {
        questionText.textContent = "No Flashcards Available";
        answerText.textContent = "";
        counter.textContent = "";
        questionInput.value = "";
        answerInput.value = "";
        return;
    }

    questionText.textContent = flashcards[currentIndex].question;
    answerText.textContent = flashcards[currentIndex].answer;
    counter.textContent = `Card ${currentIndex + 1} of ${flashcards.length}`;

    questionInput.value = flashcards[currentIndex].question;
    answerInput.value = flashcards[currentIndex].answer;

    card.classList.remove("flipped");
    updateButtons();
}

// Flip
showAnswerBtn.addEventListener("click", () => {
    card.classList.toggle("flipped");
});

// Next
nextBtn.addEventListener("click", () => {
    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        displayCard();
    }
});

// Previous
prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
});

// Save (Add or Edit)
saveBtn.addEventListener("click", () => {
    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    if (!question || !answer) {
        alert("Please enter both question and answer.");
        return;
    }

    if (flashcards.length === 0) {
        flashcards.push({ question, answer });
        currentIndex = 0;
    } else {
        flashcards[currentIndex] = { question, answer };
    }

    saveToStorage();
    displayCard();
});

// Delete
deleteBtn.addEventListener("click", () => {
    if (flashcards.length === 0) return;

    flashcards.splice(currentIndex, 1);

    if (currentIndex >= flashcards.length) {
        currentIndex = flashcards.length - 1;
    }

    saveToStorage();
    displayCard();
});

displayCard();