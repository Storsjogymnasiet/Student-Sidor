let rätt = 0;

function checkAnswers() {
    rätt = 0

    if (document.getElementById("renar1").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }


    if (document.getElementById("ålder3").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }


    if (document.getElementById("vika2").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }


    if (document.getElementById("dubbla1").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }


    if (document.getElementById("bock1").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }


    if (document.getElementById("rudolf2").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }


    if (document.getElementById("ensam3").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }


    if (document.getElementById("julgran3").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }


    if (document.getElementById("lussebulle2").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }


    if (document.getElementById("grön3").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }

    document.getElementById("resultText").textContent = `Du fick ${rätt} / 10 rätt`


}