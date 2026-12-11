
let points = 0

function checkAnswers() {
    if (document.getElementById("ice1").checked) {
        points += 1
    }
    if (document.getElementById("dog1").checked) {
        points += 1
    }
    if (document.getElementById("price3").checked) {
        points += 1
    }

    document.getElementById("points").textContent = `Du fick ${points}st rätt!`
}
