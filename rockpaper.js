function getComputerChoice() {
    const n = Math.floor(Math.random() * 100) +1;

    if (n <= 33) {
        return "scissors";
    }   else if (n >= 66) {
        return "paper";
    }   else {
        return "rock";
    }
}
//console.log(getComputerChoice());

function getHumanChoice() {
    const choice = prompt("Rock, Paper or Scissors?", " ").trim().toLowerCase();
    
    if (choice == "scissors") {
        return "scissors";
    }   else if (choice == "rock") {
        return "rock";
    }    else if (choice == "paper") {
         return "paper";
    }   else {
        return "Incorrect Parameter";
    }
        
}
//console.log(getHumanChoice());

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice) {
        console.log("It's a tie! Nobody wins.");
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        console.log("You lose! Rock beats Scissors.");
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        console.log("You lose! Paper beats Rock.");
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        console.log("You lose! Scissors beats Paper.");
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        console.log("You win! Scissors beats Paper.");
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        console.log("You win! Rock beats Scissors.");
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        console.log("You win! Paper beats Rock.");
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);