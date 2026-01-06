const imagenPrincipal = document.querySelector('#imagen-principal');
const thumbnails = document.querySelectorAll('.thumbnail');
const contenedorImagenPrincipal = document.querySelector('#imagen-principal-container');

thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener('click', () => {
    const nuevaSrc = thumbnail.src;
    const nuevoAlt = thumbnail.alt;

    imagenPrincipal.src = nuevaSrc;
    imagenPrincipal.alt = nuevoAlt;

    const pieAnterior = document.querySelector('#pie-de-foto');
    if (pieAnterior) {
      pieAnterior.remove();
    }

    const pieDeFoto = document.createElement('p');
    pieDeFoto.id = 'pie-de-foto';
    pieDeFoto.textContent = nuevoAlt;

    contenedorImagenPrincipal.appendChild(pieDeFoto);
  });
});