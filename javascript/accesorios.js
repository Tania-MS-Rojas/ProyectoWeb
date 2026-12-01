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
                <img src="${producto.imagen[0]}" alt="${producto.alt}" id="imagen${producto.id}" class="imagen_producto">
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
        /*Prueba modal2------------*/
        catalogoVisible.forEach((producto) => {
            const verCarrusel = document.getElementById(`imagen${producto.id}`);
            
            if(verCarrusel) {
                verCarrusel.addEventListener ("click", () => {
                    abrirModal2(producto);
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
    document.getElementById('modalImagen').src = producto.imagen[0];
    document.getElementById('modalImagen').alt = producto.alt;
    document.getElementById('modalNombre').textContent = producto.nombre;
    document.getElementById('modalDescripcion').innerHTML = producto.descripcion; //Inner y no text para que me tome el <em>//
    document.getElementById('modalPrecio').textContent = `$${producto.precio.toLocaleString('es-AR')}`;
    document.getElementById('modal').classList.add('visible');
}



function cerrarModal() {
    document.getElementById('modal').classList.remove('visible');
}

const botonCerrarModal = document.getElementById("cerrarModal");
    if (botonCerrarModal) {
        botonCerrarModal.addEventListener("click", cerrarModal);
    }


/*-------------------Modal 2 con carrusel--------------------------*/

const pista = document.querySelector('.pista');
const carrusel = document.querySelector('.carrusel');
const atras = document.querySelector('.atras');
const adelante = document.querySelector('.adelante');

let indice = 0;
let total = 0;

function mostrar() {
    if(!carrusel || !pista) return;

    const anchoSlide = carrusel.clientWidth;
    pista.style.transform = `translateX(-${indice * anchoSlide}px)`;
}

function abrirModal2(producto) {
    pista.innerHTML = "";
    producto.imagen.forEach((imagenes) => {
        pista.innerHTML += `<img src="${imagenes}" alt="${producto.alt}">`
    });

    total = producto.imagen.length;
    indice = 0;

    document.getElementById('modal2').classList.add('visible');

    mostrar();

}

if (adelante && atras && carrusel && pista) {

    adelante.addEventListener("click", () => {
        if (total > 0) {
        indice = (indice + 1) % total;
        mostrar();
        }
    });

    atras.addEventListener("click", () => {
        if (total > 0) {
        indice = (indice - 1 + total) % total;
        mostrar();
        }
    });
}

function cerrarModal2() {
    document.getElementById('modal2').classList.remove('visible');
}

const botonCerrarModal2 = document.getElementById("cerrarModal2");
    if (botonCerrarModal2) {
        botonCerrarModal2.addEventListener("click", cerrarModal2);
    }

window.addEventListener('resize', mostrar);    



cargarProductos();

