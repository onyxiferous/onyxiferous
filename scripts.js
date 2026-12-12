const possibleAudios = ['Awesome! - Daniel Caverly.mp3',
                        'Beach for Tiger - Closing That Door.mp3',
                       'Beach for Tiger - Slip on By.mp3',
                       'Catpack - Midnight.mp3',
                       'Dirt - Mid Air Thief.mp3',
                       'Fall End Sea - snuffles.mp3',
                       'Fluffy - Himiko Kikuchi.mp3',
                       'Moses Yoofee Trio, Moses Yoofee, Noah Fürbringer.mp3',
                       'Window Shop - KNOWER.mp3',
                       'key vs. locket - safeword.mp3',
                       'this thought - snuffles.mp3']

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
  audio.src = `./audio/${selected_music} (random!)`
  audio.loop = true;
  audio.play();
});

