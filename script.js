let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice){

    const choices = ["rock","paper","scissors"];

    const computerChoice =
        choices[Math.floor(Math.random()*3)];

    let result = "";

    if(playerChoice === computerChoice){
        result = "It's a Draw!";
    }

    else if(
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ){
        result = "You Win!";
        playerScore++;
    }

    else{
        result = "Computer Wins!";
        computerScore++;
    }

    document.getElementById("playerMove").innerHTML =
        "Your Move: " + playerChoice;

    document.getElementById("computerMove").innerHTML =
        "Computer Move: " + computerChoice;

    document.getElementById("gameResult").innerHTML =
        result;

    document.getElementById("playerScore").innerHTML =
        playerScore;

    document.getElementById("computerScore").innerHTML =
        computerScore;
}