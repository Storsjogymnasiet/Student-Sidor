const shareBtn = document.getElementById("share")
const printBtn = document.getElementById("print")

printBtn.addEventListener("click", (event) => {
    print()
})

shareBtn.addEventListener("click", async (event) => {
    await navigator.clipboard.writeText(window.location.href);
})



