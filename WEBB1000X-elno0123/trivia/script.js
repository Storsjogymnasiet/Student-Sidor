const clickText = document.getElementById("clickText")

let clickCount = 0

function addClick() {

    clickCount += 1
    clickText.textContent = `här har du julfrågor och en knapp för adhd ${clickCount} `

    const r = Math.floor(Math.random() * 255)
    const g = Math.floor(Math.random() * 255)
    const b = Math.floor(Math.random() * 255)

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}




const capitalInput = document.getElementById("capitalInput")
const capitalResult = document.getElementById("capitalResult")

function checkCapital1() {
    const input = capitalInput1.value

    if (input.toLowerCase() == "sant") {
        capitalResult1.textContent = "Omg du svarade rätt GRATTIS!!!!"
    } else {
        capitalResult1.textContent = "haha du svarade fel IMAGINE"
    }
}
function checkCapital2() {
    const input = capitalInput2.value

    if (input.toLowerCase() == "tjeckien") {
        capitalResult2.textContent = "Omg du svarade rätt GRATTIS!!!!"
    } else {
        capitalResult2.textContent = "haha du svarade fel IMAGINE"
    }
}
function checkCapital3() {
    const input = capitalInput3.value

    if (input.toLowerCase() == "apelsin") {
        capitalResult3.textContent = "Omg du svarade rätt GRATTIS!!!!"
    } else {
        capitalResult3.textContent = "haha du svarade fel IMAGINE"
    }
}
function checkCapital4() {
    const input = capitalInput4.value

    if (input.toLowerCase() == "glühwein") {
        capitalResult4.textContent = "Omg du svarade rätt GRATTIS!!!!"
    } else {
        capitalResult4.textContent = "haha du svarade fel IMAGINE"
    }
}