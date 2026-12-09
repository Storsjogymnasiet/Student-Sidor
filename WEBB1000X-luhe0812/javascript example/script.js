const clickText = document.getElementById("clickText");

let clickCount = 0;

function addClick() {

    clickCount += 1;

    clickText.textContent = `Du har fått ${clickCount}  v-pengar`;

    const r = Math.floor(Math.random() * 255)
    const g = Math.floor(Math.random() * 255)
    const b = Math.floor(Math.random() * 255)

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}







const capitalInput = document.getElementById("capitalInput");
const resultText = document.getElementById("resultText");

function checkCapital() {
    const input = capitalInput.value;

    if (input == "Oslo") {
        resultText.textContent = "Du är Albert Einstein"
    } else {
        resultText.textContent = "Du är Albert Epipen"
    }
}