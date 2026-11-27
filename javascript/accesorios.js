/*---------Carga de Productos---------------------*/

let catalogo = [];

async function cargarProductos() {
    try {
        const respuesta = await fetch ("../json/catalogo.json");
            if(!respuesta.ok) throw new Error("Error al cargar los datos");

        catalogo = await respuesta.json();

        renderizar(catalogo.slice(3,19));

        const guardada = sessionStorage.getItem("categoria") || "todas";
        renderizar(filtrarCategoria(guardada));


    } catch (error){
        console.error("Error al obtener listado de productos", error);
    }
}




/*----------------------Renderizado dinámico----------------------*/

function renderizar(catalogoVisible) {
    const contenedor = document.getElementById("contenedor-productos");

        if(!contenedor) return;
        
        contenedor.innerHTML = "";

        catalogoVisible.forEach((producto) => {

            contenedor.innerHTML += `
            <div class="tarjeta">
                <img src="${producto.imagen}" alt="${producto.alt}" id="imagen${producto.id}" class="imagen_producto">
                <h3>${producto.nombre}</h3>
                <a id="verDescripcion-${producto.id}" class="ver-descripcion">Ver descripción</a>
                <p class="span1">$${producto.precio.toLocaleString('es-AR')}</p>
                <button onclick="agregarAlCarrito('${producto.id}')" class="boton agregar-carrito">Comprar</button>
            </div>
            `;
           
        });

        catalogoVisible.forEach((producto) => {
            const verDescripcion = document.getElementById(`verDescripcion-${producto.id}`);

            if(verDescripcion) {
                verDescripcion.addEventListener ("click", () => {
                    abrirModal(producto);
                });
            }
        });  
        
}



/*----------------Filtros----------------*/

const filtro = document.getElementById("filtro-categoria");

function filtrarCategoria(categoria) {
    if (categoria === "todas"){
        return catalogo.slice(3,19);
    }
    return catalogo.filter(producto => producto.categoria === categoria);
}

if (filtro) {
    const guardada = sessionStorage.getItem("categoria") || "todas";
    filtro.value = guardada;


    filtro.addEventListener("change", () => {
        sessionStorage.setItem("categoria", filtro.value);
        renderizar(filtrarCategoria(filtro.value));
    });
}

/*---------------------Buscador---------------------*/

const buscador = document.getElementById("buscador");


buscador?.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const buscados = catalogo.slice(3,19).filter(producto => {
        return producto.nombre.toLowerCase().includes(texto);
    });

    renderizar(buscados);

    if (buscados.length == 0) {
        const contenedor = document.getElementById("contenedor-productos");
        contenedor.innerHTML += `
            <div>
            <p class="mensaje-buscados">No se encontraron productos.</p>
            </div>
    `}
});


/*-------------------Modal--------------------------*/

function abrirModal(producto) {
    document.getElementById('modalImagen').src = producto.imagen;
    document.getElementById('modalImagen').alt = producto.alt;
    document.getElementById('modalNombre').textContent = producto.nombre;
    document.getElementById('modalDescripcion').innerHTML = producto.descripcion; //Inner y no text para que me tome el <em>//
    document.getElementById('modalPrecio').textContent = `$${producto.precio}`;
    document.getElementById('modal').classList.add('visible');
}



function cerrarModal() {
    document.getElementById('modal').classList.remove('visible');
}

const botonCerrarModal = document.getElementById("cerrarModal");
    if (botonCerrarModal) {
        botonCerrarModal.addEventListener("click", cerrarModal);
    }





cargarProductos();
