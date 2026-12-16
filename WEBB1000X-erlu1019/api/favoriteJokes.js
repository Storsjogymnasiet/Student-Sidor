let savedJokes = JSON.parse(localStorage.getItem("savedJokes"))

console.log(savedJokes)

savedJokes.forEach(joke => {
    let div = document.createElement("div")
    let p1 = document.createElement("p")
    let p2 = document.createElement("p")

    p1.textContent = joke.setup
    p2.textContent = joke.delivery

    div.appendChild(p1)
    div.appendChild(p2)

    document.getElementById("joke-grid").append(div)
});
