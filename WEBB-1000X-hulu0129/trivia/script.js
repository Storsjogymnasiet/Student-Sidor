const tjugofyraInput = document.getElementById("tjugofyraInput")
const tjugofyraResult = document.getElementById("tjugofyraResult")

function checkResult(){
    const input = tjugofyraInput.value

    if (input == "24"){
        tjugofyraResult.textContent = "Du svarade rätt"
    } else{
        tjugofyraResult.textContent = "Du svarade fel!"
    }
}

const kalleInput = document.getElementById("kalleInput")
const kalleResult = document.getElementById("kalleResult")

function ankaResult(){
    const input = kalleInput.value
    if (input == "kalle anka"){
        kalleResult.textContent = "rätt"
    } else{
        kalleResult.textContent = "fel"
    }
}

const colaInput = document.getElementById("colaInput")
const colaResult = document.getElementById("colaResult")

function tomteResult(){
    const input = colaInput.value
    if (input == "coca cola"){
        colaResult.textContent = "rätt"
    } else{
        colaResult.textContent = "fel"
    }
}

