// Players
let playerActive = 0;
let playerP0 = document.getElementsByClassName(`player--0`)[0];
let playerP1 = document.getElementsByClassName(`player--1`)[0];
let player = document.getElementsByClassName(`player--${playerActive}`)[0];
let nameActive = document.getElementById(`name--${playerActive}`);

//main
const main = document.querySelector("main");

// Buttons
const btnRollDice = document.querySelector(".btn--roll");
const btnHold = document.querySelector(".btn--hold");
const btnNew = document.querySelector(".btn--new");

// Dice
const displayDice = document.querySelector(".dice"); // selection of the dice img

// Score
const scoreP0 = document.getElementById("score--0");
const scoreP1 = document.getElementById("score--1");
const currentScoreP0 = document.getElementById("current--0");
const currentScoreP1 = document.getElementById("current--1");
let scoreActive = document.getElementById(`score--${playerActive}`);
let currentScoreActive = document.getElementById(`current--${playerActive}`);
let gameIsON = true;

// Initialisation

// Functions
const switchPlayer = function () {
  currentScoreActive.textContent = 0; // Point's initialisation of the player whose play one
  playerActive = playerActive === 0 ? 1 : 0; // Switch of players
  playerP0.classList.toggle("player--active"); // Add/Remove of the 'playe--active' class
  playerP1.classList.toggle("player--active"); // Add/Remove of the 'playe--active' class

  player = document.getElementsByClassName(`player--${playerActive}`)[0];

  scoreActive = document.getElementById(`score--${playerActive}`); // Update of the active score variable
  currentScoreActive = document.getElementById(`current--${playerActive}`); // Update of the active current score variable
  nameActive = document.getElementById(`name--${playerActive}`);
};

const init = function () {
  nameActive.textContent = `Player ${playerActive + 1}`;
  player.classList.remove("player--winner");
  player.classList.remove("player--active");
  playerActive = 0;
  player = document.getElementsByClassName(`player--${playerActive}`)[0];
  player.classList.add("player--active");
  currentScoreActive = document.getElementById(`current--${playerActive}`);
  scoreP0.textContent = 0;
  scoreP1.textContent = 0;
  currentScoreP0.textContent = 0;
  currentScoreP1.textContent = 0;
  displayDice.hidden = true;
  gameIsON = true;
  main.style.boxShadow = "1px 10px 30px  var(--color-olive)";
};

init();

btnRollDice.addEventListener("click", function () {
  if (gameIsON) {
    const dice = Math.trunc(Math.random() * 6 + 1);
    const currentScore = Number(currentScoreActive.textContent);

    displayDice.hidden = false;
    displayDice.src = `./Type 3 DIce/face ${dice} dice.svg`; // display of img's dice following the number genrate
    if (dice !== 1) {
      //const currentScore = Number(currentScore.textContent);
      currentScoreActive.textContent = currentScore + dice; // display of the score according to the dice
    } else {
      switchPlayer();
    }
  }
});

btnHold.addEventListener("click", function () {
  if (gameIsON) {
    scoreActive.textContent =
      Number(scoreActive.textContent) + Number(currentScoreActive.textContent);

    if (scoreActive.textContent >= 100) {
      gameIsON = false;
      player.classList.add("player--winner");
      displayDice.hidden = true;
      nameActive.textContent = "Winners!";
      main.style.boxShadow = "1px 10px 30px  var(--color-orange)";
    } else {
      switchPlayer();
    }
  }
});

btnNew.addEventListener("click", init);
