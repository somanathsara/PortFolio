/* Web crawler scene: a wireframe spider walks over a page and highlights the words it collects. */
document.querySelectorAll("canvas.scraping").forEach(canvas => {
    const stage = canvas.parentElement, ctx = canvas.getContext("2d");
    Object.assign(stage.style, { position: "relative", padding: "0", aspectRatio: "4 / 3", background: "#050b18" });
    Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%" });

    const TEXT = ["<h1> Online book store </h1>", "Title: Learning Python  Price: 499",
        "Rating: 4.5  Stock: available", '<a href="/next"> Next page </a>', "Title: Data Structures  Price: 650",
        "Author  Publisher  Edition  Pages", '<span class="price"> 399 </span>', "Title: Linux Basics  Price: 550",
        "Reviews  Offers  Delivery  Returns", '<img src="cover.jpg" alt="cover">', "Contact  About  Terms  Privacy"];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, words = [], legs = [], body, target, visible = false, frame = 0, last = 0;

    const pick = () => words[Math.floor(Math.random() * words.length)];
    const reach = () => Math.min(W, H) * .24;
    // Where a leg would like its foot: around the body, snapped to the end of a nearby word.
    function foothold(leg) {
        const x = body.x + Math.cos(leg.angle) * reach(), y = body.y + Math.sin(leg.angle) * reach();
        let best = { x, y }, near = reach() * .35;
        words.forEach(w => [w.x, w.x + w.w].forEach(wx => {
            const d = Math.hypot(wx - x, w.y - y);
            if (d < near) { near = d; best = { x: wx, y: w.y }; }
        }));
        return best;
    }

    function reset() {
        const size = Math.max(10, W / 40);
        ctx.font = `${size}px Consolas, monospace`;
        words = [];
        TEXT.forEach((line, row) => {
            let x = W * .05;
            line.split(/\s+/).forEach(t => {
                const w = ctx.measureText(t).width;
                if (x + w < W * .97) words.push({ t, x, w, y: H * (.08 + row * .084), size, hit: 0 });
                x += w + size * .7;
            });
        });
        body = { x: W * .5, y: H * .5 };
        target = pick();
        legs = [-2.7, -2.0, -1.15, -.45, .45, 1.15, 2.0, 2.7].map((angle, i) => ({ angle, group: i % 2, t: 1 }));
        legs.forEach(l => { l.foot = foothold(l); l.from = l.to = l.foot; });
    }

    function update(dt) {
        const dx = target.x + target.w / 2 - body.x, dy = target.y - body.y, d = Math.hypot(dx, dy);
        if (d < 8) {                      // reached a word: collect it, then choose another
            target.hit = target.hit || (Math.random() < .3 ? 2 : 1);
            const left = words.filter(w => !w.hit);
            if (!left.length) words.forEach(w => w.hit = 0);
            target = (left.length ? left : words)[Math.floor(Math.random() * (left.length || words.length))];
        } else {
            const move = Math.min(d, Math.min(W, H) * .28 * dt);
            body.x += dx / d * move; body.y += dy / d * move;
        }
        legs.forEach(l => {
            if (l.t < 1) {                  // foot is in the air
                l.t = Math.min(1, l.t + dt * 7);
                const e = l.t * (2 - l.t);
                l.foot = { x: l.from.x + (l.to.x - l.from.x) * e, y: l.from.y + (l.to.y - l.from.y) * e - Math.sin(Math.PI * l.t) * 12 };
                return;
            }
            const ideal = foothold(l);
            const otherLifted = legs.some(o => o.group !== l.group && o.t < 1);
            const stretched = Math.hypot(l.foot.x - body.x, l.foot.y - body.y) > reach() * 1.5;
            if (stretched || (!otherLifted && Math.hypot(ideal.x - l.foot.x, ideal.y - l.foot.y) > reach() * .45)) {
                l.from = l.foot; l.to = ideal; l.t = 0;
            }
        });
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        ctx.textBaseline = "middle";
        words.forEach(w => {
            if (w.hit) {
                ctx.fillStyle = w.hit === 2 ? "#ff3d81" : "#1ec8ff";
                ctx.fillRect(w.x - 3, w.y - w.size * .7, w.w + 6, w.size * 1.4);
            }
            ctx.font = `${w.size}px Consolas, monospace`;
            ctx.fillStyle = w.hit ? "#04101f" : "#8ea3c9";
            ctx.fillText(w.t, w.x, w.y);
        });
        ctx.lineWidth = 1.5; ctx.strokeStyle = "#7ff3ff"; ctx.shadowColor = "#1ec8ff"; ctx.shadowBlur = 8;
        const dot = (p, r, colour) => { ctx.fillStyle = colour; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill(); };
        legs.forEach(l => {
            // The knee bends outwards and upwards from the middle of the leg.
            const knee = {
                x: (body.x + l.foot.x) / 2 + Math.cos(l.angle) * reach() * .2,
                y: (body.y + l.foot.y) / 2 + Math.sin(l.angle) * reach() * .2 - reach() * .38
            };
            ctx.beginPath(); ctx.moveTo(body.x, body.y); ctx.lineTo(knee.x, knee.y); ctx.lineTo(l.foot.x, l.foot.y); ctx.stroke();
            dot(knee, 2.5, "#ff3d81"); dot(l.foot, 3, "#ff3d81");
        });
        ctx.fillStyle = "#0b2a55"; ctx.beginPath(); ctx.ellipse(body.x, body.y + 8, 7, 14, 0, 0, 7); ctx.fill(); ctx.stroke();
        dot(body, 5, "#fff");
        ctx.shadowBlur = 0;
    }

    function tick(now) {
        frame = 0;
        update(Math.min(.05, (now - last) / 1000 || 0)); last = now; draw();
        if (visible) frame = requestAnimationFrame(tick);
    }
    function run() { if (!still && visible && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); } }

    new ResizeObserver(() => {
        const r = stage.getBoundingClientRect(), scale = window.devicePixelRatio || 1;
        W = stage.clientWidth; H = stage.clientHeight;
        canvas.width = W * scale; canvas.height = H * scale; ctx.setTransform(scale, 0, 0, scale, 0, 0);
        reset();
        if (still) words.forEach((w, i) => w.hit = i % 5 === 0 ? 1 : 0);
        draw();
    }).observe(stage);
    new IntersectionObserver(e => { visible = e[0].isIntersecting; run(); }).observe(stage);
    stage.closest("figure").querySelector("button")?.addEventListener("click", () => { reset(); run(); });
});