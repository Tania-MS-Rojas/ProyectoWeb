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



const botonNavbar = document.getElementById('botonNavbar');
const panelLateral = document.getElementById('panelLateral');
const cerrarNavbar = document.getElementById('cerrarPanel');

if (botonNavbar && panelLateral) {
    botonNavbar.addEventListener("click", (evento) => {
    panelLateral.classList.remove('cerrado')
    });
}

if (cerrarNavbar && panelLateral) {
    cerrarNavbar.addEventListener("click", (evento) => {
        panelLateral.classList.add('cerrado');
    });
}


