/* Renders content from data.js and handles the menu, certificates and contact form. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const svg = d => `<svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">${d}</svg>`;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 3500);
}

/* A link that is filled in works; an empty one is dimmed (preview) or removed (published). */
function setLink(a, url, label) {
  if (url) {
    a.href = url;
    if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
  } else if (SITE.showPlaceholders) {
    a.classList.add("empty"); a.href = "#"; a.removeAttribute("download"); a.title = `${label} not added yet`;
    a.addEventListener("click", e => { e.preventDefault(); toast(`${label} isn't added yet. Edit js/data.js.`); });
  } else a.remove();
}

$$("[data-name]").forEach(e => e.textContent = SITE.name);
document.title = `${SITE.name} | Software & Python Developer`;
$("#year").textContent = new Date().getFullYear();

const ICONS = {
  github: '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>',
  linkedin: '<path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>',
  email: '<path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"/>'
};
const URLS = { github: SITE.github, linkedin: SITE.linkedin, resume: SITE.resume, email: SITE.email && `mailto:${SITE.email}` };
const LABELS = { github: "GitHub link", linkedin: "LinkedIn link", resume: "Resume", email: "Email address" };
$$("[data-link]").forEach(a => {
  const k = a.dataset.link;
  if (ICONS[k]) a.innerHTML = svg(ICONS[k]);
  setLink(a, URLS[k], LABELS[k]);
});
$("#email-text").textContent = SITE.email;

/* Projects. "scene" picks an animated illustration; without one, "image" is shown. */
const step = (i, html, cls = "") => `<div class="step ${cls}" style="--i:${i}">${html}</div>`;
const SCENES = {
  shell: `<div class="term">${step(0, "<b>$</b> pwd")}${step(1, "/home/dev", "out")}${step(2, "<b>$</b> ls")}${step(3, "main.c&nbsp; shell.c&nbsp; Makefile", "out")}${step(4, "<b>$</b> echo hello")}${step(5, "hello", "out")}<span class="caret"></span></div>`,
  calculator: `<div class="calc"><div class="screen">${step(1, "12 × 8", "sum")}${step(5, "96", "result")}</div><div class="keys">${
    ["7","8","9","÷","4","5","6","×","1","2","3","−","0",".","=","+"].map(k => {
      const at = { "1": 0, "2": 1, "×": 2, "8": 3, "=": 4 }[k];
      return `<i${at === undefined ? "" : ` class="hit" style="--i:${at}"`}>${k}</i>`;
    }).join("")}</div></div>`,
  phishing: `<div class="scan"><div class="url">http://<mark>paypa1</mark>-login<mark>.example</mark><span class="beam"></span></div>${step(3, "A digit 1 is posing as the letter l")}${step(4, "Unfamiliar domain ending")}${step(5, "Looks suspicious", "verdict")}</div>`,
  scraper: `<canvas class="scraping"></canvas>`
};
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const watcher = !still && "IntersectionObserver" in window && new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add("play"); watcher.unobserve(x.target); }
}), { threshold: .45 });

