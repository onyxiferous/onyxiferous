const possibleAudios = ['Daniel Caverly - Awesome!',
                        'Beach for Tiger - Closing That Door',
                       'Beach for Tiger - Slip on By',
                       'Catpack - Midnight',
                       'Mid Air Thief - Dirt',
                       'Fall End Sea - snuffles',
                       'Himiko Kikuchi - Fluffy',
                       'Moses Yoofee Trio - BOND',
                       'Knower - Window Shop',
                       'key vs. locket - safeword',
                       'this thought - snuffles, Frizk']

/* fix */
const songTitle = document.getElementById('song-title')

document.addEventListener('visibilitychange', function () {
  const mediaElements = document.querySelectorAll('video, audio');

  if (document.hidden) {
    mediaElements.forEach(element => element.muted = true);
  } else {
    mediaElements.forEach(element => element.muted = false);
  }
});

const targetDiv = document.getElementById('musicbound');

targetDiv.addEventListener('click', function () {
  targetDiv.remove();
  const selected_music = possibleAudios[Math.floor(Math.random() * possibleAudios.length)]
  const audio = document.getElementById("music");
  audio.src = `./music/${selected_music}.mp3`
  audio.loop = true;
  audio.play();

  songTitle.textContent = `${selected_music} (random!)`
});

