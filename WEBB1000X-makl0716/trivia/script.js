


function checkAnswers() {
    let correctCount = 0;
    if (document.getElementById("q1a2").checked) {
        correctCount++;
    } 

    if (document.getElementById("hatt").value === "1") {
        correctCount++;
    }

    let answer = document.getElementById("text").value;
    answer = answer.toLowerCase().replace(/,/,"");
    
    if (answer === "tremor sinking" || answer === "sinking tremor") {
        correctCount++;
    }

    console.log(correctCount);
    document.getElementById("result").innerText = `du fick ${correctCount}`;
    
    
}