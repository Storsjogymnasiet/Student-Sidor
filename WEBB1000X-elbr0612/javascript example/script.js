const clickText = document.getElementById("clickText");

let clickCount = 0;

function addClick() {
    clickCount += 1;
    clickText.textContent = `Du har tryckt på knappen ${clickCount} 0 gånger`;

    const r = Math.floor(Math.random() * 255)
    const g = Math.floor(Math.random() * 255)
    const b = Math.floor(Math.random() * 255)

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b}, 255)`
}


const capitalInput = document.getElementById("capitalInput");
const resultText = document.getElementById("resultText");

function checkCapital() {
    const input = capitalInput.value;

    if (input.toLowerCase() == "ronaldo") {
        resultText.textContent = "Du svarade: Rätt!"
    } else {
        resultText.textContent = "Du svarade: Fel!sss"
    }
}