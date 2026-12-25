// Premium Web Audio micro-haptic sound feedback
// Generates a clean, non-clipping click/tick with zero latency and zero pops

let audioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Plays a subtle, tactile mechanical micro-click.
 * @param {number} pitch - base frequency (default: 850Hz)
 * @param {number} volume - gain volume 0..1 (default: 0.05)
 */
export function playHapticTick(pitch = 850, volume = 0.05) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    const now = ctx.currentTime;

    // Fast pitch envelope: quick snap
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, now + 0.035);

    // Fast exponential gain decay to zero: eliminates any popping or clipping
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.00001, now + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.036);
  } catch {
    // Graceful degradation if audio blocked
  }
}
