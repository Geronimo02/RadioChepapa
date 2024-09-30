// Inicializa el reproductor y elementos
const playButton = document.getElementById('play-button');
const radioPlayer = document.getElementById('radio-player');
const logo = document.getElementById('radio-logo');
const progress = document.getElementById('progress');
const currentTimeLabel = document.getElementById('current-time');
const durationLabel = document.getElementById('duration-time');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');

let isPlaying = false;

// Asegurarse de que el contexto de Audio esté listo
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function handleAudioPlay() {
    // Reanudar el contexto de audio en caso de que esté suspendido (necesario en iOS)
    if (audioContext.state === 'suspended') {
        audioContext.resume().then(() => {
            togglePlay();  // Intentar reproducir después de reanudar el contexto
        }).catch((error) => {
            console.error('Error reanudando el contexto de audio:', error);
        });
    } else {
        togglePlay();  // Si el contexto no está suspendido, intentar reproducir directamente
    }
}

// Alternar entre reproducción y pausa
function togglePlay() {
    if (isPlaying) {
        radioPlayer.pause();
        playButton.textContent = 'play_arrow';
        logo.classList.remove('rotate');
    } else {
        radioPlayer.play().catch((error) => {
            console.error('Error al intentar reproducir audio:', error);
            alert('No se pudo reproducir el audio. Intenta tocar el botón nuevamente.');
        });
        playButton.textContent = 'pause';
        logo.classList.add('rotate');
    }
    isPlaying = !isPlaying;
}

// Muestra la duración del audio al cargar
radioPlayer.addEventListener('loadedmetadata', () => {
    durationLabel.textContent = formatTime(radioPlayer.duration);
});

// Actualiza el tiempo actual mientras se reproduce
radioPlayer.addEventListener('timeupdate', () => {
    currentTimeLabel.textContent = formatTime(radioPlayer.currentTime);
    progress.value = (radioPlayer.currentTime / radioPlayer.duration) * 100;
});

// Control del progreso del audio
progress.addEventListener('input', () => {
    radioPlayer.currentTime = (progress.value / 100) * radioPlayer.duration;
});

// Controlar reproducción y pausa con click y touchstart para móviles
playButton.addEventListener('click', handleAudioPlay);
playButton.addEventListener('touchstart', handleAudioPlay);  // Para asegurar que se detecten toques en dispositivos táctiles

// Formatea el tiempo para mostrarlo adecuadamente
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes < 10 ? '0' : ''}${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// Funciones para botones de siguiente y anterior (si se necesita lista de reproducción en el futuro)
prevButton.addEventListener('click', () => {
    console.log('Anterior');
});

nextButton.addEventListener('click', () => {
    console.log('Siguiente');
});

// Carrusel de imágenes
let currentIndex = 0;
const images = document.querySelectorAll('.carousel-img');

function showImage(index) {
    images.forEach((img, i) => {
        img.classList.remove('active');
        if (i === index) {
            img.classList.add('active');
        }
    });
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
}

// Inicializa el carrusel
showImage(currentIndex);

// Cambiar automáticamente las imágenes cada 5 segundos
setInterval(nextImage, 5000);

// Agrega los botones de navegación del carrusel
prevButton.addEventListener('click', prevImage);
nextButton.addEventListener('click', nextImage);
