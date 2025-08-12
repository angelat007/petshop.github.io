function enterWithAnimation() {
    const button = document.querySelector('button');
    const container = document.querySelector('.container');
    const overlay = document.getElementById('loadingOverlay');

    // Desactivar el botón para evitar múltiples clics
    button.disabled = true;
    button.classList.add('loading');
    container.classList.add('loading');

    // Primera fase: animación del botón (1 segundo)
    setTimeout(() => {
        // Segunda fase: mostrar overlay de carga
        overlay.classList.add('active');

        // Tercera fase: redirigir después de la animación completa
        setTimeout(() => {
            container.classList.add('fade-out');

            setTimeout(() => {
                window.location.href = 'categoria.html';
            }, 500);
        }, 1500);
    }, 1000);
}

// Animación de entrada cuando carga la página
document.addEventListener('DOMContentLoaded', function () {
    // Pequeño delay para que se vea la animación
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Efecto hover mejorado para la imagen
const logo = document.querySelector('img');
logo.addEventListener('mouseenter', function () {
    this.style.filter = 'brightness(1.1) drop-shadow(0 5px 15px rgba(235, 142, 0, 0.3))';
});

logo.addEventListener('mouseleave', function () {
    this.style.filter = 'none';
});