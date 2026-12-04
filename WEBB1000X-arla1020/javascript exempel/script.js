const clickText = document.getElementById("clickText");
const nameInput = document.getElementById("nameInput");
const nameOutput = document.getElementById("nameOutput");

let clicks = 0;

function addClick(){
    clicks++;
    clickText.innerHTML = `Tjääää, du ha tryckt på knappen ${clicks} gånger`

    let r = Math.floor(Math.random() * 255)
    let g = Math.floor(Math.random() * 255)
    let b = Math.floor(Math.random() * 255)

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

function updateName() {
    let name = nameInput.value
    nameOutput.innerHTML = `Tjäää ${name}, visst äre trök vädur ida :sob:`
}