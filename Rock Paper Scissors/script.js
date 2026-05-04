let userScore = 0;
let compScore = 0;
let round = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Generate computer choice
const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

// Draw game
const drawGame = (userChoice, compChoice) => {
    msg.innerText = `Round ${round}: Draw! You both chose ${userChoice}. Play Again!`;
    msg.style.backgroundColor = "#081b31";
};

// Show winner
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `Round ${round}: You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `Round ${round}: You Lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

// Decide winner
const WinGame = (userChoice, compChoice) => {
    let userWin = true;
    if (userChoice === "rock") {
        userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
        userWin = compChoice === "scissors" ? false : true;
    } else {
        userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
};

// Play game
const playGame = (userChoice) => {
    round++;
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame(userChoice, compChoice);
    } else {
        WinGame(userChoice, compChoice);
    }
};

// Event listeners for choices
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

// Reset scores button
const resetBtn = document.createElement("button");
resetBtn.innerText = "Reset Scores";
resetBtn.style.marginTop = "2rem";
resetBtn.style.padding = "0.8rem 1.5rem";
resetBtn.style.fontSize = "1rem";
resetBtn.style.borderRadius = "0.5rem";
resetBtn.style.border = "none";
resetBtn.style.backgroundColor = "#e67e22";
resetBtn.style.color = "#fff";
resetBtn.style.cursor = "pointer";

// Append to msg-container
document.querySelector(".msg-container").appendChild(resetBtn);

resetBtn.addEventListener("click", () => {
    userScore = 0;
    compScore = 0;
    round = 0;
    userScorePara.innerText = userScore;
    compScorePara.innerText = compScore;
    msg.innerText = "Scores reset. Play again!";
    msg.style.backgroundColor = "#081b31";
});
