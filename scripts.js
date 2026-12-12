const possibleAudios = ['Awesome! - Daniel Caverly',
                        'Beach for Tiger - Closing That Door',
                       'Beach for Tiger - Slip on By',
                       'Catpack - Midnight',
                       'Dirt - Mid Air Thief',
                       'Fall End Sea - snuffles',
                       'Fluffy - Himiko Kikuchi',
                       'Moses Yoofee Trio, Moses Yoofee, Noah Fürbringer',
                       'Window Shop - KNOWER',
                       'key vs. locket - safeword',
                       'this thought - snuffles']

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
  document.body.style.animationName = "pulse"

  const selected_music = possibleAudios[Math.floor(Math.random() * possibleAudios.length)]
  const audio = document.getElementById("music");
  audio.src = `./audio/${selected_music}.mp3`
  audio.loop = true;
  audio.play();

  songTitle.textContent = `${selected_music} (random!)`
});

