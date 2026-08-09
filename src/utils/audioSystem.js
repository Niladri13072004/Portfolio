import { Howl, Howler } from "howler";
import { useAudioStore } from "../Experience/stores/audioStore";
import { assetUrl } from "./assets";

// Create sound instances
const sounds = {
  buttonClick: new Howl({
    src: [assetUrl("/audio/sfx/ButtonClick.mp3"), assetUrl("/audio/sfx/ButtonClick.ogg")],
    volume: 1.0,
  }),
  doorOpening: new Howl({
    src: [assetUrl("/audio/sfx/DoorOpening.mp3"), assetUrl("/audio/sfx/DoorOpening.ogg")],
    volume: 0.4,
  }),
  doorClosing: new Howl({
    src: [assetUrl("/audio/sfx/DoorClosing.mp3"), assetUrl("/audio/sfx/DoorClosing.ogg")],
    volume: 0.4,
  }),
  backgroundMusic: new Howl({
    src: [assetUrl("/audio/music/Sweden.mp3"), assetUrl("/audio/music/Sweden.ogg")],
    loop: true,
    html5: true,
    volume: 0.55,
  }),
};

export const unlockAudio = () => {
  Howler.mute(false);

  if (Howler.ctx?.state === "suspended") {
    Howler.ctx.resume();
  }
};

// Audio control functions
export const playSound = (soundId) => {
  if (!useAudioStore.getState().isAudioEnabled) return;

  unlockAudio();
  sounds[soundId]?.play();
};

export const stopSound = (soundId) => {
  sounds[soundId]?.stop();
};

export const pauseSound = (soundId) => {
  sounds[soundId]?.pause();
};

export const resumeSound = (soundId) => {
  if (!useAudioStore.getState().isAudioEnabled) return;

  unlockAudio();
  sounds[soundId]?.play();
};

// Background music controls
export const playBackgroundMusic = () => {
  unlockAudio();

  if (!sounds.backgroundMusic.playing()) {
    sounds.backgroundMusic.play();
  }
};

export const stopBackgroundMusic = () => {
  sounds.backgroundMusic.stop();
};

export const pauseBackgroundMusic = () => {
  sounds.backgroundMusic.pause();
};

// Volume controls
export const setVolume = (soundId, volume) => {
  sounds[soundId]?.volume(volume);
};

export const setGlobalVolume = (volume) => {
  Howler.volume(volume);
};

// Mute controls
export const muteAll = () => {
  Howler.mute(true);
};

export const unmuteAll = () => {
  unlockAudio();
};

// Export sounds object for direct access if needed
export { sounds };
