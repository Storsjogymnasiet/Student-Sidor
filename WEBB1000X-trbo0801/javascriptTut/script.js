const clickText = document.getElementById("clickText");
const nameOutput = document.getElementById("nameOutput");
const nameInput = document.getElementById("nameInput");

let clicks = 0;


function addClick(){
    clicks++;
    clickText.innerHTML = `Hejsan, du har kclicat på knappen ${clicks} Gånger`

    let r = Math.floor (Math.random() * 255)
    let g = Math.floor (Math.random() * 255)
    let b = Math.floor (Math.random() * 255)
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}


function updateName(){
    let name = nameInput.value
    nameOutput.innerHTML = `Hej ${name} du är gammal som en potatisbulle`;
}