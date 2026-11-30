let ctx;
const SEQ = { build: [[520, .08], [780, .14]], error: [[160, .2]], tick: [[900, .05]], end: [[420, .16], [300, .3]] };
export function sfx(kind, muted) {
  if (muted) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    let t = ctx.currentTime;
    for (const [f, d] of SEQ[kind]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = kind === "error" ? "sawtooth" : "triangle";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.07, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g).connect(ctx.destination);
      o.start(t); o.stop(t + d);
      t += d * 0.9;
    }
  } catch {}
}
