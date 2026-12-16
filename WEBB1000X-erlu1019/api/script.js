let setup = null
let delivery = null

let savedJokes = []

async function getJoke() {

    const response = await fetch("https://v2.jokeapi.dev/joke/Any")
    const result = await response.json()

    if (result.type == "single") {
        delivery = "joke"
    } else {
        setup = result.setup
        delivery = result.delivery

        document.getElementById("setup").textContent = setup
        document.getElementById("delivery").textContent = delivery
    }
}

function saveJoke(){
    if (delivery == null) {
        return
    }

    let joke = {
        "type": "twopart",
        "setup": setup,
        "delivery" : delivery
    }

    savedJokes.push(joke)
    localStorage.setItem("savedJokes", JSON.stringify(savedJokes))
}


document.getElementById("jokeButton").addEventListener("click", getJoke);
document.getElementById("favoriteButton").addEventListener("click", saveJoke);

savedJokes = JSON.parse(localStorage.getItem("savedJokes"))
if (savedJokes == null) {
    savedJokes = []
}
getJoke()