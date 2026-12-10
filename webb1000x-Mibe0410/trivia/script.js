const resultHolder = document.getElementById("resultHolder")
const resultText = document.getElementById("resultText")


function checkAnswers() {
    const name = document.getElementById("name1")
    const gift = document.getElementById("question2.3")
    const könssjukdomar = document.getElementById("könssjukdomar")
    const bodycount = document.getElementById("bodycount")

    let points = 0;

    if (name.checked) {
        points++;
    }

    if (gift.checked) {
        points++;
    }

    if (könssjukdomar.value == 67) {
        points++;
    }

    if (bodycount.value == 1) {
        points++;
    }

    resultHolder.style.display = "block";
    
    resultText.textContent = `Du fick ${points}st rätt!`

    
}