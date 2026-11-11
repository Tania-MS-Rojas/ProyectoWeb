/*---------Carga de Productos---------------------*/

let catalogo = [];

async function cargarProductos() {
    try {
        const respuesta = await fetch ("../json/catalogo.json");
            if(!respuesta.ok) throw new Error("Error al cargar los datos");

        catalogo = await respuesta.json();

        randerizar(catalogo.slice(3,14));

        const guardada = sessionStorage.getItem("categoria") || "todas";
        randerizar(filtrarCategoria(guardada));



       /* const contenedor = document.getElementById("contenedor-productos");

        catalogo.slice(3,14).forEach((producto) => {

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
            
        });*/

    } catch (error){
        console.error("Error al obtener listado de productos", error);
    }
}




/*----------------------Randerizado dinámico----------------------*/

function randerizar(catalogoVisible) {
    const contenedor = document.getElementById("contenedor-productos");

        contenedor.innerHTML = "";

        catalogoVisible.forEach((producto) => {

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
}


/*----------------Filtros----------------*/

const filtro = document.getElementById("filtro-categoria");

function filtrarCategoria(categoria) {
    if (categoria === "todas"){
        return catalogo.slice(3,14);
    }
    return catalogo.filter(producto => producto.categoria === categoria);
}


const guardada = sessionStorage.getItem("categoria") || "todas";
filtro.value = guardada;


filtro.addEventListener("change", () => {
    sessionStorage.setItem("categoria", filtro.value);
    randerizar(filtrarCategoria(filtro.value));
});


/*---------------------Buscador---------------------*/

const buscador = document.getElementById("buscador");


buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const buscados = catalogo.slice(3,14).filter(producto => {
        return producto.nombre.toLowerCase().includes(texto);
    });

    randerizar(buscados);

    if (buscados.length == 0) {
        const contenedor = document.getElementById("contenedor-productos");
        contenedor.innerHTML += `
            <div>
            <p class="mensaje-buscados">No se encontraron productos.</p>
            </div>
    `}
});


cargarProductos();
