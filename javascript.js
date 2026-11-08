const boton = document.getElementById("modo");

let modoOscuro = localStorage.getItem("modoOscuro") === "true";


function aplicarModo() {
    
    document.body.classList.toggle("modo_oscuro", modoOscuro);
    boton.textContent = modoOscuro ? "Modo Claro ☀️" : "Modo Oscuro 🌕";
} 

boton.addEventListener("click", () => {
    modoOscuro = !modoOscuro

        localStorage.setItem("modoOscuro", modoOscuro);
        aplicarModo();
    });


aplicarModo();