SITE.projects.forEach(p => {
  const card = document.createElement("article");
  card.className = "project";
  const tags = p.tech.length ? p.tech : SITE.showPlaceholders ? ["Add technologies"] : [];
  const scene = SCENES[p.scene];
  card.innerHTML = `<figure>${scene ? `<div class="stage" aria-hidden="true">${scene}</div><figcaption><span>Illustration of the idea</span><button type="button">Replay</button></figcaption>`
      : `<img class="stage" src="${esc(p.image)}" alt="" loading="lazy">`}</figure>
    <div class="info"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
    <ul class="tags" aria-label="Technologies used">${tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    <div class="row"><a class="btn">GitHub Repository</a>${p.demo ? '<a class="btn primary">Live Demo</a>' : ""}</div></div>`;
  const [repo, demo] = $$(".row a", card);
  setLink(repo, p.repo, "Repository link");
  if (demo) setLink(demo, p.demo, "Demo link");
  $("#project-list").append(card);
  if (!scene) return;
  const stage = $(".stage", card), replay = $("figcaption button", card);
  if (still) return replay.remove();
  watcher && watcher.observe(stage);
  replay.onclick = () => { stage.classList.remove("play"); void stage.offsetWidth; stage.classList.add("play"); };
  stage.onpointermove = e => {
    if (e.pointerType !== "mouse") return;
    const r = stage.getBoundingClientRect();
    stage.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - .5) * 6}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 6}deg)`;
  };
  stage.onpointerleave = () => stage.style.transform = "";
});

/* Achievements */
const achievements = SITE.achievements.length ? SITE.achievements : SITE.showPlaceholders
  ? ["Hackathon", "Technical competition", "Innovation activity"].map(type => ({ type, title: `Add your ${type.toLowerCase()}`, date: "Date", description: "Event, what you built and your role.", blank: true }))
  : [];
$("#achievement-list").innerHTML = achievements.map(a => `<article class="entry ${a.blank ? "blank" : ""}">
  <p class="meta">${esc(a.type)}<br>${esc(a.date)}</p><div><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p></div></article>`).join("");

/* Certificates */
const isPdf = f => /\.pdf($|\?)/i.test(f);
function openCertificate(c) {
  // Many phone browsers can't show a PDF inside a page, so open it in a tab there.
  if (isPdf(c.file) && navigator.pdfViewerEnabled === false) return window.open(c.file, "_blank", "noopener");
  $("#viewer-title").textContent = c.title;
  $("#viewer-open").href = c.file;
  const el = document.createElement(isPdf(c.file) ? "iframe" : "img");
  el.src = c.file; el[isPdf(c.file) ? "title" : "alt"] = c.title;
  el.onerror = () => toast("Couldn't load that certificate. Check the file path in js/data.js.");
  $("#viewer-body").replaceChildren(el);
  $("#viewer").showModal();
}
SITE.certificates.forEach(c => {
  const img = c.preview || (isPdf(c.file) ? "" : c.file);
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `${img ? `<img class="thumb" src="${esc(img)}" alt="Preview of ${esc(c.title)}" loading="lazy">` : '<div class="thumb ph">PDF</div>'}
    <h3>${esc(c.title)}</h3><p>${esc(c.event)}</p><p class="meta">${esc(c.date)}</p>
    <div class="row"><button class="btn small primary">View Certificate</button><a class="btn small" href="${esc(c.file)}" download>Download Certificate</a></div>`;
  $("button", card).onclick = () => openCertificate(c);
  $("#certificate-list").append(card);
});
if (!SITE.certificates.length && SITE.showPlaceholders) {
  $("#certificate-list").innerHTML = `<article class="card blank"><div class="thumb ph">Your certificate</div>
    <h3>Certificate title</h3><p>Hackathon or event name</p><p class="meta">Date</p>
    <div class="row"><button class="btn small empty">View Certificate</button><button class="btn small empty">Download Certificate</button></div></article>`;
  $$("#certificate-list button").forEach(b => b.onclick = () => toast("Add a certificate in js/data.js first."));
}
$("#viewer .close").onclick = () => $("#viewer").close();
$("#viewer").addEventListener("click", e => { if (e.target.id === "viewer") e.target.close(); });
$("#viewer").addEventListener("close", () => $("#viewer-body").replaceChildren());

/* Education */
const FIELDS = { college: "College / Institute Name", degree: "Degree / Course", department: "Department", duration: "Academic Duration" };
SITE.education.forEach(e => {
  if (!SITE.showPlaceholders && !e.college) return;
  const v = k => e[k] ? esc(e[k]) : SITE.showPlaceholders ? `<span class="muted">[${FIELDS[k]}]</span>` : "";
  $("#education-list").insertAdjacentHTML("beforeend", `<li><p class="meta">${v("duration")}</p><h3>${v("college")}</h3><p>${v("degree")}</p><p>${v("department")}</p></li>`);
});

/* Hide sections that have nothing to show once placeholders are off. */
if (!achievements.length && !SITE.certificates.length) { $("#achievements").hidden = true; $$('a[href="#achievements"]').forEach(a => a.remove()); }
else if (!SITE.certificates.length && !SITE.showPlaceholders) $(".sub").hidden = true;
if (!$("#education-list").children.length) { $("#education").hidden = true; $$('a[href="#education"]').forEach(a => a.remove()); }

/* Mobile menu */
const menuBtn = $(".menu-btn");
const setMenu = open => { $("#menu").classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); };
menuBtn.onclick = () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
$("#menu").addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* Contact form */
const form = $("#contact-form"), status = $("#form-status");
const say = (msg, type) => { status.textContent = msg; status.className = `full ${type}`; };
form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const bad = $$("input[required], textarea", form).find(f => !f.value.trim() || !f.checkValidity());
  if (bad) { bad.focus(); return say(bad.type === "email" && bad.value ? "Enter a valid email address." : "Fill in all four fields.", "error"); }
  if (!SITE.web3formsKey) {
    if (!SITE.email) return say("The form isn't connected yet, so nothing was sent.", "error");
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`${data.message}\n\n${data.name} (${data.email})`)}`;
    return say(`Opening your email app. If nothing happens, write to ${SITE.email}.`, "");
  }
  const button = $("button", form);
  button.disabled = true; say("Sending…", "");
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...data, access_key: SITE.web3formsKey }), signal: AbortSignal.timeout(15000)
    });
    if (!(await res.json()).success) throw new Error("rejected");
    form.reset(); Sound.chime(); say("Message sent. Thank you!", "ok");
  } catch {
    say("Your message wasn't sent. Check your connection and try again, or email me directly.", "error");
  } finally { button.disabled = false; }
});
