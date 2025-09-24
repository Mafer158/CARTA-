// Esperamos a que todo el contenido de la página se cargue
document.addEventListener('DOMContentLoaded', () => {

    // Obtenemos los elementos que necesitamos del HTML
    const modal = document.getElementById('modal');
    const modalImagen = document.getElementById('modal-imagen');
    const modalTexto = document.getElementById('modal-texto');
    const cerrarModal = document.querySelector('.cerrar-modal');
    const textosResaltados = document.querySelectorAll('.highlight');

    // Para cada texto resaltado, añadimos un evento de "clic"
    textosResaltados.forEach(texto => {
        texto.addEventListener('click', () => {
            // Obtenemos la información de la imagen y el texto desde los atributos "data-"
            const imagenSrc = texto.getAttribute('data-image');
            const textoRecuerdo = texto.getAttribute('data-text');

            // Ponemos esa información en el modal
            modalImagen.src = imagenSrc;
            modalTexto.textContent = textoRecuerdo;

            // Mostramos el modal
            modal.style.display = 'block';
        });
    });

    // Función para cerrar el modal
    const closeModal = () => {
        modal.style.display = 'none';
    };

    // Evento para cerrar el modal al hacer clic en la 'X'
    cerrarModal.addEventListener('click', closeModal);

    // Evento para cerrar el modal si se hace clic fuera de la ventana de contenido
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Evento para cerrar el modal con la tecla "Escape"
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
});