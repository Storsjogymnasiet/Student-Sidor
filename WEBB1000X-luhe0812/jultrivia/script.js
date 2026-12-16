
const quizForm = document.getElementById("quizForm");
const resultat = document.getElementById("resultat");

quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let poang = 0;

    
    const fragor = ["q1", "q3", "q5"];

    fragor.forEach(function(fraga) {
        const svar = document.querySelector(
            'input[name="' + fraga + '"]:checked'
        );

        if (svar && svar.value === "1") {
            poang++;
        }
    });

    
    const svar2 = document.getElementById("q2").value.trim().toLowerCase();

    if (svar2 === "rovaniemi") {
        poang++;
    }

    
    const svar4 = document.getElementById("q4").value.trim().toLowerCase();

    if (svar4 === "6 januari" || svar4 === "6/1" || svar4 === "6:e januari") {
        poang++;
    }

    
    resultat.innerHTML = "Du fick " + poang + " av 5 poäng!";

    if (poang === 5) {
        resultat.innerHTML += "<br>Fantastiskt! Du är en riktig julexpert!";
    } else if (poang >= 3) {
        resultat.innerHTML += "<br>Bra jobbat! Du kan mycket om julen!";
    } else {
        resultat.innerHTML += "<br>Du får plugga lite mer på julens historia!";
    }
});
