const radioPlayer = document.getElementById('radio-player');
const playButton = document.getElementById('play-button');
const progressBar = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');
const logo = document.querySelector('.logo');
let isPlaying = false;
let carouselIndex = 0;
const carouselImages = document.querySelectorAll('.carousel-img');

// Formatear los segundos a mm:ss
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// Actualizar tiempos de reproducción
radioPlayer.addEventListener('timeupdate', () => {
    const currentTime = radioPlayer.currentTime;
    const duration = radioPlayer.duration;
    progressBar.value = (currentTime / duration) * 100;

    currentTimeEl.textContent = formatTime(currentTime);
    if (duration) {
        durationTimeEl.textContent = formatTime(duration);
    }
});

// Reproducir y pausar, además hacer girar el logo
playButton.addEventListener('click', () => {
    if (isPlaying) {
        radioPlayer.pause();
        playButton.textContent = 'play_arrow';
        logo.classList.remove('rotate');
    } else {
        radioPlayer.play();
        playButton.textContent = 'pause';
        logo.classList.add('rotate');
    }
    isPlaying = !isPlaying;
});
// Barra de progreso
progressBar.addEventListener('input', () => {
    const duration = radioPlayer.duration;
    radioPlayer.currentTime = (progressBar.value / 100) * duration;
});

// Carrusel de imágenes con 5 segundos de delay
setInterval(() => {
    carouselImages[carouselIndex].classList.remove('active');
    carouselIndex = (carouselIndex + 1) % carouselImages.length;
    carouselImages[carouselIndex].classList.add('active');
}, 5000);
