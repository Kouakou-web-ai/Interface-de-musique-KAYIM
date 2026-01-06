const musicContainer = document.querySelector('.player-container');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const playIcon = document.getElementById('play-icon');
const cover = document.getElementById('cover');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const progressContainer = document.getElementById('progress-container');
const progress = document.getElementById('progress');
const progressHandle = document.querySelector('.progress-handle');
const currTime = document.getElementById('current-time');
const durTime = document.getElementById('duration');
const audio = document.getElementById('audio');
const playlistEl = document.getElementById('playlist');

// Liste des chansons mise à jour
const songs = [
    {
        title: 'DOUHAOU',
        artist: 'KAYIM',
        file: 'musique/KAYIM - DOUHAOU.wav',
        cover: 'images/cover.jpg'
    },
    {
        title: 'STORY',
        artist: 'KAYIM',
        file: 'musique/KAYIM_STORY.wav',
        cover: 'images/cover.jpg'
    },
    {
        title: 'MOLO avec mes POTOS2',
        artist: 'KAYIM',
        file: 'musique/Kayim__truix__MOLO_avec_mes_POTOS2.mp3',
        cover: 'images/cover.jpg'
    },
    {
        title: 'REVE',
        artist: 'KAYIM',
        file: 'musique/kayim.mp3',
        cover: 'images/cover.jpg'
    }
];

let songIndex = 0;

// Charger la playlist au démarrage
renderPlaylist();

// Charger la chanson initiale
loadSong(songs[songIndex]);

function renderPlaylist() {
    playlistEl.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.classList.add('playlist-item');
        if (index === songIndex) {
            li.classList.add('active');
        }

        li.innerHTML = `
            <div class="playlist-info">
                <span class="playlist-title">${song.title}</span>
                <span class="playlist-artist">${song.artist}</span>
            </div>
            <i class="fas fa-music playing-indicator"></i>
        `;

        li.addEventListener('click', () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            playSong();
        });

        playlistEl.appendChild(li);
    });
}

function updatePlaylistActiveState() {
    const items = document.querySelectorAll('.playlist-item');
    items.forEach((item, index) => {
        if (index === songIndex) {
            item.classList.add('active');
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            item.classList.remove('active');
        }
    });
}

function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.file;
    cover.src = song.cover;
    updatePlaylistActiveState();
}

function playSong() {
    musicContainer.classList.add('play');
    playBtn.querySelector('.play-icon-wrapper').style.paddingLeft = '0';
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');
    cover.classList.add('playing');

    // Essayer de jouer l'audio. Si le fichier n'existe pas, une erreur sera loguée dans la console
    // mais l'interface réagira quand même.
    const playPromise = audio.play();

    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log("Erreur de lecture (probablement fichier manquant) :", error);
            // On peut ajouter une petite alerte visuelle si on veut, 
            // ou juste laisser 'couler' pour l'instant.
        });
    }
}

function pauseSong() {
    musicContainer.classList.remove('play');
    playBtn.querySelector('.play-icon-wrapper').style.paddingLeft = '5px';
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');
    cover.classList.remove('playing');

    audio.pause();
}

function togglePlay() {
    const isPlaying = musicContainer.classList.contains('play');
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    playSong();
}

function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    loadSong(songs[songIndex]);
    playSong();
}

function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;

    if (isNaN(duration)) return;

    progress.style.width = `${progressPercent}%`;
    progressHandle.style.left = `${progressPercent}%`;

    // Format Time
    const currentMinutes = Math.floor(currentTime / 60);
    const currentSeconds = Math.floor(currentTime % 60);
    currTime.innerText = `${currentMinutes}:${currentSeconds < 10 ? '0' + currentSeconds : currentSeconds}`;

    const durationMinutes = Math.floor(duration / 60);
    const durationSeconds = Math.floor(duration % 60);
    durTime.innerText = `${durationMinutes}:${durationSeconds < 10 ? '0' + durationSeconds : durationSeconds}`;
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    if (isNaN(duration)) return;

    audio.currentTime = (clickX / width) * duration;
}

// Event Listeners
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextSong);
progressContainer.addEventListener('click', setProgress);
