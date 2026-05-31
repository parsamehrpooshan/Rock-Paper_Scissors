const choices = ["rock", "paper", "scissors"];
let playerScore = 0;
let computerScore = 0;

const checkWinner = (player, computer) => {
  if (player === computer) {
    return "draw";
  } else if (player === "rock") {
    return computer === "scissors" ? "player" : "computer";
  } else if (player === "paper") {
    return computer === "rock" ? "player" : "computer";
  } else {
    return computer === "paper" ? "player" : "computer";
  }
};

const showResult = (result) => {
  if (result === "player") {
    console.log("you win");
    playerScore++;
  } else if (result === "computer") {
    console.log("you lose!");
    computerScore++;
  } else {
    console.log("it is a tie");
  }

  console.log(`player score is ${playerScore}`);
  console.log(`computer score is ${computerScore}`);
  console.log("...............");
};

const play = () => {
  const playerChoice = prompt(
    "please choose rock,paper,scissors - see the result in console"
  );
  if (choices.indexOf(playerChoice?.toLowerCase()) !== -1) {
    console.log(`you chose ${playerChoice}`);
  } else {
    console.log("please choose rock, paper ,scissors");
    return;
  }

  const randomNumber = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomNumber];
  console.log(`computer chose ${computerChoice}`);

  const gameResult = checkWinner(playerChoice, computerChoice);
  showResult(gameResult);
  play();
};

play();
