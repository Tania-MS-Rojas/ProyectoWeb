let pasaje = 0;

function mover(direccion) {
    const pasarela = document.getElementById('resenas');
    const totalResenas = document.querySelectorAll('.tarjeta').length;
    const final = Math.round(pasarela.scrollWidth / pasarela.offsetWidth);
    /*const final = (totalResenas -3) /2;*/

    pasaje = pasaje + direccion;

    if (pasaje > final) {
        pasaje = 0;
    } else if (pasaje < 0) {
        pasaje = final;
    };

    pasarela.scrollLeft = pasaje * (pasarela.offsetWidth);
    /* pasarela.scrollLeft = pasaje * 1120;*/
};

