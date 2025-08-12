function navigateTo(url) {
  console.log('Intentando navegar a:', url);

  // Verificar si el archivo existe (solo funciona en algunos navegadores)
  fetch(url, { method: 'HEAD' })
    .then(response => {
      if (response.ok) {
        window.location.href = url;
      } else {
        console.error('Archivo no encontrado:', url);
        alert('La página ' + url + ' no existe aún. Será creada próximamente.');
      }
    })
    .catch(error => {
      console.error('Error al verificar la página:', error);
      // Intenta navegar de todas formas
      window.location.href = url;
    });
}

//animacion banner
const bannerImages = document.querySelectorAll(".banner img");
let currentIndex = 0;

function showNextImage() {
  bannerImages.forEach(img => img.classList.remove("active"));
  currentIndex = (currentIndex + 1) % bannerImages.length;
  bannerImages[currentIndex].classList.add("active");
}

bannerImages[currentIndex].classList.add("active");
setInterval(showNextImage, 7000);