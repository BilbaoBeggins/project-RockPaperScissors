function getComputerChoice() {
    const n = Math.floor(Math.random() * 100) +1;

    if (n <= 33) {
        return "Scissors";
    }   else if (n >= 66) {
        return "Paper";
    }   else {
        return "Rock";
    }
}
console.log(getComputerChoice());

function getHumanChoice() {
    const choice = prompt("Rock, Paper or Scissors?", " ").trim().toLowerCase();
    
    if (choice == "scissors") {
        return "Scissors";
    }   else if (choice == "rock") {
        return "Rock";
    }    else if (choice == "paper") {
         return "Paper";
    }   else {
        return "Incorrect Parameter";
    }
        
}
console.log(getHumanChoice());