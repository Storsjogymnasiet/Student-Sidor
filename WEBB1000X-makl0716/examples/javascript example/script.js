const clickText = document.getElementById("clickText");
const nameInput = document.getElementById("nameInput");
const nameOutput = document.getElementById("nameOutput");

let clicks = 0;

function addClick(){
    clicks ++;

    clickText.innerHTML = `button ${clicks} times`;

    let r = Math.floor(Math.random() * 255);

    document.body.style.backgroundColor = `rgb(${r}, ${r}, 255)`;
};

function updateName(){
    let name = nameInput.value;
    nameOutput.innerHTML = `hi ${name}, dont forget to drink water`;
};