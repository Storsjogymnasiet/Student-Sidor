const clickText = document.getElementById("clickText")

let clickCount = 0 

function addClick(){

    clickCount += 1
    clickText.textContent = `du har klickat på knappen ${clickCount} gånger`

    const r = Math.floor(Math.random() * 255)
    const g = Math.floor(Math.random() * 255)
    const b = Math.floor(Math.random() * 255)

document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`

}





const capitalInput = document.getElementById("capitalInput")
const capitalResult = document.getElementById("capitalResult")

function checkLastname(){
    const input = capitalInput.value 

    if (input.toLowerCase() == "sjöling njord") {
        capitalResult.textContent = "du svarade rätt!"
    } else {
        capitalResult.textContent = "fel"
    }
}