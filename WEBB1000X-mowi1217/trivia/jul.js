const treeInput = document.getElementById("treeInput");
const treeAnswer = document.getElementById("treeAnswer");

function checkJulgran() {
    const input = treeInput.value;
    console.log(input)
    if (input.toLowerCase() == "tyskland") {
        treeAnswer.textContent = "Du svarade: Rätt"
    }
    else {
        treeAnswer.textContent = "Du svarade: Fel"
    }
}

const KfcInput = document.getElementById("KfcInput");
const kfcAnwser = document.getElementById("kfcAnwser");

function KfcCheck() {
    const input = KfcInput.value;
    console.log(input)
    if (input.toLowerCase() == "kfc") {
        kfcAnwser.textContent = "Du svarade: Rätt"
    }
    else {
        kfcAnwser.textContent = "Du svarade: Fel"
    }
}

const ColaInput = document.getElementById("ColaInput");
const colaAnwser = document.getElementById("colaAnwser");

function ColaCheck() {
    const input = ColaInput.value;
    console.log(input)
    if (input.toLowerCase() == "coca-cola") {
        colaAnwser.textContent = "Du svarade: Rätt"
    }
    else {
        colaAnwser.textContent = "Du svarade: Fel"
    }
}