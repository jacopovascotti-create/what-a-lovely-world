(() => {
  const audio = document.getElementById("song-audio");
  const playButton = document.getElementById("play-button");
  const seekBar = document.getElementById("seek-bar");
  const status = document.getElementById("player-status");
  const timeDisplay = document.getElementById("time-display");
  const hint = document.getElementById("audio-hint");

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const updateTime = () => {
    const duration = audio.duration || 0;
    const current = audio.currentTime || 0;
    timeDisplay.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
    if (duration > 0 && !seekBar.matches(":active")) {
      seekBar.value = String((current / duration) * 100);
    }
  };

  playButton.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        status.textContent = "AUDIO FILE NOT FOUND";
        hint.textContent = "Bitte lege deine MP3-Datei unter assets/what-a-lovely-world.mp3 ab und lade die Seite erneut hoch.";
      }
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => {
    playButton.classList.add("is-playing");
    playButton.setAttribute("aria-label", "Musik pausieren");
    playButton.setAttribute("aria-pressed", "true");
    status.textContent = "NOW PLAYING";
    hint.textContent = "Nimm dir diesen Moment nur für dich.";
  });
  audio.addEventListener("pause", () => {
    playButton.classList.remove("is-playing");
    playButton.setAttribute("aria-label", "Musik abspielen");
    playButton.setAttribute("aria-pressed", "false");
    if (!audio.ended) status.textContent = "PAUSED";
  });
  audio.addEventListener("ended", () => {
    status.textContent = "THANK YOU FOR LISTENING";
    seekBar.value = "0";
  });
  audio.addEventListener("loadedmetadata", () => {
    seekBar.disabled = false;
    updateTime();
    status.textContent = "READY WHEN YOU ARE";
  });
  audio.addEventListener("timeupdate", updateTime);
  audio.addEventListener("durationchange", updateTime);
  seekBar.addEventListener("input", () => {
    if (Number.isFinite(audio.duration)) {
      audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
    }
  });
  audio.addEventListener("error", () => {
    status.textContent = "ADD YOUR MUSIC FILE";
    hint.textContent = "Lege deine MP3-Datei unter assets/what-a-lovely-world.mp3 ab.";
  });
})();
