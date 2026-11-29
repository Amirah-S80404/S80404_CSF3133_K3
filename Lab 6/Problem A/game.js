// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Starts the game after validating player name
function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + nameInput + "!";
  document.getElementById("startTime").innerHTML = "Started at: " + new Date().toString();
}

// Returns a random computer choice from an array
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Plays one round and updates DOM, score, and history
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update both choice images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  let outcome = "";
  let message = "";
  let color = "grey";

  // Decide outcome using if...else
  if (playerChoice === computerChoice) {
    outcome = "Draw";
    message = "It's a Draw! Both chose " + playerChoice + ".";
    color = "grey";
    draws++;
    document.getElementById("draws").innerHTML = draws;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    message = "You Win! " + playerChoice + " beats " + computerChoice + ".";
    color = "green";
    wins++;
    document.getElementById("wins").innerHTML = wins;
  } else {
    outcome = "Lose";
    message = "You Lose! " + computerChoice + " beats " + playerChoice + ".";
    color = "red";
    losses++;
    document.getElementById("losses").innerHTML = losses;
  }

  // Update result text and color
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = message;
  resultEl.style.color = color;

  // Store result in array and append row to history table
  results.push(outcome);
  document.getElementById("historyBody").innerHTML +=
    "<tr>" +
    "<td>" + roundCount + "</td>" +
    "<td>" + playerChoice + "</td>" +
    "<td>" + computerChoice + "</td>" +
    "<td>" + outcome + "</td>" +
    "</tr>";
}

// Calculates total rounds and rounded win percentage using a for loop
function showSummary() {
  let winCount = 0;

  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const totalRounds = results.length;
  const winPercentage = totalRounds === 0 ? 0 : Math.round((winCount / totalRounds) * 100);

  document.getElementById("summary").innerHTML =
    "You played " + totalRounds + " rounds and won " + winPercentage + "%.";
}

// Resets scores, results array, history rows, and messages
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("summary").innerHTML = "";
}