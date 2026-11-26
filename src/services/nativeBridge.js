const getNativeHandler = () => {
  if (typeof window === "undefined") return null;
  return window.webkit?.messageHandlers?.osmNative || null;
};

export const isNativeIOS = () => Boolean(getNativeHandler());

function postNativeAction(action, payload = {}) {
  const handler = getNativeHandler();
  if (!handler) return false;
  try {
    handler.postMessage({ action, ...payload });
    return true;
  } catch {
    return false;
  }
}

export const nativeBridge = {
  isAvailable: isNativeIOS,

  speak(text, rate = 0.5) {
    // Map web rate (~1.0) to AVSpeechUtterance rate (~0.5)
    const iosRate = Math.min(Math.max(rate * 0.5, 0.35), 0.65);
    return postNativeAction("speak", { text, rate: iosRate });
  },

  stopSpeak() {
    return postNativeAction("stopSpeak");
  },

  setKeepAwake(enabled) {
    return postNativeAction("setKeepAwake", { enabled: Boolean(enabled) });
  },

  setBackgroundTracking(enabled) {
    return postNativeAction("setBackgroundTracking", { enabled: Boolean(enabled) });
  },

  requestLocation() {
    return postNativeAction("requestLocation");
  },

  exportGPX(filename, content) {
    return postNativeAction("exportGPX", { filename, content });
  },

  openSettings() {
    return postNativeAction("openSettings");
  }
};
