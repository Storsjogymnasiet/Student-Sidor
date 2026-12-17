const resultHolder = document.getElementById("resultHolder")
const resultText = document.getElementById("resultText")


function checkAnswers() {
    const name = document.getElementById("name1")
    const gift = document.getElementById("question2.3")
    const könssjukdomar = document.getElementById("könssjukdomar")
    const bodycount = document.getElementById("bodycount")
    const riktigt = document.getElementById("riktigt")
    const nissar = document.getElementById("nissar")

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

    if (bodycount.value == 21) {
        points++;
    }

    if (riktigt.value.toLowerCase() == "ja") {

        points++;
    }

    if (nissar.value == 420) {

        points++;
    }

    resultHolder.style.display = "block";

    resultText.textContent = `Du fick ${points}st rätt!`


}