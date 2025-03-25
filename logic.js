const choices = ["rock", "paper", "scissor"];
const userScoreCount = document.getElementById("user-score-count");
const computerScoreCount = document.getElementById("comp-score-count");
const userChoiceImg = document.getElementById("user-choice-img");
const computerChoiceImg = document.getElementById("computer-choice-img");
const resultText = document.getElementById("result-text");
const resultSign = document.getElementById("result-sign");
let userScore = 0;
let compScore = 0;

function playGame(userChoice) {
    const compChoice = choices[Math.floor(Math.random() * choices.length)];
    updateImage(userChoice, compChoice);
    determineWinner(userChoice, compChoice);
}

function updateImage(userChoice, compChoice) {
    userChoiceImg.src = `./images of rock paper scissor/${userChoice}.png`;
    userChoiceImg.style.display = "block";

    computerChoiceImg.src = `./images of rock paper scissor/${compChoice}.png`;
    computerChoiceImg.style.display = "block";
}


function determineWinner(userChoice, compChoice) {
    if (userChoice === compChoice) {
        resultText.textContent = "Its a Tie";
        resultSign.textContent = "=";
        resultText.style.color = "#FACC15";
        resultSign.style.color = "#FACC15";
    }
    else if ((userChoice === "rock" && compChoice === "scissor")
        || (userChoice === "paper" && compChoice === "rock")
        || (userChoice === "scissor" && compChoice === "paper")) {
        userScore++;
        resultText.textContent = "User Won!!"
        resultSign.textContent = ">";
        userScoreCount.textContent = userScore;
        resultText.style.color = "limegreen";
        resultSign.style.color = "limegreen";
    }
    else {
        compScore++;
        computerScoreCount.textContent = compScore;
        resultText.textContent = "Computer Won!!"
        resultSign.textContent = "<";
        resultText.style.color = "#F472B6";
        resultSign.style.color = "#F472B6";
    }
}

document.getElementById("rock").addEventListener("click", () => playGame("rock"))
document.getElementById("paper").addEventListener("click", () => playGame("paper"))
document.getElementById("scissor").addEventListener("click", () => playGame("scissor"))

document.addEventListener("keydown", (e) => {
    if(e.key === "r" || e.key === "R") playGame("rock");
    if(e.key === "p" || e.key === "P") playGame("paper");
    if(e.key === "s" || e.key === "S") playGame("scissor");
})