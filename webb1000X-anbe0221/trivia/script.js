


const tomteInput = document.getElementById("tomteInput")
const tomteResult = document.getElementById("tomteResult")
 
 
function checktomte() {
 
    const input = tomteInput.value
 
    if (input.toLowerCase() == "nikolaus") {
        tomteResult.textContent = " Du svarade: rätt"
    } else{
 
        tomteResult.textContent = " Du svarade: fel"
    }
}
 


const renenInput = document.getElementById("renenInput")
const renenResult = document.getElementById("renenResult")
 
 
function checkrenen() {
 
    const input = renenInput.value
 
    if (input.toLowerCase() == "rudolf") {
        renenResult.textContent = " Du svarade: rätt"
    } else{
 
        renenResult.textContent = " Du svarade: fel"
    }
}




const julInput = document.getElementById("julInput")
const julResult = document.getElementById("julResult")
 
 
function checkjul() {
 
    const input = julInput.value
 
    if (input.toLowerCase() == "25") {
        julResult.textContent = " Du svarade: rätt"
    } else{
 
        julResult.textContent = " Du svarade: fel"
    }
}