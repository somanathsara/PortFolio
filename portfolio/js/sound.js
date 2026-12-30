/* Soft pops and bubbly chimes, made in the browser so there are no audio files to load. */
const Sound = (() => {
  let ctx;
  const muted = () => document.querySelector("#sound").getAttribute("aria-pressed") === "true";
  function note(from, to, delay, length, volume) {
    const t = ctx.currentTime + delay, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + length * .4);
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, t + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t); osc.stop(t + length);
  }
  function play(notes) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio || muted()) return;
    ctx ||= new Audio();
    // Before the visitor's first click the browser keeps audio suspended, so stay silent.
    if (ctx.state === "suspended" && !navigator.userActivation?.hasBeenActive) return;
    ctx.resume();
    notes.forEach(n => note(...n));
  }
  addEventListener("click", e => {
    if (e.target.closest(".btn, .icon-btn, nav a, figcaption button, .menu-btn")) play([[320, 620, 0, .11, .12]]);
  });
  return { chime: () => play([1047, 1319, 1568, 2093].map((f, i) => [f * .96, f, i * .09, .45, .07])) };
})();
