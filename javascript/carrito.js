/*----------------------------------Carga y Guardado de Carrito---------------------------*/
const contador = document.getElementById("contador");
const vaciar = document.getElementById("vaciar_carrito");
const carritoContenedor = document.getElementById("carrito")
const carritoPago = document.getElementById("carritoPago")


function obtenerCarrito() {
    return JSON.parse(localStorage.getItem("carrito")) || [];
}


function guardarCarrito(carrito){
    localStorage.setItem("carrito", JSON.stringify(carrito));
}


/*------------------------------------Actualizar Carrito-------------------------------*/

function actualizarContador() {
    if(!contador) return;

    const carrito = obtenerCarrito();
    let cantidadProductos = 0;

    carrito.forEach((producto) => {
        cantidadProductos += Number(producto.cantidad);
    });
    contador.textContent = cantidadProductos;
    
}

window.addEventListener("storage", actualizarContador);


/*--------------------------------Agregar al Carrito-------------------------------------*/
function agregarAlCarrito(idProducto) {

    const productoEncontrado = catalogo.find(producto => producto.id === idProducto);

    if(!productoEncontrado) return;

    const carrito = obtenerCarrito();

    const indiceExistente = carrito.findIndex(item => item.id === idProducto);
        if(indiceExistente !== -1) {
            carrito[indiceExistente].cantidad ++;
    } else {
        productoEncontrado.cantidad = 1;
        carrito.push({...productoEncontrado, cantidad: 1});        
    };

    guardarCarrito(carrito);
    actualizarContador();
}

if(vaciar) {
    vaciar.addEventListener("click", () => {
        localStorage.removeItem("carrito");
        actualizarContador();
        renderizarCarrito();
    });
}


/*----------------------------------------Renderizar Carrito----------------------------------*/

function renderizarCarrito() {

    if (!carritoContenedor) return;

    const productos = obtenerCarrito();

    if(productos.length == 0) {
        carritoContenedor.innerHTML = `
            <div>
            <p class="no_productos">Tu carrito está vacío.<br>Cerrando...</p>
            </div>`
            carritoPago.style.display = "";
            carritoPago.innerHTML = `<p class="total-vacio">$0,00</p>`;
            vaciar.style.display = "none";
            setTimeout(() => {
            window.close();
            }, 2500);
            return;
    } else {
        carritoContenedor.innerHTML = "";
        let total = 0;

        productos.forEach((producto) => {
            const subtotal = producto.precio * producto.cantidad;
            total += subtotal;

            carritoContenedor.innerHTML += `
            <div class="tarjeta_carrito">
                <img src="${producto.imagen[0]}" alt="${producto.alt}" id="imagen${producto.id}" class="imagen_carrito">
                <h3 class="nombre_producto">${producto.nombre}</h3>
                <div class="precio_cantidad">
                    <p class="span1">$${producto.precio.toLocaleString('es-AR')}</p>
                    <input type="number" value="${producto.cantidad}" min="1" max="50" class="input_cantidad">
                    <p class="span1">$${subtotal.toLocaleString('es-AR')}</p>
                    <button onclick="eliminarProducto('${producto.id}')" class="tacho">🗑️</button>
                </div>
            </div>
            `;
        });

        const envio = document.querySelector("input:checked")?.value || "0";
        const totalConEnvio = total + Number(envio)

        carritoPago.innerHTML = `
        <div class="total">
            <h3 class="subtotal">Subtotal: $${total.toLocaleString('es-AR')}</h3>
            <div class="opciones-envio">
                <h4>Elegí el tipo de envío:</h4>
                    <label>
                    <input type="radio" name="envio" value="0" ${envio == "0" ? "checked" : ""}>
                    Retiro en sucursal <span>(Gratis)</span>
                    </label>
                    <label>
                    <input type="radio" name="envio" value="4000" ${envio == "4000" ? "checked" : ""}>
                    Envío CABA - AMBA  <span>$4.000</span>
                    </label>
                    <label>
                    <input type="radio" name="envio" value="8000" ${envio == "8000" ? "checked" : ""}>
                    Envío interior del país  <span>$8.000</span>
                    </label>
                    <label>
                    <input type="radio" name="envio" value="16000" ${envio == "16000" ? "checked" : ""}>
                    Envío internacional  <span>$16.000</span>
                    </label>
                
            </div>    
            <h3 class="titulo-total">Total: $${totalConEnvio.toLocaleString('es-AR')}</h3>
            <button class="boton">Finalizar Compra</button>
        </div>
        `;

        carritoPago.onchange = (evento) => {
            document.querySelector('.titulo-total').textContent = `Total: $${total + Number(evento.target.value)}`;
        };

        cambiarCantidad(productos);
    };
}

/*---------------------------Cambiar Cantidad-----------------------------------*/

function cambiarCantidad(productos) {
    document.querySelectorAll(".input_cantidad").forEach((input, index) => {
            input.addEventListener("change", () => {
                productos[index].cantidad = Number(input.value) || 1;
                guardarCarrito(productos);
                actualizarContador();
                renderizarCarrito();
            });
        });
}


/*--------------------------Eliminar Producto--------------------------------*/

function eliminarProducto (idProducto) {
    let carrito = obtenerCarrito();
        carrito = carrito.filter(producto => producto.id !== idProducto);
        guardarCarrito(carrito);
        actualizarContador();
        renderizarCarrito();
    
}

 
window.addEventListener("storage",() => {
    actualizarContador();
    renderizarCarrito();
    }
);



actualizarContador();
renderizarCarrito();






