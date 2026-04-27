let randomNumber = Math.floor(Math.random() * 20) + 1;
let min = 1;
let max = 20;

function checkGuess() {
    let guess = Number(document.getElementById("guess").value);

    if (!guess || guess < 1 || guess > 20) {
        document.getElementById("message").innerText = "Enter number 1 to 20";
        return;
    }

    if (guess === randomNumber) {
        document.getElementById("message").innerText = "Correct!";
        document.getElementById("hint").innerText = "";
    }
    else if (guess < randomNumber) {
        min = guess;
        document.getElementById("message").innerText = "Too small!";
    }
    else {
        max = guess;
        document.getElementById("message").innerText = "Too big!";
    }

    document.getElementById("hint").innerText =
        "Number is between " + min + " and " + max;
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 20) + 1;
    min = 1;
    max = 20;

    document.getElementById("hint").innerText = "";
    document.getElementById("message").innerText = "";
    document.getElementById("guess").value = "";
}