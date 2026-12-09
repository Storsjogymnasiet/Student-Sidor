const resultHolder = document.getElementById("resultHolder")
const resultText = document.getElementById("resultText")


function checkAnswers() {
    const name = document.getElementById("name1")
    const rudolf = document.getElementById("rudolf3")
    const reindeer = document.getElementById("reindeer")
    const nisse = document.getElementById("nisse")

    let points = 0;

    if (name.checked) {
        points++;
    }

    if (rudolf.checked) {
        points++;
    }

    if (reindeer.value == 9) {
        points++;
    }

    if (nisse.value == 8000000) {
        points++;
    }

    resultHolder.style.display = "block";
    resultText.textContent = `Du fick ${points}st rätt!`
    
}