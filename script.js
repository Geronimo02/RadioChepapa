
/* =========================================
   RADIO CHE PAPÁ - REPRODUCTOR
========================================= */

// Elementos del reproductor
const playButton = document.getElementById('play-button');
const radioPlayer = document.getElementById('radio-player');
const logo = document.getElementById('radio-logo');

const progress = document.getElementById('progress');
const currentTimeLabel = document.getElementById('current-time');
const durationLabel = document.getElementById('duration-time');

const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');


// =========================================
// ESTADO DEL REPRODUCTOR
// =========================================

let isPlaying = false;


// Actualizar interfaz del reproductor
function updatePlayerUI(playing) {

    isPlaying = playing;

    playButton.textContent = playing
        ? 'pause'
        : 'play_arrow';

    if (logo) {
        logo.classList.toggle('rotate', playing);
    }
}


// =========================================
// EVENTOS DEL AUDIO
// =========================================

// Cuando carga la metadata
radioPlayer.addEventListener('loadedmetadata', () => {

    durationLabel.textContent = formatTime(radioPlayer.duration);

    console.log('Metadata del audio cargada');
});


// Cuando cambia el tiempo
radioPlayer.addEventListener('timeupdate', () => {

    currentTimeLabel.textContent = formatTime(
        radioPlayer.currentTime
    );

    if (
        Number.isFinite(radioPlayer.duration) &&
        radioPlayer.duration > 0
    ) {

        progress.value =
            (radioPlayer.currentTime / radioPlayer.duration) * 100;
    }
});


// Cuando comienza a reproducir
radioPlayer.addEventListener('playing', () => {

    updatePlayerUI(true);

    console.log('Radio reproduciendo correctamente');
});


// Cuando se pausa
radioPlayer.addEventListener('pause', () => {

    updatePlayerUI(false);

    console.log('Radio pausada');
});


// Cuando espera señal
radioPlayer.addEventListener('waiting', () => {

    console.log('Esperando señal de audio...');
});


// Cuando hay un error
radioPlayer.addEventListener('error', () => {

    updatePlayerUI(false);

    const error = radioPlayer.error;

    console.error('Error del reproductor:', error);

    if (error) {
        console.error('Código de error:', error.code);
        console.error('Mensaje:', error.message);
    }
});


// Cuando termina el audio
radioPlayer.addEventListener('ended', () => {

    updatePlayerUI(false);
});


// =========================================
// BOTÓN PLAY / PAUSE
// =========================================

playButton.addEventListener('click', async () => {

    if (!radioPlayer.paused) {

        radioPlayer.pause();

        return;
    }

    try {

        console.log('Intentando conectar con la radio...');

        await radioPlayer.play();

    } catch (error) {

        updatePlayerUI(false);

        console.error(
            'Error al intentar reproducir audio:',
            error
        );

        alert(
            'No se pudo conectar con la radio. ' +
            'Verificá tu conexión e intentá nuevamente.'
        );
    }
});


// =========================================
// BARRA DE PROGRESO
// =========================================

progress.addEventListener('input', () => {

    if (
        Number.isFinite(radioPlayer.duration) &&
        radioPlayer.duration > 0
    ) {

        radioPlayer.currentTime =
            (progress.value / 100) * radioPlayer.duration;
    }
});


// =========================================
// FORMATO DE TIEMPO
// =========================================

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return '00:00';
    }

    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return (
        String(minutes).padStart(2, '0') +
        ':' +
        String(secs).padStart(2, '0')
    );
}


// =========================================
// CARRUSEL DE IMÁGENES
// =========================================

let currentIndex = 0;

const images = document.querySelectorAll('.carousel-img');


function showImage(index) {

    if (!images.length) return;

    images.forEach((img, i) => {

        img.classList.toggle('active', i === index);

    });
}


// Siguiente imagen
function nextImage() {

    if (!images.length) return;

    currentIndex = (currentIndex + 1) % images.length;

    showImage(currentIndex);
}


// Imagen anterior
function prevImage() {

    if (!images.length) return;

    currentIndex =
        (currentIndex - 1 + images.length) % images.length;

    showImage(currentIndex);
}


// =========================================
// INICIALIZAR CARRUSEL
// =========================================

showImage(currentIndex);


// Cambiar imágenes automáticamente
if (images.length > 1) {

    setInterval(nextImage, 5000);

}


// =========================================
// BOTONES ANTERIOR / SIGUIENTE
// =========================================

prevButton.addEventListener('click', prevImage);

nextButton.addEventListener('click', nextImage);


// =========================================
// FIN DEL SCRIPT
// =========================================

console.log('Radio Che Papá: reproductor inicializado');
