const resultHolder = document.getElementById("resultHolder")
const resultText = document.getElementById("resultText")


function checkAnswers() {
    const santa = document.getElementById("name1")
    const gröt = document.getElementById("rudolf3")
    const rund = document.getElementById("reindeer")

    let points = 0;

    if (santa.checked) {
        points++;
    }

    if (gröt.checked) {
        points++;
    }

    if (rund.value == 9) {
        points++;
    }


    resultHolder.style.display = "block";
    resultText.textContent = `Du fick ${points}st rätt!`
    
}