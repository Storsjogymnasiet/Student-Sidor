const clickText = document.getElementById("clickText")

let clickCount = 0


function addClick() {
    clickCount += 1
    clickText.textContent = `du har klikat på knapen ${clickCount} gånger`

    const r = Math.floor(Math.random() * 255)
    const g = Math.floor(Math.random() * 255)
    const b = Math.floor(Math.random() * 255)

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`

}


const capitalInput = document.getElementById("capitalInput")
const capitalResult = document.getElementById("capitalResult")
 
 
function checkCapital() {
 
    const input = capitalInput.value
 
    if (input.toLowerCase() == "oslo") {
        capitalResult.textContent = " Du svarade: rätt"
    } else{
 
        capitalResult.textContent = " Du svarade: fel"
    }
}
 





