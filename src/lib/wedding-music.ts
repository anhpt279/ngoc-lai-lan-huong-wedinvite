type WeddingMusicState = {
  audio: HTMLAudioElement | null;
  isPlaying: boolean;
  listeners: Set<() => void>;
};

declare global {
  interface Window {
    __weddingMusicState?: WeddingMusicState;
  }
}

function getState() {
  if (typeof window === "undefined") return null;
  if (!window.__weddingMusicState) {
    window.__weddingMusicState = {
      audio: null,
      isPlaying: false,
      listeners: new Set(),
    };
  }
  return window.__weddingMusicState;
}

function publishPlaybackState() {
  const state = getState();
  if (!state) return;
  const nextState =
    state.audio !== null && !state.audio.paused && !state.audio.ended;
  if (nextState === state.isPlaying) return;
  state.isPlaying = nextState;
  state.listeners.forEach((listener) => listener());
}

function getAudio() {
  if (typeof Audio === "undefined") return null;
  const state = getState();
  if (!state) return null;
  if (!state.audio) {
    state.audio = new Audio("/api/audio");
    state.audio.addEventListener("play", publishPlaybackState);
    state.audio.addEventListener("pause", publishPlaybackState);
    state.audio.addEventListener("ended", publishPlaybackState);
  }
  return state.audio;
}

export function subscribeToWeddingMusic(listener: () => void) {
  const state = getState();
  if (!state) return () => {};
  state.listeners.add(listener);
  return () => state.listeners.delete(listener);
}

export function getWeddingMusicSnapshot() {
  return getState()?.isPlaying ?? false;
}

export function isExpectedPlaybackError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    (error.name === "NotAllowedError" || error.name === "AbortError")
  );
}

export function playWeddingMusic() {
  const player = getAudio();
  return player ? player.play() : Promise.resolve();
}

export function pauseWeddingMusic() {
  getState()?.audio?.pause();
}
