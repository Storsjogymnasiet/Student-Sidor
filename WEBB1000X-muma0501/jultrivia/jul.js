const usernameinput = document.getElementById("username-input");
const welcomeMessage = document.getElementById("welcomeMessage");
const loginbtn = document.getElementById("btn-login");
const julenbox = document.getElementById("julen-box");
const submitButton = document.getElementById("btn-submit");
const resultText = document.getElementById("result-text");


let playername = "player";

function showWelcomeMessage() {
    playername = usernameinput.value;
    welcomeMessage.textContent = "yahoohohohoho marry christmas";
};


function checkanswers() {
    let score = 0;

    let answergävle = document.getElementById("q20-gävle");
    if (answergävle.checked) {
        score += 1;
    }

    let answerjapan = document.getElementById("q30-japan");
    if (answerjapan.checked) {
        score += 1;
    }

    let answerbafana = document.getElementById("q40-bafana");
    if (answerbafana.checked) {
        score += 1;
    }
    resultText.textContent = `${playername} got ${score} out of 3`
}

loginbtn.addEventListener("click", showWelcomeMessage);
submitButton.addEventListener("click", checkanswers);









