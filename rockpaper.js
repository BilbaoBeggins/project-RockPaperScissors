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