const capitalInput = document.getElementById("capitalInput");
const resultText = document.getElementById("resultText");

function checkCapital() {
    const input = capitalInput.value;

    if (input.toLowerCase() == "red") {
        resultText.textContent = "Du svarade: Rätt!"
    } else {
        resultText.textContent = "Du svarade: Fel!sss"
    }
}




const clickText = document.getElementById("clickText");

let clickCount = 0;

function addClick() {
    clickCount += 1;
    clickText.textContent = `You have recived ${clickCount} christmas presents`;

    const r = Math.floor(Math.random() * 255)
    const g = Math.floor(Math.random() * 255)
    const b = Math.floor(Math.random() * 255)

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b}, 255)`
}

function checkAnswers(){
    if(document.getElementById("answer1").checked){
        document.getElementById("result1").textContent = "Correct!"
    } else {
        document.getElementById("result1").textContent = "Wrong!"
    }

    if(document.getElementById("answer2").checked){
        document.getElementById("result2").textContent = "Correct!"
    } else {
        document.getElementById("result2").textContent = "Wrong!"
    }

    if(document.getElementById("answer3").checked){
        document.getElementById("result3").textContent = "Correct!"
    } else {
        document.getElementById("result3").textContent = "Wrong!"
    }

    if(document.getElementById("answer4").checked){
        document.getElementById("result4").textContent = "Correct!"
    } else {
        document.getElementById("result4").textContent = "Wrong!"
    }
}