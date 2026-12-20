// Menú móvil: el único JavaScript de la web.
// Marca <html class="js"> para que el CSS solo oculte el menú si el script funciona
// (sin JavaScript, el menú se queda visible y la web sigue siendo navegable).
document.documentElement.classList.add('js');

const boton = document.querySelector('.cabecera__menu');
const menu = document.getElementById('menu-principal');

function cerrarMenu() {
  boton.setAttribute('aria-expanded', 'false');
  boton.setAttribute('aria-label', 'Abrir menú');
  menu.classList.remove('nav-principal--abierta');
}

boton.addEventListener('click', () => {
  const abierto = boton.getAttribute('aria-expanded') === 'true';
  if (abierto) {
    cerrarMenu();
  } else {
    boton.setAttribute('aria-expanded', 'true');
    boton.setAttribute('aria-label', 'Cerrar menú');
    menu.classList.add('nav-principal--abierta');
  }
});

// Escape cierra el menú y devuelve el foco al botón
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
    cerrarMenu();
    boton.focus();
  }
});

// Al pulsar un enlace del menú (por ejemplo, un ancla de la misma página) se cierra
menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) cerrarMenu();
});
