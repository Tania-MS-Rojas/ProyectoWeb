//archivo agregado

let pasaje = 0;

function mover(direccion) {
    const pasarela = document.getElementById('resenas');
    const totalResenas = document.querySelectorAll('.tarjeta').length;
    const final = (totalResenas -3) /2;

    pasaje = pasaje + direccion;

    if (pasaje > final) {
        pasaje = 0;
    } else if (pasaje < 0) {
        pasaje = final;
    };

    pasarela.scrollLeft = pasaje * 1120;
};

