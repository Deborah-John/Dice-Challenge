let score1 = 0;
let score2 = 0;
let maxRounds = 5;
let autoPlay;

// Load sounds
const diceSound = new Audio("./sounds/gamemisc_dice-roll-on-wood_jaku5-37414.mp3");
const winSound = new Audio("./sounds/congratulations-message-notification-sound-sfx-1-334724.mp3");

document.getElementById("rollBtn").addEventListener("click", rollDice);
document.getElementById("resetBtn").addEventListener("click", resetGame);
document.getElementById("themeBtn").addEventListener("click", toggleTheme);

function rollDice() {
  // Play dice rolling sound
  diceSound.currentTime = 0;
  diceSound.play();

  let randomNumber1 = Math.floor(Math.random() * 6) + 1;
  let randomNumber2 = Math.floor(Math.random() * 6) + 1;

  let leftImg1 = document.querySelector(".img1");
  let rightImg = document.querySelector(".img2");

  leftImg1.classList.add("shake");
  rightImg.classList.add("shake");

  setTimeout(() => {
    leftImg1.classList.remove("shake");
    rightImg.classList.remove("shake");

    leftImg1.setAttribute("src", "./images/dice" + randomNumber1 + ".png");
    rightImg.setAttribute("src", "./images/dice" + randomNumber2 + ".png");

    let heading = document.querySelector("h1");

    if (randomNumber1 > randomNumber2) {
      heading.innerHTML = "🎉 " + getPlayerName(1) + " Wins!";
      document.body.style.backgroundColor = "#2ecc71";
      score1++;
      winSound.play();
      fireConfetti();
    } else if (randomNumber1 < randomNumber2) {
      heading.innerHTML = "🥳 " + getPlayerName(2) + " Wins!";
      document.body.style.backgroundColor = "#3498db";
      score2++;
      winSound.play();
      fireConfetti();
    } else {
      heading.innerHTML = "😅 It's a Draw!";
      document.body.style.backgroundColor = "#95a5a6";
    }

    document.getElementById("score1").innerText = "Score: " + score1;
    document.getElementById("score2").innerText = "Score: " + score2;

    checkChampion();
  }, 800);
}

// ✅ Reset game
function resetGame() {
  score1 = 0;
  score2 = 0;
  document.getElementById("score1").innerText = "Score: 0";
  document.getElementById("score2").innerText = "Score: 0";
  document.querySelector("h1").innerText = "Dice Game 🎲";
  document.body.style.backgroundColor = "#393E46";
  stopAutoPlay();
}

// ✅ Player Names
function setNames() {
  let p1 = document.getElementById("p1Name").value || "Player 1";
  let p2 = document.getElementById("p2Name").value || "Player 2";
  document.getElementById("player1Label").innerText = p1;
  document.getElementById("player2Label").innerText = p2;
}

function getPlayerName(num) {
  return num === 1
    ? document.getElementById("player1Label").innerText
    : document.getElementById("player2Label").innerText;
}

// ✅ Champion mode
function checkChampion() {
  if (score1 === maxRounds) {
    alert("🏆 " + getPlayerName(1) + " is the Champion!");
    resetGame();
  } else if (score2 === maxRounds) {
    alert("🏆 " + getPlayerName(2) + " is the Champion!");
    resetGame();
  }
}

// ✅ Theme Toggle
function toggleTheme() {
  document.body.classList.toggle("light-theme");
}

// ✅ Confetti
function fireConfetti() {
  confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
}

// ✅ Auto Play
function startAutoPlay() {
  autoPlay = setInterval(rollDice, 2000);
}
function stopAutoPlay() {
  clearInterval(autoPlay);
}
