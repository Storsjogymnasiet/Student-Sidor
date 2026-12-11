const resultHolder = document.getElementById("resultHolder")
const resultText = document.getElementById("resultText")


function checkAnswers() {
    const place = document.getElementById("place1")
    const otherPlace = document.getElementById("otherPlace2")
    const liters = document.getElementById("liters")


    let points = 0;

    if (place.checked) {
        points++;
    }

    if (otherPlace.checked) {
        points++;
    }


    if (liters.value == 50000000) {
        points++;
    }

    resultHolder.style.display = "block";
    resultText.textContent = `Du fick ${points}st rätt!`
    
}