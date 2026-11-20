/*---------Carga de Productos---------------------*/

let catalogo = [];

async function cargarProductos() {
    try {
        const respuesta = await fetch ("../json/catalogo.json");
            if(!respuesta.ok) throw new Error("Error al cargar los datos");

        catalogo = await respuesta.json();

    } catch (error){
        console.error("Error al obtener listado de productos", error);
    }
}

cargarProductos();