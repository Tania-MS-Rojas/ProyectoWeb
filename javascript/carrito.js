const catalogo = [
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

document.addEventListener("DOMContentLoaded", function(){
    cargarCarrito();
});


/*----------Agregar al Carrito-----------*/

let comprar = document.getElementsByClassName("boton");
    for(let i = 0; i < comprar.length; i++) {
        comprar[i].addEventListener("click", agregarProducto);
    }

    document.getElementById("vaciar-carrito").addEventListener("click",
        function () {
            localStorage.removeItem("carrito");
            cargarCarrito();
        }
    );

function agregarProducto(compra) {
    let producto = {
        id: compra.target.getAttribute("data-id"),
        nombre: compra.target.getAttribute("data-nombre"),
        precio: compra.target.getAttribute("data-precio")
    };

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        carrito.push(producto);
        localStorage.setItem("carrito", JSON.stringify(carrito));
        cargarCarrito();
};

function cargarCarrito() {
    let listaCarrito = document.getElementById("lista-carrito");
    listaCarrito.innerHTML = "";

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        for(let i = 0; i < carrito.length; i++);
        let producto = carrito[i];

        let li = document.createElement("li");
        li.textContent = producto.nombre + " - $" + producto.precio;
        listaCarrito.appendChild(li);

};



