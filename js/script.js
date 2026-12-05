const modesombre =document.querySelector("#modesombre")

if (localStorage.getItem("mode")==="sombre"){
    document.body.classList.add("mode-sombre");
    modesombre.textContent="mode lumière"
}
modesombre.addEventListener("click", function() {
    document.body.classList.toggle("mode-sombre");

    const estsombre = document.body.classList.contains("mode-sombre")
localStorage.setItem("mode",estsombre ? "sombre":"mode lumière");
modesombre.textContent=estsombre ? "mode lumière": "sombre"
})

