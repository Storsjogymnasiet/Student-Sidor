const usernameinput = document.getElementById("username-input");
const welcomeMessage = document.getElementById("welcomeMessage");
const loginbtn = document.getElementById("btn-login");
const julenbox = document.getElementById("julen-box");
const submitButton = document.getElementById("btn-submit");
const resultText = document.getElementById("result-text");

const q21Label = document.getElementById("q21-label")
const q22Label = document.getElementById("q22-label")
const q23Label = document.getElementById("q23-label")

const q31Label = document.getElementById("q31-label")
const q32Label = document.getElementById("q32-label")
const q33Label = document.getElementById("q33-label")

const q41Label = document.getElementById("q41-label")
const q42Label = document.getElementById("q42-label")
const q43Label = document.getElementById("q43-label")


let playername = "player";

function showWelcomeMessage() {
    playername = usernameinput.value;
    welcomeMessage.textContent = "yahoohohohoho marry christmas";
};


function checkanswers() {
    let score = 0;

    let answergävle = document.getElementById("q20-gävle");

    q21Label.style.color = "red"
    q22Label.style.color = "green"
    q23Label.style.color = "red"
    if (answergävle.checked) {
        score += 1;
    }

    let answerjapan = document.getElementById("q30-japan");
    if (answerjapan.checked) {
        score += 1;
    } else{
        q31Label.style.color = "green"
        q32Label.style.color = "red"
        q33Label.style.color = "red"
    }


    let answerbafana = document.getElementById("q40-bafana");
    if (answerbafana.checked) {
        score += 1;
    }
    else{
        q41Label.style.color = "red"
        q42Label.style.color = "red"
        q43Label.style.color = "green"
    }
    resultText.textContent = `${playername} got ${score} out of 3`
}

loginbtn.addEventListener("click", showWelcomeMessage);
submitButton.addEventListener("click", checkanswers);









