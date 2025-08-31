// --- Game State Variables ---
let gameSeq = [];
let userSeq = [];
let btns = ["red", "purple", "yellow", "green"];
let sounds = {
    red: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound1.mp3"),
    purple: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound2.mp3"),
    yellow: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound3.mp3"),
    green: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound4.mp3")
};

let started = false;
let level = 0;
let highScore = localStorage.getItem("simonHighScore") || 0;

// --- DOM Elements ---
let levelTitle = document.querySelector("#level-title");
let highScoreDisplay = document.querySelector("#high-score");
let allBtns = document.querySelectorAll(".btn");
let gameBoard = document.querySelector(".game-board");

// --- Initialize Game ---
highScoreDisplay.innerText = highScore;

document.addEventListener("keypress", function () {
    if (!started) {
        console.log("Game is starting.");
        started = true;
        levelUp();
    }
});

// --- Core Game Logic ---
function levelUp() {
    userSeq = [];
    level++;
    levelTitle.innerText = `Level ${level}`;

    // Increase speed as levels go up
    let flashSpeed = Math.max(150, 500 - (level * 20));

    let randIndex = Math.floor(Math.random() * 4);
    let randomColor = btns[randIndex];
    gameSeq.push(randomColor);

    console.log("Game Sequence:", gameSeq);
    playSequence(flashSpeed);
}

function playSequence(speed) {
    let i = 0;
    gameBoard.classList.add("unclickable"); // Prevent user clicks during sequence
    const interval = setInterval(() => {
        if (i < gameSeq.length) {
            let color = gameSeq[i];
            let btn = document.querySelector(`.${color}`);
            gameFlash(btn, speed);
            i++;
        } else {
            clearInterval(interval);
            gameBoard.classList.remove("unclickable"); // Allow user to click again
        }
    }, speed * 2); // Wait between flashes
}

function checkAns(currentLevel) {
    if (userSeq[currentLevel] === gameSeq[currentLevel]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        gameOver();
    }
}

function gameOver() {
    levelTitle.innerHTML = `Game Over! Your score was <b>${level}</b>.<br>Press any key to restart.`;
    gameBoard.classList.add("game-over-shake");
    
    // Check for new high score
    if (level > highScore) {
        highScore = level;
        localStorage.setItem("simonHighScore", highScore);
        highScoreDisplay.innerText = highScore;
    }
    
    // Play a wrong answer sound (optional)
    // new Audio("path/to/wrong/sound.mp3").play();

    setTimeout(() => {
        gameBoard.classList.remove("game-over-shake");
    }, 500);

    reset();
}

// --- Player Interaction ---
function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

allBtns.forEach(btn => {
    btn.addEventListener("click", btnPress);
});

// --- Helper Functions ---
function gameFlash(btn, speed) {
    sounds[btn.id].play();
    btn.classList.add("game-flash");
    setTimeout(() => {
        btn.classList.remove("game-flash");
    }, speed);
}

function userFlash(btn) {
    sounds[btn.id].play();
    btn.classList.add("user-flash");
    setTimeout(() => {
        btn.classList.remove("user-flash");
    }, 200);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}