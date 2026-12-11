let secretNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;
let maxAttempts = 7;
let gameOver = false;

function checkGuess() {

    if (gameOver) return;

    let guess = Number(document.getElementById("guess").value);

    let message = document.getElementById("message");

    if (guess < 1  guess > 100  !Number.isInteger(guess)) {
        message.textContent = "1 dan 100 gacha son kiriting!";
        return;
    }

    attempts++;

    document.getElementById("attemptCount").textContent = attempts;

    let dots = document.querySelectorAll(".attempts span");

    dots[attempts - 1].classList.add("used");

    if (guess === secretNumber) {

        message.textContent = "🎉 Tabriklayman! Siz topdingiz!";
        message.style.color = "green";
        gameOver = true;

    } else if (attempts === maxAttempts) {

        message.textContent = "Yutqazdingiz! Yashirin son: " + secretNumber;
        message.style.color = "red";
        gameOver = true;

    } else if (guess < secretNumber) {

        message.textContent = "Kattaroq son kiriting! ⬆️";

    } else {

        message.textContent = "Kichikroq son kiriting! ⬇️";

    }

    document.getElementById("guess").value = "";
    
    if (gameOver) {
        document.getElementById("checkBtn").disabled = true;
    }
}

function restartGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;
    gameOver = false;

    document.getElementById("attemptCount").textContent = 0;

    document.getElementById("message").textContent =
        "Omad tilayman! Sonni toping.";

    document.getElementById("message").style.color = "#344f50";

    document.getElementById("guess").value = "";

    document.getElementById("checkBtn").disabled = false;

    let dots = document.querySelectorAll(".attempts span");

    dots.forEach(dot => {
        dot.classList.remove("used");
    });
}