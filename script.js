const songs = [

{
  title:"Dream Song",
  artist:"Alex",

  src:
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",

  cover:
  "https://picsum.photos/id/237/300"
},

{
  title:"Night Drive",
  artist:"Nova",

  src:
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",

  cover:
  "https://picsum.photos/id/238/300"
},

{
  title:"Cyber Sky",
  artist:"Neon",

  src:
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",

  cover:
  "https://picsum.photos/id/239/300"
}

];

const audio =
document.getElementById("audio");

const title =
document.getElementById("title");

const artist =
document.getElementById("artist");

const cover =
document.getElementById("cover");

const progress =
document.getElementById("progress");

const current =
document.getElementById("current");

const duration =
document.getElementById("duration");

const playBtn =
document.getElementById("play");

const volume =
document.getElementById("volume");

const playlist =
document.getElementById("playlist");

let songIndex = 0;

/* LOAD SONG */

function loadSong(index){

  let song = songs[index];

  title.innerText = song.title;

  artist.innerText = song.artist;

  audio.src = song.src;

  cover.src = song.cover;

}

loadSong(songIndex);

/* PLAY */

function playSong(){

  if(audio.paused){

    audio.play();

    playBtn.innerText = "⏸";

    cover.classList.add("playing");

  }

  else{

    audio.pause();

    playBtn.innerText = "▶";

    cover.classList.remove("playing");

  }

}

/* NEXT */

function nextSong(){

  songIndex++;

  if(songIndex >= songs.length){

    songIndex = 0;

  }

  loadSong(songIndex);

  audio.play();

  playBtn.innerText = "⏸";

}

/* PREVIOUS */

function prevSong(){

  songIndex--;

  if(songIndex < 0){

    songIndex = songs.length - 1;

  }

  loadSong(songIndex);

  audio.play();

  playBtn.innerText = "⏸";

}

/* UPDATE PROGRESS */

audio.addEventListener(
"timeupdate",
()=>{

  progress.value =
  (audio.currentTime /
  audio.duration) * 100;

  current.innerText =
  formatTime(audio.currentTime);

  duration.innerText =
  formatTime(audio.duration);

});

/* SEEK */

progress.addEventListener(
"input",
()=>{

  audio.currentTime =
  (progress.value / 100)
  * audio.duration;

});

/* TIME FORMAT */

function formatTime(time){

  let mins =
  Math.floor(time / 60);

  let secs =
  Math.floor(time % 60);

  if(secs < 10){
    secs = "0" + secs;
  }

  return mins + ":" + secs;

}

/* VOLUME */

volume.addEventListener(
"input",
()=>{

  audio.volume =
  volume.value;

});

/* AUTOPLAY NEXT */

audio.addEventListener(
"ended",
nextSong
);

/* PLAYLIST */

songs.forEach((song,index)=>{

  let li =
  document.createElement("li");

  li.innerText =
  song.title + " - " +
  song.artist;

  li.onclick = ()=>{

    songIndex = index;

    loadSong(songIndex);

    audio.play();

    playBtn.innerText = "⏸";

  };

  playlist.appendChild(li);

});