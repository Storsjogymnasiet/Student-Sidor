const rättText = document.getElementById("rättText");
const resultat = document.getElementById("resultat");

let rätt = 0;

function checkAnswers() {
    rätt = 0
    if (document.getElementById("oskuld1").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }

    if (document.getElementById("omkrets3").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }
    if (document.getElementById("paket3").checked) {
        rätt++;
    } else {
        console.log("FEL")
    }

    rättText.innerHTML = `Du har ${rätt} rätt!`

}
