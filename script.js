const radioPlayer = document.getElementById('radio-player');
const playButton = document.getElementById('play-button');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const progressBar = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');
let isPlaying = false;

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

// Reproducir y pausar
playButton.addEventListener('click', () => {
    if (isPlaying) {
        radioPlayer.pause();
        playButton.textContent = 'play_arrow';
    } else {
        radioPlayer.play();
        playButton.textContent = 'pause';
    }
    isPlaying = !isPlaying;
});

// Barra de progreso
progressBar.addEventListener('input', () => {
    const duration = radioPlayer.duration;
    radioPlayer.currentTime = (progressBar.value / 100) * duration;
});

// No necesitamos funciones de anterior/siguiente ya que es solo una estación
prevButton.style.display = 'none';
nextButton.style.display = 'none';
