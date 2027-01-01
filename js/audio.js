/**
 * Subtle Web Audio API Sci-Fi UI Sound Synthesizer
 * Muted by default so browsing is peaceful until the user enables SFX.
 */
window.CyberAudio = (() => {
  let ctx = null;
  let enabled = false;

  function ensureContext() {
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  }

  function tone(freq, duration = 0.06, type = "sine", gainVal = 0.035, slideTo = null) {
    if (!enabled) return;
    ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      enabled = !enabled;
      if (enabled) {
        ensureContext();
        tone(520, 0.08, "triangle", 0.04, 880);
      }
      return enabled;
    },
    hover() {
      tone(760, 0.035, "sine", 0.015, 920);
    },
    click() {
      tone(320, 0.07, "triangle", 0.035, 640);
    },
    pulse() {
      tone(240, 0.14, "sine", 0.045, 760);
      setTimeout(() => tone(980, 0.12, "triangle", 0.02, 520), 60);
    },
    success() {
      tone(523.25, 0.09, "triangle", 0.035);
      setTimeout(() => tone(659.25, 0.09, "triangle", 0.035), 70);
      setTimeout(() => tone(783.99, 0.14, "triangle", 0.035), 140);
    }
  };
})();
