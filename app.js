(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  // RESUME LINK: paste your Google Drive link here (the only place it needs changing)
  const RESUME = "https://drive.google.com/file/d/1yNY-8jzHeV-DrKQNVCEcDIk068FAc0dx/view?usp=drive_link"; 
  const EMAIL = "mithunmsk22@gmail.com";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  document.querySelectorAll("[data-resume]").forEach((a) => { a.href = RESUME; a.target = "_blank"; a.rel = "noopener"; });
  const go = (hash) => document.querySelector(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

  /* ---------------- BOOT SEQUENCE ---------------- */
  const boot = $("#boot");
  const lines = [
    "$ flutter run --release --target=portfolio",
    "Launching lib/main.dart on Browser…",
    "✓ Built portfolio.app (3 production apps)",
    "✓ Shaders compiled · particles online",
    "Ready. Welcome.",
  ];
  function endBoot() {
    if (!boot || boot.classList.contains("done")) return;
    boot.classList.add("done");
    document.body.classList.add("booted");
    sessionStorage.setItem("booted", "1");
    setTimeout(() => boot.remove(), 900);
  }
  if (!boot || sessionStorage.getItem("booted") || reduce) endBoot();
  else {
    const log = $("#bootLog"), fill = $("#bootFill");
    let i = 0;
    const step = () => {
      if (i >= lines.length) return setTimeout(endBoot, 350);
      log.textContent += lines[i] + "\n";
      fill.style.width = ((i + 1) / lines.length) * 100 + "%";
      i++;
      setTimeout(step, 240 + Math.random() * 150);
    };
    setTimeout(step, 200);
    $("#bootSkip").addEventListener("click", endBoot);
    addEventListener("keydown", (e) => e.key === "Enter" && endBoot(), { once: true });
  }

  /* ---------------- CURSOR ---------------- */
  if (fine && !reduce) {
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x}px,${y}px)`; });
    (function loop() {
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("pointerover", (e) => {
      const hit = e.target.closest("a,button,[data-tilt],.phone-screen,.tag-sphere,.g-bar,input,textarea");
      document.body.classList.toggle("cursor-hover", !!hit);
      document.body.classList.toggle("cursor-tap", !!e.target.closest(".phone-screen"));
    });
  } else document.body.classList.add("no-cursor");

  /* ---------------- MAGNETIC + TILT ---------------- */
  function bindMagnetic(el) {
    if (!fine || reduce) return;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  }
  function bindTilt(el, max = 10) {
    if (!fine || reduce) return;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-py * max}deg) rotateY(${px * max}deg)`;
      el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
      el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  }
  $$("[data-magnetic]").forEach(bindMagnetic);
  $$("[data-tilt]").forEach((el) => bindTilt(el));
  bindTilt($("#idCard"), 14);

  /* ---------------- REVEAL + COUNTERS ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      const c = en.target.querySelector("[data-count]");
      if (c) {
        const n = +c.dataset.count; let k = 0;
        const t = setInterval(() => { c.textContent = ++k; if (k >= n) clearInterval(t); }, 220);
      }
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });

  /* ---------------- CLOCK ---------------- */
  const clock = $("#clock");
  const tickClock = () => (clock.textContent = "IST " + new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" }));
  tickClock(); setInterval(tickClock, 1000);

  /* ---------------- NAV: scroll state, pill scrollspy, mobile ---------------- */
  const nav = $(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
  const pill = $("#pillNav"), ind = $("#pillInd");
  function setActive(id) {
    const a = $(`a[href="#${id}"]`, pill);
    $$("a", pill).forEach((x) => x.classList.toggle("on", x === a));
    if (a) { ind.style.width = a.offsetWidth + "px"; ind.style.transform = `translateX(${a.offsetLeft}px)`; ind.style.opacity = 1; }
    else ind.style.opacity = 0;
  }
  const spy = new IntersectionObserver((ens) => ens.forEach((en) => en.isIntersecting && setActive(en.target.id)), { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section").forEach((s) => spy.observe(s));
  $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  $$("#mobileNav a").forEach((a) => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

  /* ================= APP LAB ================= */
  const P = window.PROJECTS;
  const tabs = $("#labTabs"), info = $("#labInfo"), screen = $("#phoneScreen"), dots = $("#screenDots");
  const phone = $("#phone"), stage = $("#labStage"), progress = $("#progress");
  const themeBtn = $("#themeBtn"), playBtn = $("#playBtn"), label = $("#screenLabel");
  let cur = 0, scr = 0, dark = false, hovering = false, inView = false;
  const DUR = 3600;

  tabs.innerHTML = P.map((p, i) =>
    `<button role="tab" class="lab-tab" data-i="${i}" style="--c:${p.color}"><span class="mono">${p.index}</span>${esc(p.name)}<i class="bar"></i></button>`).join("");

  const srcOf = (s) => (dark && s.dark ? s.dark : s.image);
  const warmed = new Set();
  let labNear = false;
  function warm(url) {
    if (!url || warmed.has(url)) return;
    warmed.add(url);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  }
  function preload(i) {
    const s = P[cur].screens[i % P[cur].screens.length];
    if (s?.image) warm(srcOf(s));
  }
  // Fetch every screen of a project (current theme first), plus the first screen of its neighbours.
  function warmProject(i) {
    const p = P[(i + P.length) % P.length];
    p.screens.forEach((s) => warm(srcOf(s)));
    p.screens.forEach((s) => { warm(s.image); warm(s.dark); });
    [i - 1, i + 1].forEach((j) => warm(P[(j + P.length) % P.length].screens[0]?.image));
  }
  function restartProgress() {
    const bar = document.createElement("i");
    progress.replaceChildren(bar);
    if (reduce) return;
    bar.style.animationDuration = DUR + "ms";
    bar.addEventListener("animationend", () => next(1));
    syncPause();
  }
  function syncPause() { progress.classList.toggle("paused", hovering || !inView); }

  function renderScreen(dir = 1) {
    const p = P[cur], s = p.screens[scr];
    const el = document.createElement("div");
    el.className = "screen-layer enter";
    el.style.setProperty("--dir", dir);
    if (s.video) el.innerHTML = `<video src="${s.video}" autoplay muted loop playsinline></video>`;
    else el.innerHTML = `<img src="${srcOf(s)}" alt="${esc(p.name)}: ${esc(s.label)} screen" decoding="async" />`;
    $$(".screen-layer", screen).forEach((old) => { old.style.setProperty("--dir", dir); old.classList.add("leave"); setTimeout(() => old.remove(), 550); });
    screen.appendChild(el);
    void el.offsetWidth;
    el.classList.remove("enter");
    label.innerHTML = `<b>${String(scr + 1).padStart(2, "0")}</b> / ${String(p.screens.length).padStart(2, "0")} · ${esc(s.label)}`;
    $$(".sdot", dots).forEach((d, i) => d.classList.toggle("on", i === scr));
    preload(scr + 1);
    restartProgress();
  }

  function renderProject(dir = 1) {
    const p = P[cur];
    stage.style.setProperty("--p", p.color);
    stage.style.setProperty("--p2", p.color2);
    document.documentElement.style.setProperty("--p", p.color);
    document.documentElement.style.setProperty("--p2", p.color2);
    $$(".lab-tab", tabs).forEach((t, i) => t.classList.toggle("on", i === cur));
    $("#labCounter").textContent = `${p.index} / ${String(P.length).padStart(2, "0")}`;
    const links = [
      p.links.play && `<a class="store" href="${p.links.play}" target="_blank" rel="noopener" data-magnetic><svg viewBox="0 0 24 24"><path fill="currentColor" d="M3.6 2.2 13.4 12l-9.8 9.8c-.4-.2-.6-.6-.6-1.1V3.3c0-.5.2-.9.6-1.1zm11 11 2.4 2.4-11 6.3 8.6-8.7zm3.6-3.6 2.9 1.7c.8.5.8 1.6 0 2.1l-2.9 1.7-2.6-2.6 2.6-2.9zM6 2.1l11 6.3-2.4 2.4L6 2.1z"/></svg><span><small>GET IT ON</small>Google Play</span></a>`,
      p.links.appstore && `<a class="store" href="${p.links.appstore}" target="_blank" rel="noopener" data-magnetic><span><small>DOWNLOAD ON</small>App Store</span></a>`,
    ].filter(Boolean).join("");
    info.innerHTML = `
      <div class="info-anim" style="--dir:${dir}">
        <p class="mono kicker">${p.index} / ${esc(p.kicker)}</p>
        <h3>${esc(p.name)}</h3>
        <p class="summary">${esc(p.summary)}</p>
        <div class="stats">${p.stats.map((s) => `<div><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join("")}</div>
        <ul class="features">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <div class="tech">${p.tech.map((t) => `<span class="mono">${esc(t)}</span>`).join("")}</div>
        ${links ? `<div class="links">${links}</div>` : ""}
      </div>`;
    $$("[data-magnetic]", info).forEach(bindMagnetic);
    dots.innerHTML = p.screens.map((s, i) => `<button class="sdot" data-s="${i}" aria-label="${esc(s.label)}"></button>`).join("");
    const hasDark = p.screens.some((s) => s.dark);
    themeBtn.hidden = !hasDark;
    if (!hasDark) dark = false;
    themeBtn.textContent = dark ? "☀ Light mode" : "☾ Dark mode";
    playBtn.hidden = !p.demoVideo;
    scr = 0;
    renderScreen(dir);
    if (labNear) warmProject(cur);
    dispatchEvent(new CustomEvent("theme", { detail: { c1: p.color, c2: p.color2 } }));
  }

  function next(d = 1) {
    const n = P[cur].screens.length;
    scr = (scr + d + n) % n;
    renderScreen(d);
  }
  function setProject(i) {
    const d = i > cur || (cur === P.length - 1 && i === 0) ? 1 : -1;
    cur = (i + P.length) % P.length;
    renderProject(d);
  }

  tabs.addEventListener("click", (e) => { const b = e.target.closest(".lab-tab"); if (b) setProject(+b.dataset.i); });
  $("#labPrev").addEventListener("click", () => setProject(cur - 1));
  $("#labNext").addEventListener("click", () => setProject(cur + 1));
  dots.addEventListener("click", (e) => {
    const b = e.target.closest(".sdot"); if (!b) return;
    const s = +b.dataset.s; const d = s >= scr ? 1 : -1; scr = s; renderScreen(d);
  });
  themeBtn.addEventListener("click", () => {
    dark = !dark;
    themeBtn.textContent = dark ? "☀ Light mode" : "☾ Dark mode";
    screen.classList.remove("wipe"); void screen.offsetWidth; screen.classList.add("wipe");
    renderScreen(0);
  });
  screen.addEventListener("click", (e) => {
    const r = screen.getBoundingClientRect();
    const ripple = document.createElement("i");
    ripple.className = "ripple";
    ripple.style.left = e.clientX - r.left + "px"; ripple.style.top = e.clientY - r.top + "px";
    screen.appendChild(ripple); setTimeout(() => ripple.remove(), 600);
    $("#tapHint").classList.add("gone");
    // tap left third = back, otherwise forward (like stories)
    next(e.clientX - r.left < r.width / 3 ? -1 : 1);
  });
  let sx = null;
  screen.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  screen.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { e.preventDefault(); $("#tapHint").classList.add("gone"); next(dx < 0 ? 1 : -1); }
  });
  addEventListener("keydown", (e) => {
    if (!inView || e.target.closest("input,textarea") || !$("#cmd").hidden) return;
    if (e.key === "ArrowRight") next(1);
    if (e.key === "ArrowLeft") next(-1);
  });

  const device = $(".lab-device");
  device.addEventListener("pointerenter", () => { hovering = true; syncPause(); });
  device.addEventListener("pointerleave", () => { hovering = false; phone.style.transform = ""; syncPause(); });
  if (fine && !reduce) {
    device.addEventListener("pointermove", (e) => {
      const r = device.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      phone.style.transform = `rotateY(${px * 22}deg) rotateX(${-py * 16}deg) translateZ(20px)`;
      phone.style.setProperty("--sx", `${(px + 0.5) * 100}%`);
    });
  }
  new IntersectionObserver(([en]) => { inView = en.isIntersecting; syncPause(); }, { threshold: 0.3 }).observe(stage);
  // Start downloading screenshots shortly before the App Lab scrolls into view.
  const warmIO = new IntersectionObserver(([en]) => {
    if (en.isIntersecting) { labNear = true; warmProject(cur); warmIO.disconnect(); }
  }, { rootMargin: "800px 0px" });
  warmIO.observe(stage);

  playBtn.addEventListener("click", () => {
    const src = P[cur].demoVideo; if (!src) return;
    const m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = `<div class="modal-inner"><video src="${src}" controls autoplay playsinline></video><button class="modal-x mono">close ✕</button></div>`;
    const close = () => m.remove();
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest(".modal-x")) close(); });
    addEventListener("keydown", (e) => e.key === "Escape" && close(), { once: true });
    document.body.appendChild(m);
  });
  renderProject(1);

  /* ================= TAG SPHERE ================= */
  const tags = ["Flutter", "Dart", "SQL", "MVVM", "Clean Arch", "Provider", "REST API", "JWT", "Firebase", "Firestore", "Push", "SQFlite", "Payments", "OCR", "AI", "QR", "Widget tests", "Git", "CI/CD", "Figma", "FlutterFlow", "Play Store", "App Store", "iOS", "Android"];
  const sphere = $("#tagSphere");
  const nodes = tags.map((t, i) => {
    const el = document.createElement("span");
    el.textContent = t;
    if (i % 5 === 0) el.className = "hot";
    sphere.appendChild(el);
    const y = 1 - (i / (tags.length - 1)) * 2, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i;
    return { el, x: Math.cos(th) * r, y, z: Math.sin(th) * r };
  });
  let ax = 0.0025, ay = 0.004, drag = null, sphereVisible = false;
  new IntersectionObserver(([en]) => (sphereVisible = en.isIntersecting)).observe(sphere);
  sphere.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY }; sphere.setPointerCapture(e.pointerId); });
  sphere.addEventListener("pointermove", (e) => {
    if (!drag) return;
    ay = (e.clientX - drag.x) * 0.0009; ax = -(e.clientY - drag.y) * 0.0009;
    drag = { x: e.clientX, y: e.clientY };
  });
  sphere.addEventListener("pointerup", () => (drag = null));
  function rotate(n, ax, ay) {
    let { x, y, z } = n;
    const cy = Math.cos(ay), sy = Math.sin(ay); [x, z] = [x * cy - z * sy, x * sy + z * cy];
    const cx = Math.cos(ax), sx2 = Math.sin(ax); [y, z] = [y * cx - z * sx2, y * sx2 + z * cx];
    n.x = x; n.y = y; n.z = z;
  }
  let firstPaint = true;
  (function spin() {
    if (sphereVisible || firstPaint) {
      firstPaint = false;
      const R = sphere.clientWidth * 0.42;
      if (!drag) { ax += (0.0015 - ax) * 0.02; ay += (0.003 - ay) * 0.02; }
      nodes.forEach((n) => {
        if (!reduce) rotate(n, ax, ay);
        const s = (n.z + 2) / 3;
        n.el.style.transform = `translate(-50%,-50%) translate3d(${n.x * R}px,${n.y * R}px,0) scale(${s})`;
        n.el.style.opacity = 0.25 + (n.z + 1) * 0.375;
        n.el.style.zIndex = Math.round((n.z + 1) * 100);
      });
    }
    requestAnimationFrame(spin);
  })();

  /* ================= JOURNEY TIMELINE ================= */
  const d = new Date();
  const NOW = d.getFullYear() + d.getMonth() / 12;
  const Y0 = 2020, Y1 = Math.max(2029, Math.ceil(NOW) + 2);
  const J = [
    {
      id: "next", row: 0, start: NOW + 0.15, end: Y1 - 0.1, kind: "next", label: "your_company",
    },
    {
      id: "gego", row: 1, start: 2025, end: NOW, kind: "work", live: true, label: "Gegosoft · Flutter Dev",
      when: "Jan 2025 — Present", title: "Flutter Developer", org: "Gegosoft Technologies · India",
      big: "3", bigLabel: "production apps",
      bullets: [
        "Owned end-to-end delivery of Flutter apps for Android and iOS, from architecture decisions to production release, following MVVM and clean architecture.",
        "Built Firebase Authentication, Firestore and REST API integrations for secure, real-time data.",
        "Implemented payment integration flows and third-party SDKs.",
        "Debugged production issues and improved performance with reusable widgets, efficient state management and clean architecture, which cut bugs and crashes.",
        "Worked closely with backend engineers and designers using Git workflows in a fast-moving startup.",
      ],
      chips: ["end-to-end ownership", "MVVM + clean arch", "Firebase + REST", "payments", "Play Store & App Store"],
    },
    {
      id: "btech", row: 2, start: 2020.5, end: 2024.4, kind: "edu", label: "B.Tech · Information Technology",
      when: "2020 — 2024", title: "B.Tech, Information Technology", org: "SNS College of Technology · Coimbatore",
      big: "8.70", bigLabel: "CGPA / 10",
      bullets: ["Bachelor of Technology in Information Technology, graduated with a CGPA of 8.70/10."],
      chips: [],
    },
  ];
  const pct = (y) => ((y - Y0) / (Y1 - Y0)) * 100;
  const grid = $("#ganttGrid"), bars = $("#ganttBars"), detail = $("#journeyDetail");
  let ghtml = "";
  for (let y = Y0; y < Y1; y++) ghtml += `<span class="mono ${y === Math.floor(NOW) ? "now" : ""}" style="left:${pct(y)}%">${y}</span>`;
  ghtml += `<i class="now-line" style="left:${pct(NOW)}%"><b class="mono">now</b></i>`;
  grid.innerHTML = ghtml;
  bars.innerHTML = J.map((j) => `
    <button class="g-bar ${j.kind}${j.live ? " live" : ""}" data-id="${j.id}" style="left:${pct(j.start)}%;width:${pct(j.end) - pct(j.start)}%;--row:${j.row}">
      <span class="${j.kind === "next" ? "mono typer" : ""}">${j.kind === "next" ? "" : esc(j.label)}</span>
    </button>`).join("");

  function showJourney(id) {
    const j = J.find((x) => x.id === id);
    $$(".g-bar", bars).forEach((b) => b.classList.toggle("on", b.dataset.id === id));
    if (j.kind === "next") {
      detail.innerHTML = `
        <div class="jd next-card">
          <div class="plus">+</div>
          <div><h3>Your team could be next</h3>
          <p>Open to Flutter developer roles and freelance app projects.</p></div>
          <a href="#contact" class="btn btn-primary" data-magnetic>Let's talk <span>→</span></a>
        </div>`;
    } else {
      detail.innerHTML = `
        <div class="jd">
          <div class="jd-main">
            <p class="mono jd-when">${esc(j.when)}</p>
            <h3>${esc(j.title)}</h3>
            <p class="jd-org">${esc(j.org)}</p>
            <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
            ${j.chips.length ? `<div class="jd-chips">${j.chips.map((c) => `<span class="mono">${esc(c)}</span>`).join("")}</div>` : ""}
          </div>
          <div class="jd-big"><b>${esc(j.big)}</b><span>${esc(j.bigLabel)}</span></div>
        </div>`;
    }
    $$("[data-magnetic]", detail).forEach(bindMagnetic);
  }
  bars.addEventListener("click", (e) => { const b = e.target.closest(".g-bar"); if (b) showJourney(b.dataset.id); });
  showJourney("gego");

  // typing label on the "next" bar
  const typer = $(".typer", bars), word = "your_company";
  let ti = 0, tdir = 1;
  (function type() {
    typer.textContent = word.slice(0, ti);
    if (reduce) { typer.textContent = word; return; }
    ti += tdir;
    let wait = 110;
    if (ti > word.length) { tdir = -1; ti = word.length; wait = 1600; }
    else if (ti < 0) { tdir = 1; ti = 0; wait = 500; }
    setTimeout(type, wait);
  })();

  /* ================= CONTACT CHAT ================= */
  const log = $("#chatLog"), foot = $("#chatFoot");
  const state = {};
  const REASONS = {
    hiring: { chip: "We're hiring", reply: "Great, I'm open to Flutter developer roles. What's your name?" },
    freelance: { chip: "Freelance app project", reply: "Nice, I take on iOS and Android projects end to end. What's your name?" },
    hi: { chip: "Just saying hi", reply: "Hey, thanks for stopping by! What should I call you?" },
  };
  const scrollLog = () => log.scrollTo({ top: log.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  function say(text, who = "bot") {
    return new Promise((res) => {
      const b = document.createElement("div");
      b.className = `msg ${who}`;
      if (who === "bot" && !reduce) {
        b.innerHTML = `<span class="typing"><i></i><i></i><i></i></span>`;
        log.appendChild(b); scrollLog();
        setTimeout(() => { b.textContent = text; scrollLog(); res(); }, 550 + Math.min(text.length * 8, 600));
      } else { b.textContent = text; log.appendChild(b); scrollLog(); res(); }
    });
  }
  function chips(list) {
    foot.innerHTML = `<div class="chips">${list.map((c, i) => c.href
      ? `<a class="chip" href="${c.href}" ${c.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(c.t)}</a>`
      : `<button class="chip" data-i="${i}">${esc(c.t)}</button>`).join("")}</div>`;
    $$("button.chip", foot).forEach((b) => b.addEventListener("click", () => list[+b.dataset.i].a()));
  }
  function ask(type, placeholder, onSubmit) {
    const field = type === "textarea"
      ? `<textarea rows="2" placeholder="${placeholder}" required></textarea>`
      : `<input type="${type}" placeholder="${placeholder}" required />`;
    foot.innerHTML = `<form class="chat-input">${field}<button class="send" aria-label="Send">↑</button></form>`;
    const f = $("form", foot), inp = f.firstElementChild;
    setTimeout(() => inp.focus({ preventScroll: true }), 50);
    if (type === "textarea") inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = inp.value.trim();
      if (!v) return;
      if (type === "email" && !/^\S+@\S+\.\S+$/.test(v)) { inp.classList.add("bad"); inp.value = ""; inp.placeholder = "That email doesn't look right. Try again"; return; }
      foot.innerHTML = "";
      say(v, "me").then(() => onSubmit(v));
    });
  }
  async function startChat() {
    log.innerHTML = ""; foot.innerHTML = "";
    Object.keys(state).forEach((k) => delete state[k]);
    await say("Hi! I'm Mithun, a Flutter developer. What brings you here?");
    chips(Object.entries(REASONS).map(([k, r]) => ({ t: r.chip, a: () => pickReason(k) })));
  }
  async function pickReason(k) {
    state.reason = k; foot.innerHTML = "";
    await say(REASONS[k].chip, "me");
    await say(REASONS[k].reply);
    ask("text", "Your name", async (name) => {
      state.name = name;
      await say(`Nice to meet you, ${name}. What's your email, so I can reply?`);
      ask("email", "you@company.com", async (email) => {
        state.email = email;
        await say(k === "hiring" ? "And a few words about the role and team?" : k === "freelance" ? "Tell me about the app: what it does, timeline, platforms…" : "Anything you'd like to say?");
        ask("textarea", "Type your message…", send);
      });
    });
  }
  async function send(message) {
    await say("Sending…");
    const fd = new FormData();
    fd.append("access_key", "5e7b78f4-647c-4d6a-8b45-5079c5d6e250");
    fd.append("subject", `[${REASONS[state.reason].chip}] Portfolio message from ${state.name}`);
    fd.append("name", state.name);
    fd.append("email", state.email);
    fd.append("reason", REASONS[state.reason].chip);
    fd.append("message", message);
    let ok = false;
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
      ok = (await res.json()).success;
    } catch {}
    if (ok) {
      await say(`Got it ✓ Thanks, ${state.name}. I'll reply to ${state.email} within a day.`);
      chips([{ t: "↓ Grab my resume", href: RESUME }, { t: "Start over", a: startChat }]);
    } else {
      await say("Hmm, that didn't go through. You can email me directly instead:");
      chips([{ t: `✉ ${EMAIL}`, href: `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(message)}` }, { t: "Try again", a: startChat }]);
    }
  }
  $("#chatRestart").addEventListener("click", startChat);
  // start the chat when it scrolls into view so the typing animation is seen
  new IntersectionObserver(([en], obs) => { if (en.isIntersecting) { startChat(); obs.disconnect(); } }, { threshold: 0.4 }).observe($("#chat"));

  /* ================= COMMAND PALETTE (Ctrl/⌘ + K) ================= */
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  $("#cmdBtn").textContent = isMac ? "⌘K" : "Ctrl K";
  const cmd = $("#cmd"), cmdInput = $("#cmdInput"), cmdList = $("#cmdList");
  const toast = (t) => { const el = document.createElement("div"); el.className = "toast mono"; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 2200); };
  const ACTIONS = [
    { t: "Go to About", g: "Navigate", a: () => go("#about") },
    { t: "Go to App Lab", g: "Navigate", a: () => go("#work") },
    { t: "Go to Stack", g: "Navigate", a: () => go("#stack") },
    { t: "Go to Journey", g: "Navigate", a: () => go("#journey") },
    { t: "Go to Contact", g: "Navigate", a: () => go("#contact") },
    ...P.map((p, i) => ({ t: `Open ${p.name}`, g: "Projects", a: () => { setProject(i); go("#work"); } })),
    { t: "Download resume", g: "Actions", a: () => window.open(RESUME, "_blank") },
    { t: "Copy email address", g: "Actions", a: () => navigator.clipboard?.writeText(EMAIL).then(() => toast("Email copied ✓")) },
    { t: "Toggle dark screens (Life Bridge)", g: "Actions", a: () => { setProject(0); themeBtn.click(); go("#work"); } },
    { t: "GitHub", g: "Links", a: () => window.open("https://github.com/mithun205", "_blank") },
    { t: "LinkedIn", g: "Links", a: () => window.open("https://www.linkedin.com/in/mithunsiva", "_blank") },
    { t: "Church CMS on Google Play", g: "Links", a: () => window.open(P[1].links.play, "_blank") },
  ];
  let sel = 0, filtered = ACTIONS;
  function drawCmd() {
    const q = cmdInput.value.toLowerCase().trim();
    filtered = ACTIONS.filter((x) => (x.t + " " + x.g).toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(filtered.length - 1, 0));
    let g = "";
    cmdList.innerHTML = filtered.map((x, i) => {
      const head = x.g !== g ? `<li class="cmd-g mono">${(g = x.g)}</li>` : "";
      return `${head}<li class="cmd-i ${i === sel ? "on" : ""}" data-i="${i}">${esc(x.t)}<span class="mono">↵</span></li>`;
    }).join("") || `<li class="cmd-g mono">No results</li>`;
    $(".cmd-i.on", cmdList)?.scrollIntoView({ block: "nearest" });
  }
  function openCmd() { cmd.hidden = false; cmdInput.value = ""; sel = 0; drawCmd(); cmdInput.focus(); }
  function closeCmd() { cmd.hidden = true; }
  function run(i) { const x = filtered[i]; if (!x) return; closeCmd(); x.a(); }
  addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); cmd.hidden ? openCmd() : closeCmd(); return; }
    if (cmd.hidden) return;
    if (e.key === "Escape") closeCmd();
    else if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % filtered.length; drawCmd(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + filtered.length) % filtered.length; drawCmd(); }
    else if (e.key === "Enter") { e.preventDefault(); run(sel); }
  });
  cmdInput.addEventListener("input", () => { sel = 0; drawCmd(); });
  cmdList.addEventListener("click", (e) => { const li = e.target.closest(".cmd-i"); if (li) run(+li.dataset.i); });
  cmd.addEventListener("click", (e) => e.target === cmd && closeCmd());
  $("#cmdBtn").addEventListener("click", openCmd);
  $("#cmdBtn2").addEventListener("click", openCmd);
})();
