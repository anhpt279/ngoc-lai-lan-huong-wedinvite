let audio: HTMLAudioElement | null = null;
let isPlaying = false;
const listeners = new Set<() => void>();

function publishPlaybackState() {
  const nextState = audio !== null && !audio.paused && !audio.ended;
  if (nextState === isPlaying) return;
  isPlaying = nextState;
  listeners.forEach((listener) => listener());
}

function getAudio() {
  if (typeof Audio === "undefined") return null;
  if (!audio) {
    audio = new Audio("/audio.mp3");
    audio.addEventListener("play", publishPlaybackState);
    audio.addEventListener("pause", publishPlaybackState);
    audio.addEventListener("ended", publishPlaybackState);
  }
  return audio;
}

export function subscribeToWeddingMusic(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getWeddingMusicSnapshot() {
  return isPlaying;
}

export function isAutoplayBlockedError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    error.name === "NotAllowedError"
  );
}

export function playWeddingMusic() {
  const player = getAudio();
  return player ? player.play() : Promise.resolve();
}

export function pauseWeddingMusic() {
  audio?.pause();
}
