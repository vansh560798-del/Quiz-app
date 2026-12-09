
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which tag is used to create a paragraph?",
        options: ["<h1>", "<p>", "<div>", "<br>"],
        answer: 1
    },
    {
        question: "Which HTML tag is used to add an image?",
        options: ["<image>", "<img>", "<picture>", "<src>"],
        answer: 1
    },
    {
        question: "Which property changes text color in CSS?",
        options: ["background", "font-size", "color", "text-style"],
        answer: 2
    },
    {
        question: "Which CSS property changes the background color?",
        options: ["background-color", "color", "font-color", "bg"],
        answer: 0
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [".", "#", "*", "&"],
        answer: 1
    },
    {
        question: "Which CSS property makes text bold?",
        options: ["font-style", "text-bold", "font-weight", "text-size"],
        answer: 2
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which language is used to make a webpage interactive?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "int", "string", "define"],
        answer: 0
    },
    {
        question: "Which method displays a message in the console?",
        options: ["console.log()", "print()", "display()", "show()"],
        answer: 0
    },
    {
        question: "Which operator is used for addition?",
        options: ["-", "*", "+", "/"],
        answer: 2
    },
    {
        question: "Which HTML tag creates an unordered list?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        answer: 1
    },
    {
        question: "Which CSS property controls the space inside an element?",
        options: ["margin", "padding", "border", "spacing"],
        answer: 1
    },
    {
        question: "How do you write a comment in JavaScript?",
        options: ["<!-- -->", "//", "##", "**"],
        answer: 1
    },
    {
        question: "Which method selects an element by its ID?",
        options: [
            "getElementById()",
            "getElementByClass()",
            "selectId()",
            "findElement()"
        ],
        answer: 0
    },
    {
        question: "Which CSS property is used for rounded corners?",
        options: ["border-style", "border-radius", "corner", "radius"],
        answer: 1
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        options: ["<h6>", "<head>", "<h1>", "<heading>"],
        answer: 2
    },
    {
        question: "Which keyword is used to create a constant in JavaScript?",
        options: ["let", "var", "const", "fixed"],
        answer: 2
    },
    {
        question: "Which CSS layout system is used to create flexible layouts?",
        options: ["Flexbox", "Table", "Textbox", "Floatbox"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let unanswered = 0;

let questionTime = 15;
let totalTime = 300;

let questionInterval;
let totalInterval;
let answered = false;


// Start Quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    unanswered = 0;

    totalTime = 300;

    document.getElementById("start-page").classList.remove("active");
    document.getElementById("question-page").classList.add("active");

    showQuestion();
    startTotalTimer();
}


// Display Question
function showQuestion() {
    if (currentQuestion >= questions.length) {
        endQuiz();
        return;
    }

    answered = false;
    questionTime = 15;

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("question").textContent =
        questions[currentQuestion].question;

    document.getElementById("question-timer").textContent = questionTime;

    document.getElementById("feedback").textContent = "";

    document.getElementById("next-button").disabled = true;

    document.getElementById("progress-bar").style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    questions[currentQuestion].options.forEach((option, index) => {
        const button = document.createElement("div");

        button.className = "option";
        button.textContent = option;

        button.onclick = function () {
            selectAnswer(index);
        };

        optionsDiv.appendChild(button);
    });

    startQuestionTimer();
}


// Question Timer
function startQuestionTimer() {
    clearInterval(questionInterval);

    questionInterval = setInterval(function () {
        questionTime--;

        document.getElementById("question-timer").textContent = questionTime;

        if (questionTime <= 0) {
            clearInterval(questionInterval);

            if (!answered) {
                unanswered++;
                revealAnswer();
                document.getElementById("feedback").textContent =
                    "Time is up!";
            }
        }
    }, 1000);
}


// Select Answer
function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    clearInterval(questionInterval);

    const correctIndex = questions[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options.forEach((option, index) => {
        option.classList.add("disabled");

        if (index === correctIndex) {
            option.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== correctIndex) {
            option.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
        correctAnswers++;

        document.getElementById("feedback").textContent =
            "Correct Answer!";
        document.getElementById("feedback").style.color = "green";
    } else {
        wrongAnswers++;

        document.getElementById("feedback").textContent =
            "Wrong Answer!";
        document.getElementById("feedback").style.color = "red";
    }

    document.getElementById("next-button").disabled = false;
}


// Reveal Correct Answer
function revealAnswer() {
    const correctIndex = questions[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options.forEach((option, index) => {
        option.classList.add("disabled");

        if (index === correctIndex) {
            option.classList.add("correct");
        }
    });

    document.getElementById("next-button").disabled = false;
}


// Next Question
function nextQuestion() {
    if (!answered && questionTime > 0) return;

    clearInterval(questionInterval);

    currentQuestion++;
    showQuestion();
}


// Total Timer
function startTotalTimer() {
    clearInterval(totalInterval);

    updateTotalTimer();

    totalInterval = setInterval(function () {
        totalTime--;

        updateTotalTimer();

        if (totalTime <= 0) {
            endQuiz();
        }
    }, 1000);
}


// Update Total Timer
function updateTotalTimer() {
    let minutes = Math.floor(totalTime / 60);
    let seconds = totalTime % 60;

    document.getElementById("total-timer").textContent =
        "Total Time: " +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}


// End Quiz
function endQuiz() {
    clearInterval(questionInterval);
    clearInterval(totalInterval);

    if (currentQuestion < questions.length && !answered) {
        // The current question was not answered.
        // Count it and all remaining questions as unanswered.
        unanswered += questions.length - currentQuestion;
    }

    document.getElementById("question-page").classList.remove("active");
    document.getElementById("end-page").classList.add("active");

    document.getElementById("progress-bar").style.width = "100%";

    document.getElementById("final-score").textContent =
        score + " / " + questions.length;

    document.getElementById("correct-count").textContent = correctAnswers;
    document.getElementById("wrong-count").textContent = wrongAnswers;
    document.getElementById("unanswered-count").textContent = unanswered;
}


// Restart Quiz
function restartQuiz() {
    clearInterval(questionInterval);
    clearInterval(totalInterval);

    document.getElementById("end-page").classList.remove("active");
    document.getElementById("start-page").classList.add("active");
}