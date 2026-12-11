function Svar()
{
    let antal = 0
    let Svar2 = document.getElementById("2").checked
    
    let Svar4 = document.getElementById("4").checked
    
    let Svar9 = document.getElementById("9").checked
    if (Svar2 == true)
    {
        antal = antal +1
    }
    
    if (Svar4 == true)
    {
        antal = antal +1
    }
    
    if (Svar9 == true)
    {
        antal = antal +1
    }

document.getElementById("count").style.visibility = "visible"
document.getElementById("count").textContent = "Antal rätt: " + antal
}