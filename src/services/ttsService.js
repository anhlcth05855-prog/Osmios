import { nativeBridge } from "./nativeBridge.js";

class TTSService {
  constructor() {
    this.isMuted = false;
    this.rate = 1.0;
    this.audioCtx = null;
    this.vietnameseVoice = null;

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        this.findVietnameseVoice();
      };
      this.findVietnameseVoice();
    }
  }

  findVietnameseVoice() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    this.vietnameseVoice = voices.find(v => v.lang.includes("vi") || v.lang.includes("VN")) || null;
  }

  playNavChime(type = "turn") {
    if (this.isMuted) return;
    try {
      if (!this.audioCtx) {
        const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
        if (AudioCtxClass) this.audioCtx = new AudioCtxClass();
      }
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume();
      }
      if (!this.audioCtx) return;

      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = "sine";
      if (type === "warning") {
        // Double alert beep
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.setValueAtTime(700, now + 0.1);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } else {
        // Smooth turn ding
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15); // E5
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch {
      // Audio context not allowed or failed
    }
  }

  speak(text, isWarning = false) {
    if (this.isMuted) return;
    this.playNavChime(isWarning ? "warning" : "turn");

    if (nativeBridge.isAvailable()) {
      setTimeout(() => {
        nativeBridge.speak(text, this.rate);
      }, 150);
      return;
    }

    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    setTimeout(() => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = this.rate;
        utterance.pitch = 1.0;
        utterance.lang = "vi-VN";
        if (this.vietnameseVoice) {
          utterance.voice = this.vietnameseVoice;
        }
        window.speechSynthesis.speak(utterance);
      } catch {
        // Fallback or ignore
      }
    }, 150);
  }

  stop() {
    if (nativeBridge.isAvailable()) {
      nativeBridge.stopSpeak();
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.isMuted) this.stop();
    return this.isMuted;
  }
}

export const ttsService = new TTSService();
