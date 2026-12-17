const answer1 = document.getElementById("answer1")
const answer2 = document.getElementById("answer2")
const answer3 = document.getElementById("answer3")
const answer4 = document.getElementById("answer4")
const answer5 = document.getElementById("answer5")
const answer6 = document.getElementById("answer6")
const rightText = document.getElementById("rightText")

function checkAnswers() {
    let points = 0

    if (answer1.checked) {
        points += 1
    }

    if (answer2.checked) {
        points += 1
    }

    if (answer3.value == 24) {
        points += 1
    }

    if (answer4.value == 4) {
        points += 1
    }


    if (answer5.value.toLowerCase() == "julafton" || answer4.value.toLowerCase() == "aftonjul") {
        points += 1
    }

    if (answer6.value.toLowerCase() == "tomten" || answer6.value.toLowerCase() == "jultomten") {
        points += 1
    }

    rightText.textContent = `Du fick ${points}st rätt`
}