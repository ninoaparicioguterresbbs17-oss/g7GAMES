let randomNumber = Math.floor(Math.random() * 100) + 1;
let score = 10;

function checkGuess() {
    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    if (!guess) {
        message.textContent = "Masukkan angka dulu!";
        return;
    }

    if (guess === randomNumber) {
        message.textContent = "🎉 Benar! Kamu menang!";
        message.style.color = "lightgreen";
    } else {
        score--;
        document.getElementById("score").textContent = score;

        if (score <= 0) {
            message.textContent = "💀 Game Over! Angkanya: " + randomNumber;
            return;
        }

        if (guess > randomNumber) {
            message.textContent = "📉 Terlalu besar!";
        } else {
            message.textContent = "📈 Terlalu kecil!";
        }
    }
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    score = 10;
    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent = "";
    document.getElementById("guess").value = "";
}