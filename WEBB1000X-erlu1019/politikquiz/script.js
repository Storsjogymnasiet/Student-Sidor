
function kontrolleraSvar1() {
    if (document.getElementById("statsminister2").checked) {
        document.getElementById("statsministerResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("statsministerResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar2() {
    if (document.getElementById("omröstning1").checked) {
        document.getElementById("omröstningsResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("omröstningsResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar3() {
    if (document.getElementById("ReinfeldtRegering3").checked) {
        document.getElementById("ReinfeldtRegeringResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("ReinfeldtRegeringResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar4() {
    if (document.getElementById("årförenkammarriksdag2").checked) {
        document.getElementById("enkammarriksdagen").textContent = "Rätt svar!";
    } else {
        document.getElementById("enkammarriksdagen").textContent = "Fel svar!";
    }
}

function kontrolleraSvar5() {
    if (document.getElementById("förstakvinnligastatsminister3").checked) {
        document.getElementById("förstakvinnligastatsminister").textContent = "Rätt svar!";
    } else {
        document.getElementById("förstakvinnligastatsminister").textContent = "Fel svar!";
    }
}

function kontrolleraSvar6() {
    if (document.getElementById("statsministerfolkhem2").checked) {
        document.getElementById("statsministerfolkhem").textContent = "Rätt svar!";
    } else {
        document.getElementById("statsministerfolkhem").textContent = "Fel svar!";
    }
}
function kontrolleraSvar7() {
    if (document.getElementById("statsministersuttitlängst1").checked) {
        document.getElementById("statsministersuttitlängst").textContent = "Rätt svar!";
    } else {
        document.getElementById("statsministersuttitlängst").textContent = "Fel svar!";
    }
}


function kontrolleraSvar8() {
    if (document.getElementById("ledamoter2").checked) {
        document.getElementById("ledamoterResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("ledamoterResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar9() {
    if (document.getElementById("eu1").checked) {
        document.getElementById("euResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("euResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar10() {
    if (document.getElementById("grundlag3").checked) {
        document.getElementById("grundlagResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("grundlagResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar11() {
    if (document.getElementById("centerpartiet2").checked) {
        document.getElementById("centerpartietResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("centerpartietResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar12() {
    if (document.getElementById("statsministerforslag1").checked) {
        document.getElementById("statsministerforslagResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("statsministerforslagResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar13() {
    if (document.getElementById("rostratt3").checked) {
        document.getElementById("rostrattResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("rostrattResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar14() {
    if (document.getElementById("misstroende2").checked) {
        document.getElementById("misstroendeResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("misstroendeResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar15() {
    if (document.getElementById("eustatsminister1").checked) {
        document.getElementById("eustatsministerResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("eustatsministerResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar16() {
    if (document.getElementById("riksdagssparr3").checked) {
        document.getElementById("riksdagssparrResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("riksdagssparrResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar17() {
    if (document.getElementById("palme2").checked) {
        document.getElementById("palmeResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("palmeResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar18() {
    if (document.getElementById("antalgrundlagar1").checked) {
        document.getElementById("antalgrundlagarResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("antalgrundlagarResultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar19() {
    if (document.getElementById("val1976_3").checked) {
        document.getElementById("val1976Resultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("val1976Resultat").textContent = "Fel svar!";
    }
}

function kontrolleraSvar20() {
    if (document.getElementById("andraGrundlag2").checked) {
        document.getElementById("andraGrundlagResultat").textContent = "Rätt svar!";
    } else {
        document.getElementById("andraGrundlagResultat").textContent = "Fel svar!";
    }
}

function visaResultat() {

    let rattSvar = [
        "statsminister2",
        "omröstning1",
        "ReinfeldtRegering3",
        "årförenkammarriksdag2",
        "förstakvinnligastatsminister3",
        "statsministerfolkhem2",
        "statsministersuttitlängst1",
        "ledamoter2",
        "eu1",
        "grundlag3",
        "centerpartiet2",
        "statsministerforslag1",
        "rostratt3",
        "misstroende2",
        "eustatsminister1",
        "riksdagssparr3",
        "palme2",
        "antalgrundlagar1",
        "val1976_3",
        "andraGrundlag2"
    ];

    let ratt = 0;
    let fel = 0;

    let sammanstallning = document.getElementById("sammanstallning");
    sammanstallning.innerHTML = "";

    for (let i = 0; i < rattSvar.length; i++) {

        let svar = document.getElementById(rattSvar[i]);
        let fraga = svar.closest("section");
        let fragetext = fraga.querySelector("p").textContent;
        let valtSvar = fraga.querySelector("input:checked");
        let korrektSvar = svar.nextElementSibling.textContent;

        if (svar.checked) {

            ratt++;

            sammanstallning.innerHTML +=
                `<div class="ratt">
                    <strong>Fråga ${i + 1} – Rätt!</strong>
                    <p>${fragetext}</p>
                    <p>Ditt svar: ${korrektSvar}</p>
                </div>`;

        } else {

            fel++;

            let dittSvar = "Inget svar";

            if (valtSvar) {
                dittSvar = valtSvar.nextElementSibling.textContent;
            }

            sammanstallning.innerHTML +=
                `<div class="fel">
                    <strong>Fråga ${i + 1} – Fel!</strong>
                    <p>${fragetext}</p>
                    <p>Ditt svar: ${dittSvar}</p>
                    <p>Rätt svar: ${korrektSvar}</p>
                </div>`;
        }
    }

    let procentRatt = Math.round(ratt / rattSvar.length * 100);
    let procentFel = 100 - procentRatt;

    document.getElementById("procent").textContent =
        procentRatt + "%";

    document.getElementById("antalRatt").textContent =
        ratt + " av 20 (" + procentRatt + "%)";

    document.getElementById("antalFel").textContent =
        fel + " av 20 (" + procentFel + "%)";

    document.getElementById("resultatcirkel").style.background =
        `conic-gradient(#23945b ${procentRatt}%, #dc4545 0)`;

    // Dölj alla frågor
    document.querySelectorAll("section").forEach(function(section) {
        section.style.display = "none";
    });

    // Dölj resultatknappen
    document.querySelector(".resultatknapp").style.display = "none";

    // Visa resultatsidan
    document.getElementById("resultatsida").style.display = "block";

    // Gå längst upp på sidan
    window.scrollTo(0, 0);
}

document.querySelectorAll("section button").forEach(function(button) {

    button.addEventListener("click", function() {

        let fraga = button.closest("section");
        let svar = fraga.querySelectorAll('input[type="radio"]');
        let valtSvar = fraga.querySelector("input:checked");

        if (svar.length === 0) {
            return;
        }

        if (!valtSvar) {
            fraga.querySelector("p:last-child").textContent =
                "Du måste välja ett svar!";
            return;
        }

        svar.forEach(function(input) {
            input.disabled = true;
        });

        button.disabled = true;
        button.textContent = "Svar registrerat";

    });

});