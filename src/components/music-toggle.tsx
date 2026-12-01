"use client";

import { useSyncExternalStore } from "react";
import {
  getWeddingMusicSnapshot,
  isAutoplayBlockedError,
  pauseWeddingMusic,
  playWeddingMusic,
  subscribeToWeddingMusic,
} from "@/lib/wedding-music";

export function MusicToggle() {
  const musicPlaying = useSyncExternalStore(
    subscribeToWeddingMusic,
    getWeddingMusicSnapshot,
    () => false,
  );

  const toggleMusic = () => {
    if (musicPlaying) {
      pauseWeddingMusic();
      return;
    }
    void playWeddingMusic().catch((error: unknown) => {
      if (!isAutoplayBlockedError(error)) {
        console.error("Không thể phát nhạc thiệp cưới.", error);
      }
    });
  };

  return (
    <button
      type="button"
      className="floating-music-toggle"
      aria-label={musicPlaying ? "Tắt nhạc" : "Bật nhạc"}
      aria-pressed={musicPlaying}
      onClick={toggleMusic}
    >
      {musicPlaying ? (
        <span className="music-playing-indicator" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      ) : (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
      )}
    </button>
  );
}
