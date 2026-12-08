
/* PERSONAL DETAILS */

const friendName = "Your Friend";

// Set the next birthday date: YYYY-MM-DD
const birthdayDate = "2027-01-15";

// Edit the birthday message
const birthdayMessage =
    "May your days be filled with endless happiness, beautiful dreams and unforgettable memories. You deserve all the love in the world! 💗";

// Edit the personal letter
const personalLetter =
    "On your special day, I want to remind you how precious you are. Thank you for being a beautiful part of my life. May you always find reasons to smile, courage to chase your dreams and happiness in every little thing. Never change the wonderful person you are. Happy Birthday! 💕";


// APPLY FRIEND'S NAME

document.getElementById("friendName").textContent =
    "Dear " + friendName + " 💕";

document.getElementById("letterName").textContent =
    friendName;


/* SCREEN NAVIGATION */

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const selected = document.getElementById(screenId);
    selected.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (screenId === "birthday") {
        startTyping();
    }

    if (screenId === "letter") {
        typeLetter();
    }
}


/* ENVELOPE */

function openEnvelope() {
    showScreen("birthday");
    celebrate();
}


/* TYPING EFFECT */

let typingStarted = false;

function startTyping() {
    if (typingStarted) return;

    typingStarted = true;

    let i = 0;
    const target = document.getElementById("typingText");

    function type() {
        if (i < birthdayMessage.length) {
            target.textContent += birthdayMessage.charAt(i);
            i++;
            setTimeout(type, 35);
        }
    }

    type();
}


/* LETTER TYPING */

let letterStarted = false;

function typeLetter() {
    if (letterStarted) return;

    letterStarted = true;

    let i = 0;
    const target = document.getElementById("letterText");

    function type() {
        if (i < personalLetter.length) {
            target.textContent += personalLetter.charAt(i);
            i++;
            setTimeout(type, 22);
        }
    }

    type();
}


/* COUNTDOWN */

function updateCountdown() {
    const now = new Date();
    let target = new Date(birthdayDate + "T00:00:00");

    if (Number.isNaN(target.getTime())) {
        document.getElementById("countdown").textContent =
            "Have a magical birthday! 🎉";
        return;
    }

    // If the date has passed, count toward next year
    if (target < now) {
        target.setFullYear(target.getFullYear() + 1);
    }

    const difference = target - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("countdown").textContent =
        `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* MUSIC */

let playing = false;

function toggleMusic() {
    const music = document.getElementById("music");
    const button = document.getElementById("musicButton");

    if (playing) {
        music.pause();
        button.textContent = "🎵 Music";
        playing = false;
    } else {
        music.play().then(() => {
            playing = true;
            button.textContent = "⏸ Pause";
        }).catch(() => {
            alert("Please add music.mp3 to your project folder.");
        });
    }
}


/* FRIENDSHIP QUIZ */

const questions = [
    {
        question: "What makes a friendship special?",
        answers: [
            "Trust and understanding 💗",
            "Only gifts 🎁",
            "Competition 🏆"
        ],
        correct: 0
    },
    {
        question: "What should we collect together?",
        answers: [
            "Arguments 😅",
            "Beautiful memories 📸",
            "Homework 📚"
        ],
        correct: 1
    },
    {
        question: "How long should our friendship last?",
        answers: [
            "One day",
            "One month",
            "Forever! 💕"
        ],
        correct: 2
    }
];

let questionIndex = 0;

function loadQuiz() {
    const current = questions[questionIndex];

    document.getElementById("questionNumber").textContent =
        `Question ${questionIndex + 1} of ${questions.length}`;

    document.getElementById("question").textContent =
        current.question;

    document.getElementById("quizFeedback").textContent = "";

    document.getElementById("nextQuestion").style.display = "none";

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    current.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.onclick = () => checkAnswer(index);

        answers.appendChild(button);
    });
}

function checkAnswer(selected) {
    const current = questions[questionIndex];
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(button => button.disabled = true);

    if (selected === current.correct) {
        document.getElementById("quizFeedback").textContent =
            "Correct! You know the magic of friendship! 💗";
    } else {
        document.getElementById("quizFeedback").textContent =
            "Nice try! The best answer is " +
            current.answers[current.correct] + " 💕";
    }

    document.getElementById("nextQuestion").style.display =
        "inline-block";
}

function nextQuiz() {
    questionIndex++;

    if (questionIndex < questions.length) {
        loadQuiz();
    } else {
        document.getElementById("questionNumber").textContent =
            "Quiz completed! 🎉";

        document.getElementById("question").textContent =
            "You completed our friendship quiz! 💖";

        document.getElementById("answers").innerHTML =
            "Every friendship has its own beautiful story!";

        document.getElementById("quizFeedback").textContent = "";

        document.getElementById("nextQuestion").style.display =
            "none";
    }
}

loadQuiz();


/* GIFT SURPRISE */

let giftOpened = false;

function openGift() {
    if (giftOpened) return;

    giftOpened = true;

    document.getElementById("giftBox").textContent = "🎉";

    document.getElementById("giftMessage").textContent =
        "Surprise! Your real gift is a lifetime of happiness, laughter and unforgettable memories! 💝";

    celebrate();
}


/* FLOATING DECORATIONS */

function createSparkle() {
    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";

    const decorations = ["✨", "💗", "🌸", "🦋", "💕"];

    sparkle.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.bottom = "-30px";
    sparkle.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 7000);
}

setInterval(createSparkle, 650);


/* CELEBRATION */

function celebrate() {
    for (let i = 0; i < 45; i++) {
        const confetti = document.createElement("span");

        confetti.textContent =
            ["🎉", "✨", "💗", "🎊", "🌸"][
                Math.floor(Math.random() * 5)
            ];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = "22px";
        confetti.style.zIndex = "200";
        confetti.style.pointerEvents = "none";
        confetti.style.transition = "transform 3s ease-in, opacity 3s";

        document.body.appendChild(confetti);

        requestAnimationFrame(() => {
            confetti.style.transform =
                `translateY(${window.innerHeight + 60}px) rotate(700deg)`;
            confetti.style.opacity = "0";
        });

        setTimeout(() => confetti.remove(), 3100);
    }
}
