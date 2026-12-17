const right1 = document.getElementById("right1")
const right2 = document.getElementById("right2")
const right3 = document.getElementById("right3")

function checkAnswers() {
    let rightCount = 0
    if (right1.checked) {
        rightCount += 1
    }
    if (right2.checked) {
        rightCount += 1
    }
    if (right3.checked) {
        rightCount += 1
    }

    document.getElementById("rightHeader").textContent = "Resultat"
    document.getElementById("rightText").textContent = `Du fick ${rightCount}st rätt`
}