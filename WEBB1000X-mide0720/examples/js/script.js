const clickText = document.getElementById("clickText")
const capitalInput = document.getElementById("capitalInput")
const capitalResult = document.getElementById("capitalResult")

let clickCount = 0

function addClick() {
    clickCount += 1
    clickText.textContent = `Du kar klickat på knappen ${clickCount} gånger`

    const r = Math.floor(Math.random() * 255)
    const g = Math.floor(Math.random() * 255)
    const b = Math.floor(Math.random() * 255)

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}

function checkCapital() {
    capitalResult.textContent = "Kontrollerar svar... :P"
    const input = capitalInput.value.trim().replace(/\(.*?\);?$/,"")

    if (input.length <= 0) {
        capitalResult.textContent = "Ditt svar är tom. :|"
    } else if (input == "System.out.println") {
        capitalResult.textContent = "Du svarade rätt! :D"
    } else if (input == "System.out.print") {
        capitalResult.textContent = "Nästan! Javas standard vill ha en newline på slutet. hur kan du göra det? :\\"
    } else if (input.toLowerCase() == "system.out.println") {
        capitalResult.textContent = "Nästan! System.out.println ska ha stor bokstav i början. ;)"
    } else if (input.toLowerCase() == "system.out.print") {
        capitalResult.textContent = "Nästan! Kom ihåg kapitalisering. ;)"
    } else {
        capitalResult.textContent = "Du svarade fel. :("
    }
}