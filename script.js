const gameChoices = ['rock', 'scissors', 'paper']; 
const printValues = {
    rock: "Rock",
    scissors: "Scissors",
    paper: "Paper"
}

// -> rock -> scissors -> paper ->

// (2, 0), (0, 2), (1, 1), (0, 1), (1, 0) (1, 2) (0, 1)

function getWinner(humanChoice, computerChoice) {
    let humanIndex;
    let computerIndex;

    for (let i = 0; i < 3; i++) {
        if (humanChoice == gameChoices[i]) {
            humanIndex = i;
        }
        if (computerChoice == gameChoices[i]) {
            computerIndex = i;
        }
    }

    // the choices are ordered in a way such that a positive difference means the user wins
    // because 0 > 1 | 1 > 2 and 2 > 0
    // thus, we reverse the order if the difference is too big
    let indexDifference = computerIndex - humanIndex;
    if (indexDifference > 1 || indexDifference < -1) {
        indexDifference = -indexDifference;
    }
    
    return indexDifference;
}

function getComputerChoice() {
    const number = Math.floor(Math.random() * 3);
    return gameChoices[number];
}

function getHumanChoice() {
    let choice = prompt('Select your choice:');
    return choice.trim().toLowerCase();
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        let result = getWinner(humanChoice, computerChoice);

        if (result > 0) {
            console.log(`You win! ${printValues[humanChoice]} beats ${printValues[computerChoice]}.`)
            humanScore++;
        } else if (result < 0) {
            console.log(`You lose! ${printValues[computerChoice]} beats ${printValues[humanChoice]}.`)
            computerScore++;
        } else {
            console.log(`Tie!`);
        }
    }

    while((humanScore + computerScore) < 5) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
        console.log(`Human wins! ${humanScore} - ${computerScore}`);
    } else {
        console.log(`Computer wins! ${humanScore} - ${computerScore}`);
    }
}


playGame()