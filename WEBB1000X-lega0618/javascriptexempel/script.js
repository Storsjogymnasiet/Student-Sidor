const clickText = document.getElementById(clickText);
const nameInput = document.getElementById(nameInput);
const nameOutput = document.getElementById(nameOutput);


let clicks = 0;

function addClick(){
    clicks++;

    clickText.innerHTML = `Hej du har klickat på knappen ${clicks} gånger`

    let r =Math.floor (Math.random() * 255)

    document.body.style.backgroundColor = `rgb(${f},0,225)`

}


function updateName(){
    let == nameInput.value
    nameInput.innerHTML = `Hej ${name}, visst är det varm här inne`

}