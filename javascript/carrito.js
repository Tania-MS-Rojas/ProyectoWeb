const contador = document.getElementById("contador");
const vaciar = document.getElementById("vaciar_carrito");
const carritoContenedor = document.getElementById("carrito")


function obtenerCarrito() {
    return JSON.parse(localStorage.getItem("carrito")) || [];
}


function guardarCarrito(carrito){
    localStorage.setItem("carrito", JSON.stringify(carrito));
}


function actualizarContador() {
    if(!contador) return;
    contador.textContent = obtenerCarrito().length;
}


function agregarAlCarrito(idProducto) {

    const productoEncontrado = catalogo.find(producto => producto.id === idProducto);

    if(!productoEncontrado) return;

    const carrito = obtenerCarrito();
    carrito.push(productoEncontrado);
    guardarCarrito(carrito);
    actualizarContador();

     const indiceExistente = carrito.findIndex(item => item.id === producto.id);
        if(indiceExistente !== -1) {
            carrito[indiceExistente].cantidad ++;}
        
}


if(vaciar) {
    vaciar.addEventListener("click", () => {
        localStorage.removeItem("carrito");
        actualizarContador();
        renderizarCarrito();
    });
}


function renderizarCarrito() {

    if (!carritoContenedor) return;

    const productos = obtenerCarrito();

    if(productos.length == 0) {
        carritoContenedor.innerHTML = `
            <div>
            <p class="no_productos">Tu carrito está vacío.</p>
            </div>`
            vaciar_carrito.style.display = "none";
            return;
    } else {
        carritoContenedor.innerHTML = "";

        productos.forEach((producto) => {

            carritoContenedor.innerHTML += `
            <div class="tarjeta_carrito">
                <img src="${producto.imagen}" alt="${producto.alt}" id="imagen${producto.id}" class="imagen_carrito">
                <h3 class="nombre_producto">${producto.nombre}</h3>
                <div class="precio_cantidad">
                <input type="number" value="${producto.cantidad} min="1" max="50" class="input_cantidad">
                <p class="span1">$${producto.precio}</p>
                <button class="tacho">🗑️</button>
                </div>
            </div>
            `;
        });
    };
}
 


actualizarContador();
renderizarCarrito();












/*const catalogo = [
    {id: "1", nombre: "Lobex", precio: 45000},
    {id: "2", nombre: "Lobex Ultra", precio: 55000},
    {id: "3", nombre: "Lobato", precio: 9000},
    {id: "4", nombre: "Shampoo Neutro", precio: 5000},
    {id: "5", nombre: "Shampoo Aires del Bosque", precio: 5000},
    {id: "6", nombre: "Cepillo", precio: 6000},
    {id: "7", nombre: "Cepillo Antipelos", precio: 6000},
    {id: "8", nombre: "Pipeta Antipulgas", precio: 8000},
    {id: "9", nombre: "Cepillo de Dientes", precio: 4000},
    {id: "10", nombre: "Cortauñas", precio: 8000},
    {id: "11", nombre: "Cuenco Comedero", precio: 10000},
    {id: "12", nombre: "Cuenco Bebedero", precio: 10000},
    {id: "13", nombre: "Juguete Mordedor", precio: 10000, variantes:["Hueso", "Luna", "Pata de pollo", "Palo"]},
    {id: "14", nombre: "Cobertor Antidesgarro", precio: 25000, variantes:["1 cuerpo", "2 cuerpos", "3 cuerpos"]},

]
*/



