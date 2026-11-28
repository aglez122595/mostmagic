const btnSello = document.getElementById('btn-sello');
const btnAceptar = document.getElementById('btn-aceptar');

const pantallaSobre = document.getElementById('pantalla-sobre');
const pantallaCarta = document.getElementById('pantalla-carta');
const pantallaPromesa = document.getElementById('pantalla-promesa');

const destello = document.getElementById('destello-magico');

// Función para hacer la transición mágica
function transicionMagica(pantallaActual, pantallaSiguiente) {
  // 1. Activamos el destello de luz (blanco/verdoso)
  destello.classList.add('activo');

  // 2. Esperamos 300ms (lo que dura el destello) y cambiamos la pantalla
  setTimeout(() => {
    pantallaActual.classList.remove('activa');
    pantallaSiguiente.classList.add('activa');
  }, 300);

  // 3. Apagamos el destello
  setTimeout(() => {
    destello.classList.remove('activo');
  }, 800);
}

// Evento 1: Tocar el sello de cera (Sobre -> Carta)
btnSello.addEventListener('click', () => {
  transicionMagica(pantallaSobre, pantallaCarta);
});

// Evento 2: Tocar "Aceptar Misión" (Carta -> Promesa)
btnAceptar.addEventListener('click', () => {
  transicionMagica(pantallaCarta, pantallaPromesa);
});
