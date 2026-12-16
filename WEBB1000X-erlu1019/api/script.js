
async function getJoke() {

    const response = await fetch("https://v2.jokeapi.dev/joke/Any")
    const result = await response.json()

    if (result.type == "single") {
        const delivery = "joke"
    } else {
        const setup = result.setup
        const delivery = result.delivery

        document.getElementById("setup").textContent = setup
        document.getElementById("delivery").textContent = delivery
    }


}

document.getElementById("jokeButton").addEventListener("click", getJoke);


getJoke()