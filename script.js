const radioPlayer = document.getElementById('radio-player');
const playButton = document.getElementById('play-button');
const progressBar = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');
const logo = document.querySelector('.logo');
let isPlaying = false;
let carouselIndex = 0;
const carouselImages = document.querySelectorAll('.carousel-img');
const totalImages = images.length;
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

// Cambiar la imagen cada 3 segundos
setInterval(() => {
    currentIndex = (currentIndex + 1) % totalImages; // Incrementar el índice
    showImage(currentIndex);
}, 3000); // Cambia la imagen cada 3 segundos

// Mostrar la primera imagen al cargar
showImage(currentIndex);

// Función para mostrar la imagen activa
function showImage(index) {
    images.forEach((img, i) => {
        img.classList.remove('active');
        if (i === index) {
            img.classList.add('active');
        }
    });
}