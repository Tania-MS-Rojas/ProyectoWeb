async function cargarProductos() {
    try {
        const respuesta = await fetch ("../json/catalogo.json");
            if(!respuesta.ok) throw new Error("Error al cargar los datos");

        const datos = await respuesta.json();

        const contenedor = document.getElementById("contenedor-productos");

        datos.slice(3,14).forEach((producto) => {

            const imagenPrincipal = Array.isArray(producto.imagen)
                ? producto.imagen[0]
                : producto.imagen;

            contenedor.innerHTML += `
            <div class="tarjeta">
                <img src="${imagenPrincipal}" alt="${producto.alt}" id="imagen${producto.id}" class="imagen_producto">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>

                ${producto.variantes ? `
                 <div class="selector-variantes">
                    ${producto.variantes.map((variante, indice) => `
                    <label class="radio-juguete">
                        <input type="radio" name="variante-${producto.id}" value="${variante}" ${indice === 0 ? "checked" : ""}
                        onchange="cambiarFoto(${producto.id}, '${producto.imagen[indice]}')">
                        <img src="${producto.imagen[indice] || imagenPrincipal}" alt="${variante}" class="miniatura">
                        <h5>${variante}</h5>
                    </label>
                `).join("")}
                </div>

                `: ""}
                <p class="span1">$${producto.precio}</p>
                <button onclick="agregarAlCarrito(${producto.id})" class="boton agregar-carrito">Comprar</button>
            </div>
            `;
            
        });

    } catch (error){
        console.error("Error al obtener listado de productos", error);
    }
}

cargarProductos();

