
const questions = [
    {
        question: "Which tag creates a hyperlink in HTML?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which CSS property changes text color?",
        options: ["font-color", "background", "color", "text-style"],
        answer: 2
    },
    {
        question: "Which language adds interactivity to websites?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },
    {
        question: "Which tag displays an image?",
        options: ["<image>", "<img>", "<picture-src>", "<src>"],
        answer: 1
    },
    {
        question: "Which CSS property adds space outside an element?",
        options: ["padding", "margin", "border", "width"],
        answer: 1
    },
    {
        question: "Which keyword declares a block-scoped variable?",
        options: ["var", "let", "static", "define"],
        answer: 1
    },
    {
        question: "Which HTML tag creates an unordered list?",
        options: ["<ol>", "<li>", "<ul>", "<list>"],
        answer: 2
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: 2
    },
    {
        question: "Which CSS property makes a flex container?",
        options: ["position: flex", "display: flex", "flex: display", "align: flex"],
        answer: 1
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Management",
            "Digital Order Method",
            "Document Output Mode"
        ],
        answer: 0
    },
    {
        question: "Which symbol selects a class in CSS?",
        options: ["#", ".", "*", "&"],
        answer: 1
    },
    {
        question: "Which method selects an element by ID?",
        options: [
            "querySelectorAll()",
            "getElementById()",
            "getElementsByClassName()",
            "createElement()"
        ],
        answer: 1
    },
    {
        question: "Which operator checks strict equality?",
        options: ["=", "==", "===", "!="],
        answer: 2
    },
    {
        question: "Which property rounds element corners?",
        options: ["border-radius", "corner-style", "border-width", "outline"],
        answer: 0
    },
    {
        question: "Which event is triggered by clicking an element?",
        options: ["onchange", "onclick", "onload", "onhover"],
        answer: 1
    },
    {
        question: "Which HTML element contains page metadata?",
        options: ["<body>", "<footer>", "<head>", "<main>"],
        answer: 2
    },
    {
        question: "What is the output of 2 + '2' in JavaScript?",
        options: ["4", "22", "NaN", "undefined"],
        answer: 1
    },
    {
        question: "Which CSS property controls font size?",
        options: ["text-size", "font-style", "font-size", "size"],
        answer: 2
    },
    {
        question: "Which tag connects an external CSS file?",
        options: ["<script>", "<style>", "<css>", "<link>"],
        answer: 3
    },
    {
        question: "Which method prints a message in the browser console?",
        options: [
            "print()",
            "console.log()",
            "document.write()",
            "alert.log()"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let questionTime = 15;
let totalTime = 300;
let questionInterval;
let totalInterval;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionNumber = document.getElementById("question-number");
const questionTimer = document.getElementById("question-timer");
const totalTimer = document.getElementById("total-timer");
const progressBar = document.getElementById("progress-bar");
const scoreElement = document.getElementById("score");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");

function startQuiz() {
    showQuestion();

    totalInterval = setInterval(() => {
        totalTime--;
        updateTotalTimer();

        if (totalTime <= 0) {
            endQuiz();
        }
    }, 1000);
}

function showQuestion() {
    if (currentQuestion >= questions.length) {
        endQuiz();
        return;
    }

    answered = false;
    questionTime = 15;

    clearInterval(questionInterval);

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    questionTimer.textContent = questionTime;
    feedback.textContent = "";
    nextButton.disabled = true;

    optionsElement.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.onclick = () => selectAnswer(index, button);

        optionsElement.appendChild(button);
    });

    progressBar.style.width =
        (currentQuestion / questions.length) * 100 + "%";

    questionInterval = setInterval(() => {
        questionTime--;
        questionTimer.textContent = questionTime;

        if (questionTime <= 0) {
            clearInterval(questionInterval);
            feedback.textContent = "Time's up!";
            revealAnswer();
            answered = true;
            nextButton.disabled = false;
        }
    }, 1000);
}

function selectAnswer(selected, button) {
    if (answered) return;

    answered = true;
    clearInterval(questionInterval);

    const correct = questions[currentQuestion].answer;

    if (selected === correct) {
        score++;
        feedback.textContent = "Correct Answer!";
        button.classList.add("correct");
    } else {
        feedback.textContent = "Wrong Answer!";
        button.classList.add("wrong");
    }

    revealAnswer();
    scoreElement.textContent = "Score: " + score;
    nextButton.disabled = false;
}

function revealAnswer() {
    const correct = questions[currentQuestion].answer;
    const buttons = optionsElement.querySelectorAll(".option");

    buttons.forEach((btn, index) => {
        btn.disabled = true;

        if (index === correct) {
            btn.classList.add("correct");
        }
    });

    nextButton.disabled = false;
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;
    showQuestion();
}

function updateTotalTimer() {
    const minutes = Math.floor(totalTime / 60);
    const seconds = totalTime % 60;

    totalTimer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function endQuiz() {
    clearInterval(questionInterval);
    clearInterval(totalInterval);

    document.getElementById("quiz-box").classList.add("hidden");
    document.getElementById("result-box").classList.remove("hidden");

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    document.getElementById("final-score").textContent =
        score + " / " + questions.length;

    document.getElementById("result-message").textContent =
        "You scored " + percentage + "%! " +
        (percentage >= 80 ? "Excellent work!" :
        percentage >= 50 ? "Good effort! Keep practising." :
        "Keep learning and Don't try again!");
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    questionTime = 15;
    totalTime = 300;
    answered = false;

    scoreElement.textContent = "Score: 0";
    updateTotalTimer();

    document.getElementById("quiz-box").classList.remove("hidden");
    document.getElementById("result-box").classList.add("hidden");

    startQuiz();
}
startQuiz();

