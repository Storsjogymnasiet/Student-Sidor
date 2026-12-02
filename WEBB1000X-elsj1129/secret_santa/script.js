const nameArea = document.getElementById("names")
const pairHolder = document.getElementById("pairHolder")

function createSecretSanta() {
    let names = nameArea.value.trim().split("\n")

    const pairs = createPairs(names)
    console.log(pairs)

    setPairHTML(pairs)
}

function setPairHTML(pairs) {
    pairHolder.innerHTML = ""
    pairs.forEach(pair => {
        let nameP = document.createElement("p")
        let linkP = document.createElement("p")

        nameP.innerHTML = pair["giver"]
        linkP.innerHTML = createURL(pair["giver"], pair["receiver"])

        pairHolder.appendChild(nameP)
        pairHolder.appendChild(linkP)
    });
}

function createURL(giver, receiver) {
    const payload = JSON.stringify({ giver, receiver });
    const encoded = toBase64(payload);

    const nextUrl = new URL("secret_santa/result.html", window.location.href);
    nextUrl.searchParams.set("encodedURL", encoded);

    return nextUrl.toString();
}

function toBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    for (const byte of bytes) {
        binary += String.fromCharCode(byte);
    }
    return btoa(binary);
}

function createPairs(names) {
    let shuffled = shuffle(names)

    const pairs = [];

    for (let i = 0; i < shuffled.length; i++) {
        const giver = shuffled[i];
        const nextIndex = i + 1;

        const receiverIndex = nextIndex < shuffled.length ? nextIndex : 0;
        const receiver = shuffled[receiverIndex];

        pairs.push({ giver, receiver });
    }

    return pairs
}

function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}