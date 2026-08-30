const questions = [

    {
        type: "single",
        question: "Which language is mainly used to structure a web page?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        answer: ["HTML"]
    },

    {
        type: "single",
        question: "Which CSS property is used to change the background color?",
        options: [
            "background-color",
            "font-color",
            "text-color",
            "bg-color"
        ],
        answer: ["background-color"]
    },

    {
        type: "multi",
        question: "Which of the following are programming languages?",
        options: [
            "JavaScript",
            "Python",
            "HTML",
            "Java"
        ],
        answer: ["JavaScript", "Python", "Java"]
    },

    {
        type: "fill",
        question: "Which language is used to add interactivity to web pages?",
        answer: ["javascript"]
    },

    {
        type: "single",
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
            "<a>",
            "<link>",
            "<href>",
            "<url>"
        ],
        answer: ["<a>"]
    },

    {
        type: "multi",
        question: "Which are commonly used frontend technologies?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "MongoDB"
        ],
        answer: ["HTML", "CSS", "JavaScript"]
    },

    {
        type: "single",
        question: "Which method is used to print output in JavaScript?",
        options: [
            "console.log()",
            "print()",
            "echo()",
            "display()"
        ],
        answer: ["console.log()"]
    },

    {
        type: "fill",
        question: "Which CSS property is used to make text bold?",
        answer: ["font-weight"]
    },

    {
        type: "single",
        question: "Which symbol is used for an ID selector in CSS?",
        options: [
            "#",
            ".",
            "@",
            "*"
        ],
        answer: ["#"]
    },

    {
        type: "single",
        question: "Which technology is commonly used for storing data in a document-oriented database?",
        options: [
            "MongoDB",
            "HTML",
            "CSS",
            "Bootstrap"
        ],
        answer: ["MongoDB"]
    }

];



let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;


const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const fillContainer = document.getElementById("fill-container");
const fillAnswer = document.getElementById("fill-answer");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score-display");
const questionType = document.getElementById("question-type");

const progress = document.getElementById("progress");
const timeElement = document.getElementById("time");

const nextButton = document.getElementById("next-btn");

const quizCard = document.getElementById("quiz-card");
const resultCard = document.getElementById("result-card");


function loadQuestion() {

    clearInterval(timer);

    timeLeft = 30;
    timeElement.textContent = timeLeft;

    startTimer();

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    optionsElement.innerHTML = "";

    fillContainer.classList.add("hidden");

  
    if (q.type === "single") {
        questionType.textContent = "SINGLE SELECT";
    }

    if (q.type === "multi") {
        questionType.textContent = "MULTI SELECT";
    }

    if (q.type === "fill") {
        questionType.textContent = "FILL IN THE BLANK";
    }

    // Single Select
    if (q.type === "single") {

        q.options.forEach(option => {

            const label = document.createElement("label");

            label.className = "option";

            label.innerHTML = `
                <input type="radio" name="answer" value="${option}">
                ${option}
            `;

            label.addEventListener("click", () => {

                document.querySelectorAll(".option")
                    .forEach(item => item.classList.remove("selected"));

                label.classList.add("selected");

            });

            optionsElement.appendChild(label);

        });
    }
    if (q.type === "multi") {

        q.options.forEach(option => {

            const label = document.createElement("label");

            label.className = "option";

            label.innerHTML = `
                <input type="checkbox" value="${option}">
                ${option}
            `;

            label.addEventListener("click", () => {

                label.classList.toggle("selected");

            });

            optionsElement.appendChild(label);

        });
    }

    // Fill in the blank
    if (q.type === "fill") {

        fillContainer.classList.remove("hidden");

        fillAnswer.value = "";

        setTimeout(() => {
            fillAnswer.focus();
        }, 100);

    }

    // Progress
    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent =
        `Score: ${score}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

}

function startTimer() {

    timer = setInterval(() => {

        timeLeft--;

        timeElement.textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            nextQuestion();

        }

    }, 1000);
}


function checkAnswer() {

    const q = questions[currentQuestion];

    let userAnswers = [];


    if (q.type === "single") {

        const selected =
            document.querySelector('input[name="answer"]:checked');

        if (!selected) {
            return false;
        }

        userAnswers.push(selected.value);
    }

    
    if (q.type === "multi") {

        const selected =
            document.querySelectorAll(
                '#options input[type="checkbox"]:checked'
            );

        if (selected.length === 0) {
            return false;
        }

        selected.forEach(item => {
            userAnswers.push(item.value);
        });

    }

    // Fill
    if (q.type === "fill") {

        const answer =
            fillAnswer.value.trim().toLowerCase();

        if (answer === "") {
            return false;
        }

        userAnswers.push(answer);

    }

    // Compare answers
    const correctAnswers =
        q.answer.map(answer => answer.toLowerCase());

    userAnswers =
        userAnswers.map(answer => answer.toLowerCase());

    userAnswers.sort();
    correctAnswers.sort();

    if (
        JSON.stringify(userAnswers) ===
        JSON.stringify(correctAnswers)
    ) {

        score++;

    }

    return true;
}



function nextQuestion() {

    clearInterval(timer);

    checkAnswer();

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

}


function showResult() {

    quizCard.classList.add("hidden");

    resultCard.classList.remove("hidden");

    const percentage =
        Math.round((score / questions.length) * 100);

    document.getElementById("final-score")
        .textContent = score;

    document.getElementById("percentage")
        .textContent = `${percentage}%`;

    let message = "";

    if (percentage >= 90) {
        message = "Excellent! You are a Quiz Master! 🚀";
    }

    else if (percentage >= 70) {
        message = "Great job! Keep improving! 🎉";
    }

    else if (percentage >= 50) {
        message = "Good effort! Practice makes perfect! 💪";
    }

    else {
        message = "Keep learning and try again! 📚";
    }

    document.getElementById("message")
        .textContent = message;

}




function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    resultCard.classList.add("hidden");

    quizCard.classList.remove("hidden");

    loadQuestion();

}




nextButton.addEventListener("click", () => {

    nextQuestion();

});




document.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        if (!resultCard.classList.contains("hidden")) {
            restartQuiz();
        }

        else {
            nextQuestion();
        }

    }

});




loadQuestion();