/* Welcome character, speech bubble and voice. Runs once per visit; replay with the ↻ button. */
(() => {
  const box = $("#welcome"), hear = $("#hear"), soundBtn = $("#sound");
  const store = (s, k, v) => { try { return v === undefined ? window[s].getItem(k) : window[s].setItem(k, v); } catch { return null; } };
  const canSpeak = "speechSynthesis" in window;
  const audio = SITE.welcomeAudio ? new Audio(SITE.welcomeAudio) : null;
  let muted = store("localStorage", "muted") === "1", timers = [], run = 0;

  const ICON = { on: `<path d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303z"/><path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.48 5.48 0 0 1 11.025 8a5.48 5.48 0 0 1-1.61 3.89z"/><path d="M10.025 8a4.5 4.5 0 0 1-1.318 3.182L8 10.475A3.5 3.5 0 0 0 9.025 8c0-.966-.392-1.841-1.025-2.475l.707-.707A4.5 4.5 0 0 1 10.025 8M7 4a.5.5 0 0 0-.812-.39L3.825 5.5H1.5A.5.5 0 0 0 1 6v4a.5.5 0 0 0 .5.5h2.325l2.363 1.89A.5.5 0 0 0 7 12zM4.312 6.39 6 5.04v5.92L4.312 9.61A.5.5 0 0 0 4 9.5H2v-3h2a.5.5 0 0 0 .312-.11"/>`, off: `<path d="M6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06M6 5.04 4.312 6.39A.5.5 0 0 1 4 6.5H2v3h2a.5.5 0 0 1 .312.11L6 10.96zm7.854.606a.5.5 0 0 1 0 .708L12.207 8l1.647 1.646a.5.5 0 0 1-.708.708L11.5 8.707l-1.646 1.647a.5.5 0 0 1-.708-.708L10.793 8 9.146 6.354a.5.5 0 1 1 .708-.708L11.5 7.293l1.646-1.647a.5.5 0 0 1 .708 0"/>` };
  function paintSound() {
    soundBtn.innerHTML = svg(muted ? ICON.off : ICON.on);
    soundBtn.setAttribute("aria-pressed", muted);
    soundBtn.title = muted ? "Sound off" : "Sound on";
  }
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const talking = on => box.classList.toggle("talking", on);
  function stop() { run++; if (canSpeak) speechSynthesis.cancel(); audio?.pause(); talking(false); }
  const dock = () => { box.classList.add("docked"); };
  function finish(ms = 1500) { talking(false); clearTimers(); later(dock, ms); }
  function blocked() { talking(false); clearTimers(); hear.hidden = false; later(dock, 9000); }

  function play() {
    stop(); clearTimers();
    if (muted) return later(dock, 4500);
    hear.hidden = true;
    Sound.chime();
    const id = run, mine = fn => () => { if (id === run) fn(); };
    if (audio) {
      audio.currentTime = 0;
      audio.onended = mine(() => finish());
      audio.play().then(mine(() => talking(true)), mine(blocked));
      return;
    }
    if (!canSpeak) return later(dock, 4500);
    const u = new SpeechSynthesisUtterance(SITE.welcomeText);
    u.lang = "en-US"; u.rate = 1; u.pitch = 10;
    const voices = speechSynthesis.getVoices().filter(v => v.lang.startsWith("en"));
    u.voice = voices.find(v => /Google US|Ana|Zira|Samantha/.test(v.name)) || voices[0] || null;
    let started = false;
    u.onstart = mine(() => { started = true; talking(true); clearTimers(); later(dock, 12000); });
    u.onend = mine(() => finish());
    u.onerror = mine(blocked);
    speechSynthesis.speak(u);
    later(() => { if (!started) blocked(); }, 2000);   // silent autoplay block
  }

  function show() {
    stop(); clearTimers();
    hear.hidden = true;
    $("#bubble-text").textContent = SITE.welcomeText;
    box.classList.remove("docked", "in");
    box.hidden = false;
    void box.offsetWidth;                                // restart the entrance
    box.classList.add("in");
  }

  soundBtn.onclick = () => {
    muted = !muted; store("localStorage", "muted", muted ? "1" : "0"); paintSound();
    if (muted && !box.hidden) { stop(); hear.hidden = true; finish(); }
  };
  $("#replay").onclick = () => {
    if (muted) { muted = false; store("localStorage", "muted", "0"); paintSound(); }
    show(); play();
  };
  hear.onclick = () => { if (muted) soundBtn.click(); box.classList.remove("docked"); play(); };
  $("#dismiss").onclick = () => { stop(); clearTimers(); dock(); };
  $(".dev", box).addEventListener("click", () => $("#replay").click());

  paintSound();
  const seen = store("sessionStorage", "welcomed");
  setTimeout(() => {
    show();
    if (seen) return dock();
    store("sessionStorage", "welcomed", "1");
    setTimeout(play, matchMedia("(prefers-reduced-motion: reduce)").matches ? 100 : 1100);
  }, 500);
})();
