const gingerbreadSlider = document.getElementById("gingerbreadSlider")
const peparkakValue = document.getElementById("peparkakValue")

gingerbreadSlider.oninput = function () {
    console.log(this.value)
    peparkakValue.textContent = `${this.value}st bitar`
}


function answers() {
    const name = document.getElementById("namedeer")
    const naughty = document.getElementById("badboy")
    const when = document.getElementById("julisve")
    const wish = document.getElementById("gingerbreadSlider")

    let points = 0;


    if (name.checked) {
        points++;
    }

    if (naughty.checked) {
        points++;
    }
    if (when.value == 1100) {
        points++;
    }
    if (wish.value == 3) {
        points++;
    }

    return points

}





function alerting() {
    const points = answers()

    alert(`Du fick ${points} poäng!`)
}
