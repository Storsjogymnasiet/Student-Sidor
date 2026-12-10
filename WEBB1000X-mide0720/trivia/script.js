const radios = document.getElementsByClassName("radio-correct")
const inputs = document.getElementsByClassName("number-question")
const result = document.getElementById("result")

function checkAnswers() {
    let points = 0
    for (let i = 0; i < radios.length; i++) {
        const radio = radios[i]
        if (radio.checked) points++
    }
    for (let i = 0; i < inputs.length; i++) {
        const input = inputs[i]
        if (input.value == input.dataset.answer) points++
    }
    result.textContent = `Du hade ${points} rätt.`
}