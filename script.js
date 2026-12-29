/* ============================================================================
   FOREVER, MY DARLING — script.js
   A → core / router / atmosphere / opening
   B → letters / reasons
   C → memories / garden / arcade
   D → naughty / surprises / future / calendar
   E → secret room / finale / music / init
   ==========================================================================*/
(function () {
  "use strict";
  const C = window.FMD || {};
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = n => String(n).padStart(2, "0");

  /* ── persistence (safe in sandboxed frames / private mode) ── */
  const KEY = "fmd:v1";
  const store = {
    d: {},
    load() { try { this.d = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { this.d = {}; } },
    save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) {} },
    get(k, def) { return this.d[k] === undefined ? def : this.d[k]; },
    set(k, v) { this.d[k] = v; this.save(); }
  };
  store.load();

  const S = {
    view: "universe",
    letters: new Set(store.get("letters", [])),
    favs: new Set(store.get("favs", [])),
    revealed: new Set(store.get("revealed", [])),
    opened: new Set(store.get("openedGifts", [])),
    kisses: store.get("kisses", 0),
    hugs: store.get("hugs", 0),
    tends: store.get("tends", 0),
    secretTaps: 0,
    secretUnlocked: !!store.get("secretUnlocked", false),
    catchBest: store.get("catchBest", 0),
    mmBest: store.get("mmBest", 0),
    wheelSpins: store.get("wheelSpins", 0),
    quizBest: store.get("quizBest", 0),
    sound: !!store.get("sound", false),
    fadeFilter: false,
    favOnly: false,
    cat: "all"
  };

  /* ═══════════════ A · ATMOSPHERE ═══════════════ */

  /* bokeh light-field (gives the glass something to blur) */
  (function bokeh() {
    const host = $("#bokeh");
    if (!host) return;
    const tints = [["216,143,165", .55], ["244,198,212", .5], ["216,183,122", .4], ["255,246,240", .26], ["140,43,75", .6]];
    const n = window.innerWidth < 760 ? 13 : 24;
    for (let i = 0; i < n; i++) {
      const d = document.createElement("i"), size = rand(8, 62), t = pick(tints);
      d.style.width = d.style.height = size.toFixed(0) + "px";
      d.style.left = rand(-6, 99) + "%"; d.style.top = rand(-8, 99) + "%";
      d.style.background = `radial-gradient(circle at 40% 36%, rgba(255,255,255,${(t[1] * .95).toFixed(2)}), rgba(${t[0]},${t[1].toFixed(2)}) 44%, rgba(${t[0]},0) 72%)`;
      d.style.boxShadow = `0 0 ${(size * 1.2).toFixed(0)}px rgba(${t[0]},.3)`;
      d.style.opacity = rand(.22, .68).toFixed(2);
      d.style.animationDuration = rand(16, 34).toFixed(0) + "s";
      d.style.animationDelay = "-" + rand(0, 22).toFixed(0) + "s";
      host.appendChild(d);
    }
  })();

  /* petals + hearts canvas */
  const cv = $("#petals"), ctx = cv.getContext("2d");
  let W = 0, H = 0, DPR = 1, parts = [], shower = false;
  function sizeCanvas() {
    DPR = Math.min(window.devicePixelRatio || 1, window.innerWidth < 860 ? 1.6 : 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  sizeCanvas();
  const PAL = {
    petal: ["rgba(244,198,212,", "rgba(216,143,165,", "rgba(255,246,240,", "rgba(233,175,192,"],
    heart: ["rgba(244,198,212,", "rgba(216,143,165,", "rgba(255,246,240,", "rgba(216,183,122,"],
    star:  ["rgba(255,246,240,", "rgba(216,183,122,"]
  };
  function newPart(seed) {
    const kind = Math.random() < .55 ? "petal" : (Math.random() < .72 ? "heart" : "star");
    return {
      kind, x: rand(-40, W + 40), y: seed ? rand(-H, H) : rand(-90, -20),
      size: kind === "petal" ? rand(5, 11) : rand(4, 9),
      vy: kind === "petal" ? rand(.25, .7) : rand(.18, .55), vx: rand(-.25, .45),
      sway: rand(.4, 1.3), phase: rand(0, Math.PI * 2), rot: rand(0, Math.PI * 2),
      vr: rand(-.012, .012), alpha: rand(.26, .78), color: pick(PAL[kind])
    };
  }
  function syncParts() {
    const base = W < 700 ? 11 : 24;
    const n = reduced ? 7 : Math.round(shower ? base * 3.4 : base);
    while (parts.length < n) parts.push(newPart(parts.length < n - 3));
    if (parts.length > n) parts.length = n;
  }
  syncParts();
  function drawPetal(s) {
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.bezierCurveTo(s * .85, -s * .6, s * .7, -s * 1.7, 0, -s * 2.1);
    ctx.bezierCurveTo(-s * .7, -s * 1.7, -s * .85, -s * .6, 0, 0); ctx.fill();
  }
  function drawHeart(s) {
    s *= .55; ctx.beginPath(); ctx.moveTo(0, s * 1.4);
    ctx.bezierCurveTo(-s * 2.4, -s * .5, -s * .9, -s * 2.2, 0, -s * .7);
    ctx.bezierCurveTo(s * .9, -s * 2.2, s * 2.4, -s * .5, 0, s * 1.4); ctx.fill();
  }
  function drawStar(s) {
    s *= .5; ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI / 2) * i;
      ctx.lineTo(Math.cos(a) * s * 2, Math.sin(a) * s * 2);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * s * .5, Math.sin(a + Math.PI / 4) * s * .5);
    }
    ctx.closePath(); ctx.fill();
  }
  let t0 = performance.now();
  function frame(now) {
    if (document.hidden) { t0 = now; requestAnimationFrame(frame); return; }
    const dt = Math.min((now - t0) / 16.67, 2.4); t0 = now;
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.phase += .012 * dt;
      p.x += (p.vx + Math.sin(p.phase) * p.sway * .5) * dt * (shower ? 1.7 : 1);
      p.y += p.vy * dt * (shower ? 2.2 : 1);
      p.rot += p.vr * dt;
      if (p.y > H + 90 || p.x < -120 || p.x > W + 120) { Object.assign(p, newPart(false)); if (shower) p.y = rand(-160, -30); }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color + p.alpha + ")";
      if (p.kind === "petal") drawPetal(p.size); else if (p.kind === "heart") drawHeart(p.size); else drawStar(p.size);
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  window.addEventListener("resize", () => { sizeCanvas(); syncParts(); });

  /* cursor light */
  window.addEventListener("pointermove", e => {
    document.documentElement.style.setProperty("--mx", e.clientX + "px");
    document.documentElement.style.setProperty("--my", e.clientY + "px");
  }, { passive: true });

  /* toasts + flying glyphs */
  const toastBox = $("#toasts");
  function setDock(on) {
    const d = $("#musicDock");
    if (!d) return;
    d.classList.toggle("show", !!on);
    document.body.classList.toggle("dock-on", !!on);
  }
  function toast(msg, ms = 4400) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    toastBox.appendChild(t);
    const cap = window.innerWidth <= 760 ? 1 : 2;
    while (toastBox.children.length > cap) toastBox.firstElementChild.remove();
    setTimeout(() => t.remove(), ms + 1200);
  }
  function fly(glyph, x, y, opts = {}) {
    if (reduced) return;
    const s = document.createElement("span");
    s.className = opts.cls || "fly";
    s.textContent = glyph;
    if (opts.cls === "kiss-drop") {
      s.style.left = rand(6, 94) + "%"; s.style.top = rand(30, 90) + "%";
      s.style.bottom = "auto";
    } else {
      s.style.left = x + "px"; s.style.top = y + "px";
    }
    s.style.setProperty("--tx", rand(-90, 90) + "px");
    s.style.setProperty("--ty", rand(-150, -70) + "px");
    s.style.setProperty("--rot", rand(-200, 200) + "deg");
    s.style.animationDelay = (opts.delay || 0) + "s";
    (opts.host || document.body).appendChild(s);
    setTimeout(() => s.remove(), 3200);
  }
  function burstHearts(x, y, n = 6) {
    for (let i = 0; i < n; i++) fly(pick(["♥", "✿", "♡", "✦"]), x + rand(-18, 18), y + rand(-14, 14), { delay: i * .04 });
  }

  /* the room asked for in the URL, captured before the router touches it */
  const BOOT_ROOM = (() => {
    try { return new URLSearchParams(location.search).get("room"); } catch (e) { return null; }
  })();

  /* ═══════════════ ROUTER ═══════════════ */
  const ROOMS = [
    { id: "universe",  name: "Our Universe",        icon: "♡", sub: "the dashboard of us" },
    { id: "letters",   name: "Love Letters",        icon: "✉", sub: "fifteen sealed letters" },
    { id: "reasons",   name: "Reasons I Love You",  icon: "✦", sub: "one hundred of them" },
    { id: "memories",  name: "Our Memories",        icon: "📷", sub: "the photo wall" },
    { id: "garden",    name: "Love Garden",         icon: "🌹", sub: "roses, flowers, the jar" },
    { id: "arcade",    name: "Love Arcade",         icon: "🎮", sub: "five little games" },
    { id: "naughty",   name: "Naughty Corner",      icon: "💋", sub: "tasteful trouble" },
    { id: "surprises", name: "Little Surprises",    icon: "🎁", sub: "nine wrapped gifts" },
    { id: "future",    name: "Our Future",          icon: "✈", sub: "plans + the calendar" }
  ];

  const drawer = $("#drawer"), drawerList = $("#drawerList");
  ROOMS.forEach((r, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<button data-goto="${r.id}"><span class="idx">${pad(i + 1)}</span><span>${r.name}</span><span style="margin-left:auto;opacity:.5">${r.icon}</span></button>`;
    drawerList.appendChild(li);
  });
  const secretLi = document.createElement("li");
  secretLi.innerHTML = `<button id="secretNav"><span class="idx">10</span><span>Secret Room</span><span style="margin-left:auto;opacity:.5">🔑</span></button>`;
  drawerList.appendChild(secretLi);

  function show(id, opts = {}) {
    if (id === "secret") { secretAttempt(); return; }
    if (!$("#view-" + id)) return;
    $$(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + id));
    S.view = id;
    // instant jump to the top (CSS smooth scrolling would make room changes feel sluggish)
    try { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }
    catch (e) { window.scrollTo(0, 0); }
    closeDrawer();
    syncTabs(id);
    if (!opts.silent && $("#opening").classList.contains("gone")) pushRoom(id);
    if (id !== "arcade") stopCatch();
    document.querySelectorAll('[data-goto]').forEach(b => b.setAttribute("aria-current", b.dataset.goto === id ? "page" : "false"));
    if (opts.reveal !== false) {
      setTimeout(() => $$("#view-" + id + " .reveal").forEach((el, i) => setTimeout(() => el.classList.add("in"), i * 60)), 80);
    }
  }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-goto]");
    if (t) { e.preventDefault(); show(t.dataset.goto); }
  });

  /* drawer */
  function openDrawer() { drawer.classList.add("open"); $("#menuBtn").setAttribute("aria-expanded", "true"); document.body.classList.add("locked"); }
  function closeDrawer() { drawer.classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); if (!document.querySelector(".modal.open")) document.body.classList.remove("locked"); }
  $("#menuBtn").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  drawer.addEventListener("click", e => { if (e.target === drawer) closeDrawer(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeDrawer();
      closeLetter(); closeLightbox(); closeSecret(); closeFinale(); closeKiss();
    }
  });

  /* ═══════════════ OPENING ═══════════════ */
  (function stars() {
    const c = $("#starCanvas"), g = c.getContext("2d");
    let w, h, dots = [];
    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: Math.round((w * h) / 9000) }, () => ({
        x: rand(0, w), y: rand(0, h), r: rand(.4, 1.5), a: rand(.2, .9), s: rand(.004, .02), ph: rand(0, 6.3)
      }));
    }
    size(); window.addEventListener("resize", size);
    (function tick() {
      g.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.ph += d.s;
        g.beginPath(); g.arc(d.x, d.y, d.r, 0, 6.3);
        g.fillStyle = `rgba(255,246,240,${(d.a * (0.6 + 0.4 * Math.sin(d.ph))).toFixed(2)})`;
        g.fill();
      }
      if (!$("#opening").classList.contains("gone")) requestAnimationFrame(tick);
    })();
  })();

  $("#openLine1").textContent = C.opening.line1;
  $("#openLine2").textContent = C.opening.line2;
  $("#enterBtn").textContent = C.opening.button;

  function scatterPetals(n = 26) {
    const host = $("#scatter");
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.textContent = pick(["✿", "❀", "♥", "✾", "❁"]);
      s.style.cssText = `position:absolute;left:50%;top:52%;font-size:${rand(10, 24).toFixed(0)}px;color:${pick(["#F4C6D4", "#D88FA5", "#FFF6F0", "#D8B77A"])};opacity:${rand(.5, 1).toFixed(2)};transition:transform ${rand(1.2, 2.4).toFixed(2)}s cubic-bezier(.22,1,.36,1), opacity 2s ease;`;
      host.appendChild(s);
      const ang = rand(0, Math.PI * 2), dist = rand(120, Math.max(window.innerWidth, 500) * .55);
      requestAnimationFrame(() => {
        s.style.transform = `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist}px) rotate(${rand(-320, 320)}deg) scale(${rand(.6, 1.4)})`;
        s.style.opacity = "0";
      });
      setTimeout(() => s.remove(), 2600);
    }
  }

  let entered = false;
  $("#enterBtn").addEventListener("click", () => {
    if (entered) return; entered = true;
    scatterPetals(30);
    burstHearts(window.innerWidth / 2, window.innerHeight / 2, 14);
    const op = $("#opening");
    op.classList.add("leaving");
    setTimeout(() => {
      op.classList.add("gone");
      if (window.innerWidth > 760) setDock(true);
      document.body.classList.remove("locked");
      toast("Welcome home, sweetheart. Everything here is yours.");
      setTimeout(() => toast("If you get lost, the menu is top right. ♡"), 5200);
    }, reduced ? 200 : 1250);
  });

  /* ═══════════════ PERSONALISATION ═══════════════ */
  $$("[data-her]").forEach(el => { if (!el.dataset.herKeep) el.textContent = C.identity.herName; });
  $("#brandSub").textContent = "us, in glass";
  let greetIdx = 0;
  function rotateGreet() {
    greetIdx = (greetIdx + 1) % C.greetings.length;
    const g = C.greetings[greetIdx];
    const el = $("#greetTop");
    el.style.opacity = 0;
    setTimeout(() => { el.textContent = g; el.style.opacity = 1; }, 420);
    if (Math.random() < .5) {
      const m = $("#greetMain");
      m.style.opacity = .2; setTimeout(() => { m.textContent = g; m.style.opacity = 1; }, 500);
    }
  }
  setInterval(rotateGreet, 13000);
  $("#greetTop").textContent = pick(C.greetings);
  $("#greetMain").textContent = pick(C.greetings);

  /* days together */
  (function days() {
    const d = C.identity;
    const now = new Date();
    let start = new Date(now.getFullYear(), (parseInt(String(d.anniversary).slice(0, 2), 10) || 1) - 1, parseInt(String(d.anniversary).slice(3), 10) || 1);
    if (!isNaN(parseInt(d.startedYear))) start = new Date(parseInt(d.startedYear), start.getMonth(), start.getDate());
    if (start > now) start.setFullYear(start.getFullYear() - 1);
    const days = Math.max(1, Math.round((now - start) / 86400000));
    const set = () => { $("#statDays").textContent = days; $("#daysTogether").textContent = days; };
    set();
  })();

  /* dashboard tiles */
  (function tiles() {
    const host = $("#tileGrid");
    ROOMS.filter(r => r.id !== "universe").forEach(r => {
      const b = document.createElement("button");
      b.className = "tile glass reveal";
      b.dataset.goto = r.id;
      b.innerHTML = `<span class="t-icon">${r.icon}</span><span class="t-name">${r.name}</span><span class="t-sub">${r.sub}</span>`;
      host.appendChild(b);
    });
  })();

  /* ═══════════════ B · LETTERS ═══════════════ */
  const lettersGrid = $("#lettersGrid");
  C.letters.forEach((L, i) => {
    const b = document.createElement("button");
    b.className = "env reveal" + (S.letters.has(L.id) ? " opened" : "");
    b.dataset.letter = i;
    b.setAttribute("aria-label", "Letter: " + L.envelope);
    b.innerHTML = `<span class="flap"></span><span class="seal">${L.flower}</span>
      <span class="e-num">${pad(i + 1)}</span><span class="e-label">${L.envelope}</span>`;
    b.addEventListener("click", () => openLetter(i));
    lettersGrid.appendChild(b);
  });

  function openLetter(i) {
    const L = C.letters[i];
    if (!L) return;
    $("#letterTitle").textContent = L.title;
    $("#letterBody").innerHTML = L.body.map(p => `<p>${p}</p>`).join("");
    $("#letterSign").textContent = "— " + L.sign;
    const m = $("#letterModal");
    m.classList.add("open"); document.body.classList.add("locked");
    S.letters.add(L.id); store.set("letters", [...S.letters]);
    const env = lettersGrid.querySelector(`[data-letter="${i}"]`);
    if (env) env.classList.add("opened");
    updateLetterProgress();
    const r = m.getBoundingClientRect();
    burstHearts(r.width / 2 + r.left, r.top + 140, 8);
    sfx([523.25, 659.25, 783.99]);
  }
  function closeLetter() { $("#letterModal").classList.remove("open"); if (!document.querySelector(".modal.open, #secretRoom.open, #finale.open")) document.body.classList.remove("locked"); }
  $("#letterClose").addEventListener("click", closeLetter);
  $("#letterModal").addEventListener("click", e => { if (e.target.id === "letterModal") closeLetter(); });

  function updateLetterProgress() {
    const n = S.letters.size, total = C.letters.length;
    $("#lettersProgress").textContent = `${n} / ${total} opened`;
    $("#lettersMeter").style.width = (n / total * 100) + "%";
    $("#lettersHint").textContent = n === total ? "all fifteen read. you're officially loved out loud." : n === 0 ? "start with the one that matches your mood" : `${total - n} still sealed`;
    $("#statLetters").textContent = n;
  }
  updateLetterProgress();

  /* ═══════════════ REASONS ═══════════════ */
  const ALL_REASONS = [];
  C.reasonCategories.forEach((cat, ci) => cat.reasons.forEach((txt, ri) => {
    ALL_REASONS.push({ id: ci + "-" + ri, n: ALL_REASONS.length + 1, txt, cat: cat.name, icon: cat.icon });
  }));

  const reasonTabs = $("#reasonTabs");
  function buildTabs() {
    reasonTabs.innerHTML = "";
    const mk = (label, val, on) => {
      const b = document.createElement("button");
      b.className = "tab" + (on ? " active" : "");
      b.textContent = label; b.dataset.cat = val;
      b.addEventListener("click", () => { S.cat = val; S.favOnly = false; $("#reasonFav").setAttribute("aria-pressed", "false"); renderReasons(); });
      reasonTabs.appendChild(b);
    };
    mk("All 100", "all", S.cat === "all" && !S.favOnly);
    C.reasonCategories.forEach(c => mk(c.icon + " " + c.name, c.name, S.cat === c.name && !S.favOnly));
  }
  buildTabs();

  function renderReasons() {
    const grid = $("#reasonGrid");
    grid.innerHTML = "";
    let list = ALL_REASONS;
    if (S.favOnly) list = ALL_REASONS.filter(r => S.favs.has(r.id));
    else if (S.cat !== "all") list = ALL_REASONS.filter(r => r.cat === S.cat);
    if (!list.length) {
      grid.innerHTML = `<div class="card glass" style="grid-column:1/-1;text-align:center"><p class="hand" style="font-size:1.2rem">No favourites yet — tap the little heart on any card you want to keep, darling.</p></div>`;
    }
    list.forEach(r => {
      const card = document.createElement("button");
      card.className = "rcard";
      card.dataset.id = r.id;
      card.innerHTML = `
        <span class="inner">
          <span class="face front">
            <span class="n">№ ${pad(r.n)}</span>
            <span class="txt">${r.cat}</span>
            <span class="cat">tap to read</span>
            <span class="fl">${r.icon}</span>
          </span>
          <span class="face back">
            <span class="n">№ ${pad(r.n)} · ${r.cat}</span>
            <span class="txt-small">${r.txt}</span>
          </span>
        </span>`;
      const fav = document.createElement("span");
      fav.className = "fav-btn" + (S.favs.has(r.id) ? " on" : "");
      fav.innerHTML = "♥"; fav.setAttribute("role", "button"); fav.title = "Save this reason";
      fav.addEventListener("click", e => {
        e.stopPropagation();
        if (S.favs.has(r.id)) S.favs.delete(r.id); else S.favs.add(r.id);
        store.set("favs", [...S.favs]); fav.classList.toggle("on");
        $("#favCount").textContent = S.favs.size; $("#statFavs").textContent = S.favs.size;
        sfx([880, 1046.5]);
      });
      card.appendChild(fav);
      card.addEventListener("click", () => {
        card.classList.toggle("flipped");
        if (card.classList.contains("flipped")) {
          S.revealed.add(r.id); store.set("revealed", [...S.revealed]);
          const rect = card.getBoundingClientRect();
          burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 3);
          updateReasonProgress();
        }
      });
      if (S.revealed.has(r.id)) card.classList.add("flipped");
      grid.appendChild(card);
    });
    updateReasonProgress();
  }
  function updateReasonProgress() {
    const n = S.revealed.size, total = ALL_REASONS.length;
    $("#reasonProgress").textContent = `${n} / ${total} revealed`;
    $("#reasonMeter").style.width = (n / total * 100) + "%";
    $("#reasonPct").textContent = Math.round(n / total * 100) + "%";
  }
  renderReasons();
  $("#favCount").textContent = S.favs.size;

  $("#reasonFav").addEventListener("click", () => {
    S.favOnly = !S.favOnly; S.cat = "all";
    $("#reasonFav").setAttribute("aria-pressed", String(S.favOnly));
    buildTabs(); renderReasons();
  });
  function randomReason() {
    const r = pick(ALL_REASONS);
    $("#reasonSpotlight").textContent = `“${r.txt}”`;
    toast(pick(["Reason №", "reason number "]) + r.n + ", meri jaan. ♡");
  }
  $("#reasonRandom").addEventListener("click", randomReason);
  $("#reasonReroll").addEventListener("click", randomReason);
  $("#todayReroll").addEventListener("click", () => { $("#todayReason").textContent = "“" + pick(ALL_REASONS).txt + "”"; });
  $("#todayReason").textContent = "“" + pick(ALL_REASONS).txt + "”";
  $("#statFavs").textContent = S.favs.size;

  /* hero random */
  $("#heroRandom").addEventListener("click", () => {
    const r = pick(ALL_REASONS);
    toast("“" + r.txt + "”");
    const rect = $("#heroRandom").getBoundingClientRect();
    burstHearts(rect.left + rect.width / 2, rect.top, 8);
  });

  /* ═══════════════ C · MEMORIES ═══════════════ */
  (function memories() {
    const host = $("#masonry");
    C.memories.forEach((m, i) => {
      const fig = document.createElement("figure");
      fig.className = "polaroid reveal";
      fig.style.setProperty("--tilt", rand(-1.6, 1.6).toFixed(2) + "deg");
      fig.tabIndex = 0;
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", "Open photograph: " + m.title);
      fig.innerHTML = `<img src="${m.img}" alt="${m.title}" loading="lazy" decoding="async" />
        <figcaption class="p-meta">
          <span class="p-title">${m.title}</span>
          <span class="p-date">${m.date}</span>
          <span class="p-cap">${m.caption}</span>
        </figcaption>`;
      const open = () => {
        $("#lbImg").src = m.img; $("#lbImg").alt = m.title;
        $("#lbCap").textContent = m.title + " — " + m.caption;
        $("#lightbox").classList.add("open"); document.body.classList.add("locked");
      };
      fig.addEventListener("click", open);
      fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      host.appendChild(fig);
    });
  })();
  function closeLightbox() { $("#lightbox").classList.remove("open"); if (!document.querySelector(".modal.open, #secretRoom.open, #finale.open")) document.body.classList.remove("locked"); }
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });

  /* ═══════════════ GARDEN · ROSE ═══════════════ */
  let roseUid = 0;
  function buildRose(host) {
    const NS = "http://www.w3.org/2000/svg";
    const id = "rose" + (++roseUid);
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "-112 -124 224 248");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "A rose that blooms when you touch it");
    const defs = document.createElementNS(NS, "defs");

    const LAYERS = [
      { n: 6, len: 74, w: .68, off: 4,  s: ["#A84964", "#F6CEDA", "#8C2B4B"] },
      { n: 6, len: 64, w: .66, off: 34, s: ["#98395A", "#EFB4C6", "#772242"] },
      { n: 6, len: 54, w: .63, off: 12, s: ["#8C2B4B", "#E2A2B6", "#5F1830"] },
      { n: 5, len: 43, w: .61, off: 44, s: ["#731F3C", "#CE8398", "#4E1229"] },
      { n: 5, len: 32, w: .58, off: 18, s: ["#5C1730", "#AE6079", "#3E0D22"] },
      { n: 4, len: 22, w: .56, off: 40, s: ["#4A1226", "#8C2B4B", "#2B0917"] }
    ];
    LAYERS.forEach((L, i) => {
      const g = document.createElementNS(NS, "linearGradient");
      g.setAttribute("id", `${id}g${i}`);
      g.setAttribute("x1", ".06"); g.setAttribute("y1", "1");
      g.setAttribute("x2", ".94"); g.setAttribute("y2", ".05");
      [[0, L.s[0]], [.44, L.s[1]], [1, L.s[2]]].forEach(([o, c]) => {
        const st = document.createElementNS(NS, "stop");
        st.setAttribute("offset", (o * 100) + "%"); st.setAttribute("stop-color", c); g.appendChild(st);
      });
      defs.appendChild(g);
    });
    const core = document.createElementNS(NS, "radialGradient");
    core.setAttribute("id", `${id}core`);
    const c1 = document.createElementNS(NS, "stop"); c1.setAttribute("offset", "0%"); c1.setAttribute("stop-color", "#4A1226");
    const c2 = document.createElementNS(NS, "stop"); c2.setAttribute("offset", "100%"); c2.setAttribute("stop-color", "#8C2B4B");
    core.append(c1, c2); defs.appendChild(core);
    const leafG = document.createElementNS(NS, "linearGradient");
    leafG.setAttribute("id", `${id}leaf`);
    leafG.setAttribute("x1", "0"); leafG.setAttribute("y1", "1"); leafG.setAttribute("x2", "1"); leafG.setAttribute("y2", "0");
    const l1 = document.createElementNS(NS, "stop"); l1.setAttribute("offset", "0%"); l1.setAttribute("stop-color", "#280A17");
    const l2 = document.createElementNS(NS, "stop"); l2.setAttribute("offset", "100%"); l2.setAttribute("stop-color", "#7D2647");
    leafG.append(l1, l2); defs.appendChild(leafG);
    const soft = document.createElementNS(NS, "filter");
    soft.setAttribute("id", `${id}soft`);
    soft.setAttribute("x", "-60%"); soft.setAttribute("y", "-60%"); soft.setAttribute("width", "220%"); soft.setAttribute("height", "220%");
    const blur = document.createElementNS(NS, "feGaussianBlur"); blur.setAttribute("stdDeviation", "9");
    soft.appendChild(blur); defs.appendChild(soft);
    const back = document.createElementNS(NS, "filter");
    back.setAttribute("id", `${id}back`);
    back.setAttribute("x", "-40%"); back.setAttribute("y", "-40%"); back.setAttribute("width", "180%"); back.setAttribute("height", "180%");
    const bb = document.createElementNS(NS, "feGaussianBlur"); bb.setAttribute("stdDeviation", "1.6");
    back.appendChild(bb); defs.appendChild(back);
    svg.appendChild(defs);

    const stem = document.createElementNS(NS, "path");
    stem.setAttribute("d", "M0 8 C 4 40 2 70 -4 104");
    stem.setAttribute("stroke", "#6B2540"); stem.setAttribute("stroke-width", "5");
    stem.setAttribute("stroke-linecap", "round"); stem.setAttribute("fill", "none");
    svg.appendChild(stem);
    const leaf = (x, y, rot, sc) => {
      const el = document.createElementNS(NS, "path");
      el.setAttribute("d", "M0 0 C 18 -14 44 -13 58 0 C 44 14 18 15 0 0 Z");
      el.setAttribute("fill", `url(#${id}leaf)`);
      el.setAttribute("stroke", "rgba(216,183,122,.30)"); el.setAttribute("stroke-width", ".9");
      const vein = document.createElementNS(NS, "path");
      vein.setAttribute("d", "M4 0 L54 0"); vein.setAttribute("stroke", "rgba(216,183,122,.28)"); vein.setAttribute("stroke-width", ".9");
      el.appendChild(vein);
      el.setAttribute("transform", `translate(${x} ${y}) rotate(${rot}) scale(${sc})`);
      return el;
    };
    svg.appendChild(leaf(-2, 54, 160, .78));
    svg.appendChild(leaf(-2, 76, 24, .66));

    const bloom = document.createElementNS(NS, "g");
    bloom.setAttribute("transform", `rotate(${rand(-22, 22).toFixed(1)})`);
    const petalPath = (L, Wd) =>
      `M0 0 C ${-Wd * .58} ${-L * .30} ${-Wd * .66} ${-L * .82} ${-Wd * .09} ${-L}
       C ${Wd * .56} ${-L * .86} ${Wd * .60} ${-L * .34} 0 0 Z`;

    const ringEl = document.createElementNS(NS, "g");
    ringEl.setAttribute("filter", `url(#${id}back)`);
    for (let k = 0; k < 7; k++) {
      const o = document.createElementNS(NS, "g");
      o.setAttribute("transform", `rotate(${(360 / 7) * k + rand(0, 12)})`);
      const inn = document.createElementNS(NS, "g"); inn.classList.add("petal");
      const len = 80 * rand(.9, 1.08);
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", petalPath(len, len * .72));
      p.setAttribute("fill", "#7E2643"); p.setAttribute("opacity", ".6");
      inn.appendChild(p); o.appendChild(inn); ringEl.appendChild(o);
    }
    bloom.appendChild(ringEl);

    LAYERS.forEach((L, i) => {
      for (let k = 0; k < L.n; k++) {
        const angle = L.off + (360 / L.n) * k + rand(-5, 5);
        const len = L.len * rand(.94, 1.06), Wd = len * L.w;
        const outer = document.createElementNS(NS, "g");
        outer.setAttribute("transform", `rotate(${angle.toFixed(2)})`);
        const inner = document.createElementNS(NS, "g");
        inner.classList.add("petal");
        inner.style.setProperty("--d", (i * .1 + rand(0, .07)).toFixed(2) + "s");
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", petalPath(len, Wd));
        p.setAttribute("fill", `url(#${id}g${i})`);
        p.setAttribute("stroke", "rgba(30,8,20,.34)"); p.setAttribute("stroke-width", ".85");
        const curl = document.createElementNS(NS, "path");
        curl.setAttribute("d", petalPath(len * .68, Wd * .6));
        curl.setAttribute("fill", "none"); curl.setAttribute("stroke", "rgba(255,255,255,.17)"); curl.setAttribute("stroke-width", "1.1");
        inner.append(p, curl); outer.appendChild(inner); bloom.appendChild(outer);
      }
    });
    const coreC = document.createElementNS(NS, "circle");
    coreC.setAttribute("r", "14"); coreC.setAttribute("fill", `url(#${id}core)`);
    bloom.appendChild(coreC);
    for (let i = 0; i < 3; i++) {
      const t = document.createElementNS(NS, "path");
      t.setAttribute("d", petalPath(11, 7)); t.setAttribute("fill", "#5C1730");
      t.setAttribute("stroke", "rgba(255,246,240,.16)"); t.setAttribute("stroke-width", ".7");
      t.setAttribute("transform", `rotate(${i * 118 + 20}) translate(0 -4)`);
      bloom.appendChild(t);
    }
    const light = document.createElementNS(NS, "ellipse");
    light.setAttribute("cx", "-26"); light.setAttribute("cy", "-34");
    light.setAttribute("rx", "34"); light.setAttribute("ry", "24");
    light.setAttribute("fill", "rgba(255,246,240,.16)"); light.setAttribute("filter", `url(#${id}soft)`);
    bloom.appendChild(light);
    svg.appendChild(bloom);
    host.appendChild(svg);
    return svg;
  }

  const roseStage = $("#roseStage");
  const roseSvg = buildRose(roseStage);
  const ROSE_LINES = [
    "in every version of my life, some part of me is looking for you.",
    "you are my favourite person to be soft with, my love.",
    "I would grow an entire garden just to watch you pick one flower.",
    "this one bloomed because you asked it to. that is how I work too.",
    "rasmalai — you deserve roses on a Tuesday, not just anniversaries.",
    "the reason it opens slowly is that I want you to stay a little longer.",
    "still blooming. still yours. still not over you."
  ];
  let roseStep = 0;
  function bloom() {
    roseSvg.classList.add("bloomed");
    roseStep = (roseStep + 1) % ROSE_LINES.length;
    $("#roseCaption").textContent = ROSE_LINES[roseStep];
    const r = roseStage.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + r.height / 2, 7);
    sfx([523.25, 659.25, 783.99, 1046.5]);
  }
  roseSvg.addEventListener("click", bloom);
  roseSvg.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bloom(); } });
  roseSvg.tabIndex = 0;
  setTimeout(() => roseSvg.classList.add("bloomed"), 1500);

  /* garden of compliments */
  (function flowers() {
    const host = $("#flowerGrid");
    C.garden.flowers.forEach(f => {
      const b = document.createElement("button");
      b.className = "flower";
      b.style.setProperty("--hue", f.hue);
      b.innerHTML = `<span class="g">${f.glyph}</span><span class="nm">${f.name}</span>`;
      b.addEventListener("click", () => {
        $("#complimentBox").innerHTML = `<span class="cb-t">${f.name} · ${f.feeling}</span><span class="cb-x">${f.compliment}</span>`;
        const r = b.getBoundingClientRect();
        burstHearts(r.left + r.width / 2, r.top, 5);
        sfx([698.46, 880]);
      });
      host.appendChild(b);
    });
  })();

  /* the love jar */
  (function jar() {
    const g = $("#jarHearts");
    const NS = "http://www.w3.org/2000/svg";
    for (let i = 0; i < 24; i++) {
      const x = rand(74, 146), y = rand(118, 248), sc = rand(.55, 1.2);
      const wrap = document.createElementNS(NS, "g");
      wrap.setAttribute("transform", `translate(${x} ${y})`);
      const inner = document.createElementNS(NS, "g");
      inner.style.animation = `jarFloat ${rand(4.5, 9).toFixed(1)}s ease-in-out ${-rand(0, 4).toFixed(1)}s infinite`;
      const h = document.createElementNS(NS, "path");
      h.setAttribute("d", "M0 7 C -10 -1 -8 -10 0 -5.5 C 8 -10 10 -1 0 7 Z");
      h.setAttribute("fill", "url(#heartGlow)");
      h.setAttribute("opacity", rand(.55, 1).toFixed(2));
      h.setAttribute("transform", `scale(${sc})`);
      inner.appendChild(h); wrap.appendChild(inner); g.appendChild(wrap);
    }
    const style = document.createElement("style");
    style.textContent = "@keyframes jarFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}";
    document.head.appendChild(style);
  })();
  let lastJar = -1;
  $("#jarBtn").addEventListener("click", e => {
    let i = Math.floor(Math.random() * C.jarMessages.length);
    if (i === lastJar) i = (i + 1) % C.jarMessages.length;
    lastJar = i;
    $("#jarNote").innerHTML = `<span class="cb-t">from the jar</span><span class="cb-x">${C.jarMessages[i]}</span>`;
    const r = $("#jarBtn").getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + r.height / 2, 8);
    sfx([783.99, 987.77, 1174.66]);
  });

  /* eternal rose */
  $("#eternalBody").textContent = C.garden.eternal.body;
  $("#eternalTitle").textContent = C.garden.eternal.title;
  $("#eternalKicker").textContent = "the eternal rose";
  function tendLabel() { $("#eternalTends").textContent = "tended " + S.tends + " times"; }
  tendLabel();
  $("#eternalBtn").addEventListener("click", e => {
    S.tends++; store.set("tends", S.tends); tendLabel();
    const r = e.currentTarget.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + r.height / 2, 9);
    if (S.tends % 5 === 0) toast(pick([
      "It doesn't wilt, baby. Neither do I.",
      "Still here. Still yours. Still not going anywhere.",
      "You've tended this " + S.tends + " times. It's never once considered leaving."
    ]));
    sfx([659.25, 783.99]);
  });

  /* ═══════════════ ARCADE ═══════════════ */
  const ARCADE = [
    { id: "catch", icon: "💗", name: "Catch the Hearts", desc: "Thirty seconds. Falling hearts. Roses worth three.", best: () => "best " + S.catchBest },
    { id: "find",  icon: "🔍", name: "Find My Favourite Girl", desc: "Twelve cards, one of them is you. Five tries.", best: () => "classic" },
    { id: "quiz",  icon: "❓", name: "The Love Quiz", desc: "Eight questions about us. All correct answers are sweet.", best: () => "best " + S.quizBest + "/8" },
    { id: "match", icon: "🃏", name: "Memory Matching", desc: "Sixteen cards, eight pairs, one very smug winner.", best: () => S.mmBest ? "best " + S.mmBest + " moves" : "unplayed" },
    { id: "wheel", icon: "🎡", name: "Wheel of Affection", desc: "Eight prizes. Spin as often as you like — I'm not counting. (I'm counting.)", best: () => S.wheelSpins + " spins" }
  ];
  (function arcadeCards() {
    const host = $("#arcadeCards");
    ARCADE.forEach(g => {
      const b = document.createElement("button");
      b.className = "game-card glass reveal";
      b.dataset.game = g.id;
      b.innerHTML = `<span class="g-icon">${g.icon}</span><span class="g-name">${g.name}</span>
        <span class="g-desc">${g.desc}</span><span class="g-best">${g.best()}</span>`;
      b.addEventListener("click", () => openGame(g.id));
      host.appendChild(b);
    });
  })();
  function openGame(id) {
    $$(".game-stage").forEach(s => s.classList.remove("active"));
    const stage = $("#game-" + id);
    if (stage) { stage.classList.add("active"); stage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" }); }
    if (id === "catch") resetCatch();
    if (id === "find") resetFind();
    if (id === "quiz") resetQuiz();
    if (id === "match") resetMatch();
    if (id === "wheel") buildWheel();
  }
  $$("[data-close-game]").forEach(b => b.addEventListener("click", () => {
    $$(".game-stage").forEach(s => s.classList.remove("active"));
    stopCatch();
    $("#arcadeCards").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  }));

  /* ── game 1 · catch the hearts ── */
  const catchArea = $("#catchArea");
  let catchRAF = null, catchTimer = null, catchScore = 0, catchLeft = 30, catchItems = [], catchRunning = false;
  function stopCatch() {
    catchRunning = false;
    if (catchRAF) cancelAnimationFrame(catchRAF), catchRAF = null;
    if (catchTimer) clearInterval(catchTimer), catchTimer = null;
  }
  function resetCatch() {
    stopCatch();
    catchArea.innerHTML = "";
    catchScore = 0; catchLeft = 30;
    $("#catchScore").textContent = "0"; $("#catchTime").textContent = "30";
    $("#catchBest").textContent = S.catchBest;
    $("#catchMsg").textContent = "";
  }
  function spawnCatch() {
    const el = document.createElement("div");
    el.className = "catch-item";
    const kind = Math.random() < .14 ? "flower" : (Math.random() < .18 ? "star" : "heart");
    el.textContent = kind === "flower" ? "🌹" : kind === "star" ? "✦" : "♥";
    el.style.color = kind === "star" ? "#D8B77A" : kind === "flower" ? "#F4C6D4" : "#FF8FA9";
    const r = catchArea.getBoundingClientRect();
    const item = { el, x: rand(30, r.width - 30), y: -24, vy: rand(1.6, 2.9), vx: rand(-.5, .5), val: kind === "flower" ? 3 : kind === "star" ? -1 : 1, dead: false, kind };
    el.style.left = item.x + "px"; el.style.top = item.y + "px";
    el.addEventListener("pointerdown", ev => {
      ev.stopPropagation();
      if (item.dead) return;
      item.dead = true; el.classList.add("hit");
      catchScore = Math.max(0, catchScore + item.val);
      $("#catchScore").textContent = catchScore;
      const br = el.getBoundingClientRect();
      fly(item.kind === "star" ? "✦" : "♥", br.left + br.width / 2, br.top, {});
      setTimeout(() => el.remove(), 340);
    });
    catchArea.appendChild(el);
    catchItems.push(item);
  }
  let catchLastT = 0, catchAcc = 0;
  function catchLoop(now) {
    if (!catchRunning) return;
    const dt = Math.min((now - (catchLastT || now)) / 1000, .05);
    catchLastT = now;
    const r = catchArea.getBoundingClientRect();
    for (let i = catchItems.length - 1; i >= 0; i--) {
      const it = catchItems[i];
      if (it.dead) { catchItems.splice(i, 1); continue; }
      it.y += it.vy * 60 * dt;
      it.x += it.vx * 60 * dt;
      it.el.style.left = it.x + "px"; it.el.style.top = it.y + "px";
      if (it.y > r.height + 30) { it.el.remove(); catchItems.splice(i, 1); }
    }
    catchAcc += dt * 4.2;                 // ~4 hearts per second
    while (catchAcc >= 1) { spawnCatch(); catchAcc -= 1; }
    catchRAF = requestAnimationFrame(catchLoop);
  }
  $("#catchStart").addEventListener("click", () => {
    resetCatch(); catchRunning = true; catchLastT = 0; catchAcc = 0;
    $("#catchMsg").textContent = "go on then — catch them, pretty girl.";
    catchTimer = setInterval(() => {
      catchLeft--; $("#catchTime").textContent = catchLeft;
      if (catchLeft <= 0) {
        stopCatch();
        catchItems.forEach(i => i.el.remove()); catchItems = [];
        if (catchScore > S.catchBest) { S.catchBest = catchScore; store.set("catchBest", catchScore); }
        $("#catchBest").textContent = S.catchBest;
        $("#catchMsg").textContent = `Caught ${catchScore} hearts. ${catchScore > 24 ? "You're absurdly good at this, meri jaan." : catchScore > 12 ? "Solid. I'll take the credit for the practice." : "Try again — the hearts run away when you're too pretty."}`;
        toast(pick(["Every heart you caught was already yours, baby.", "Caught " + catchScore + ". I'd have caught zero, I was watching you."]));
        sfx([659.25, 880, 1046.5]);
      }
    }, 1000);
    catchRAF = requestAnimationFrame(catchLoop);
  });

  /* ── game 2 · find my favourite girl ── */
  const FIND_GLYPHS = ["🌸", "🌷", "🌼", "🌺", "💮", "🪷", "🌻", "❀", "✿", "❁", "🌹", "💐"];
  let findPos = 0, findTries = 0, findWins = store.get("findWins", 0), findDone = false;
  function resetFind() {
    const grid = $("#findGrid");
    grid.innerHTML = ""; findTries = 0; findDone = false;
    findPos = Math.floor(Math.random() * 12);
    $("#findTries").textContent = "0";
    $("#findWins").textContent = findWins;
    $("#findHint").textContent = C.arcade.find.hintNew;
    FIND_GLYPHS.forEach((gl, i) => {
      const b = document.createElement("button");
      b.className = "find-card";
      b.textContent = gl;
      b.setAttribute("aria-label", "Card " + (i + 1));
      b.addEventListener("click", () => {
        if (findDone) return;
        findTries++; $("#findTries").textContent = findTries;
        if (i === findPos) {
          findDone = true; findWins++; store.set("findWins", findWins);
          b.classList.add("reveal-her"); b.textContent = "💖";
          $("#findWins").textContent = findWins;
          $("#findHint").textContent = C.arcade.find.win;
          const r = b.getBoundingClientRect();
          burstHearts(r.left + r.width / 2, r.top, 12);
          toast("Found you. Always find you, sweetheart.");
          sfx([783.99, 987.77, 1174.66]);
        } else {
          b.classList.add("miss");
          $("#findHint").textContent = pick(C.arcade.find.wrong);
          if (findTries >= 5) {
            findDone = true;
            $("#findGrid").children[findPos].classList.add("reveal-her");
            $("#findGrid").children[findPos].textContent = "💖";
            $("#findHint").textContent = "There she is — card " + (findPos + 1) + ". You'd have found her with your eyes closed, honestly.";
          }
        }
      });
      grid.appendChild(b);
    });
  }
  $("#findReset").addEventListener("click", resetFind);
  $("#findWins").textContent = findWins;

  /* ── game 3 · love quiz ── */
  let quizIdx = 0, quizScore = 0, quizLocked = false;
  function resetQuiz() { quizIdx = 0; quizScore = 0; quizLocked = false; renderQuiz(); }
  function renderQuiz() {
    const qs = C.arcade.quiz;
    $("#quizIdx").textContent = Math.min(quizIdx + 1, qs.length);
    $("#quizScore").textContent = quizScore;
    const box = $("#quizOpts");
    box.innerHTML = "";
    if (quizIdx >= qs.length) {
      $("#quizQ").textContent = quizScore >= qs.length - 1 ? "Perfect. You know us better than I do." : "All done, my love.";
      $("#quizFb").textContent = `${quizScore} / ${qs.length} — ${quizScore >= qs.length - 1 ? "and honestly, I'd have answered the same way." : "some answers were secretly all correct. You still win."}`;
      if (quizScore > S.quizBest) { S.quizBest = quizScore; store.set("quizBest", quizScore); }
      box.innerHTML = `<button class="quiz-opt" id="quizAgain">Play again ↻</button>`;
      $("#quizAgain").addEventListener("click", resetQuiz);
      return;
    }
    const q = qs[quizIdx];
    $("#quizQ").textContent = q.q;
    $("#quizFb").textContent = "Answer honestly. There are no wrong answers, only revealing ones.";
    q.a.forEach((opt, oi) => {
      const b = document.createElement("button");
      b.className = "quiz-opt"; b.textContent = opt;
      b.addEventListener("click", () => {
        if (quizLocked) return;
        quizLocked = true;
        const btns = Array.from(box.children);
        btns.forEach((el, k) => {
          el.disabled = true;
          if (k === q.correct) el.classList.add("correct");
          else if (k === oi) el.classList.add("wrong");
        });
        if (oi === q.correct) { quizScore++; $("#quizScore").textContent = quizScore; }
        $("#quizFb").textContent = q.right;
        sfx(oi === q.correct ? [880, 1046.5] : [523.25, 659.25]);
        setTimeout(() => { quizIdx++; quizLocked = false; renderQuiz(); }, 1500);
      });
      box.appendChild(b);
    });
  }
  $("#quizRestart").addEventListener("click", resetQuiz);

  /* ── game 4 · memory matching ── */
  const MM_GLYPHS = ["🌹", "💋", "♡", "✿", "🌙", "✨", "🕊", "💌"];
  let mmDeck = [], mmFirst = null, mmMoves = 0, mmDone = 0, mmLock = false;
  function resetMatch() {
    const grid = $("#mmGrid");
    grid.innerHTML = ""; mmMoves = 0; mmDone = 0; mmFirst = null; mmLock = false;
    $("#mmMoves").textContent = "0"; $("#mmPairs").textContent = "0";
    $("#mmBest").textContent = S.mmBest ? "best " + S.mmBest + " moves" : "—";
    mmDeck = shuffle([...MM_GLYPHS, ...MM_GLYPHS]);
    mmDeck.forEach((gl, i) => {
      const b = document.createElement("button");
      b.className = "mm-card"; b.dataset.gl = gl;
      b.innerHTML = `<span class="mm-inner"><span class="mm-face front">✧</span><span class="mm-face back">${gl}</span></span>`;
      b.addEventListener("click", () => {
        if (mmLock || b.classList.contains("up") || b.classList.contains("done")) return;
        b.classList.add("up");
        sfx([880]);
        if (!mmFirst) { mmFirst = b; return; }
        mmMoves++; $("#mmMoves").textContent = mmMoves;
        if (mmFirst.dataset.gl === b.dataset.gl) {
          mmFirst.classList.add("done"); b.classList.add("done");
          mmFirst = null; mmDone++; $("#mmPairs").textContent = mmDone;
          sfx([783.99, 1046.5]);
          if (mmDone === MM_GLYPHS.length) {
            if (!S.mmBest || mmMoves < S.mmBest) { S.mmBest = mmMoves; store.set("mmBest", mmMoves); }
            $("#mmBest").textContent = "best " + S.mmBest + " moves";
            toast(`All eight pairs in ${mmMoves} moves. ${mmMoves <= 14 ? "Suspiciously good, baby." : "Slow and thorough. Very you."}`);
            burstHearts(window.innerWidth / 2, window.innerHeight / 2, 14);
          }
        } else {
          mmLock = true;
          const a = mmFirst, c = b;
          setTimeout(() => { a.classList.remove("up"); c.classList.remove("up"); mmFirst = null; mmLock = false; }, 760);
        }
      });
      grid.appendChild(b);
    });
  }
  $("#mmReset").addEventListener("click", resetMatch);

  /* ── game 5 · wheel ── */
  let wheelRot = 0, wheeling = false;
  function buildWheel() {
    const labels = $("#wheelLabels");
    labels.innerHTML = "";
    const n = C.arcade.wheel.length;
    C.arcade.wheel.forEach((w, i) => {
      const sp = document.createElement("span");
      const mid = (360 / n) * i + (360 / n) / 2;
      sp.textContent = w.label;
      sp.style.transform = `rotate(${mid}deg)`;
      labels.appendChild(sp);
    });
    $("#wheelSpins").textContent = S.wheelSpins;
  }
  $("#wheelSpin").addEventListener("click", () => {
    if (wheeling) return;
    wheeling = true;
    const n = C.arcade.wheel.length;
    const idx = Math.floor(Math.random() * n);
    const seg = 360 / n;
    const target = 360 * 5 + (360 - (idx * seg + seg / 2));
    wheelRot += target;
    $("#wheel").style.transform = `rotate(${wheelRot}deg)`;
    $("#wheelResult").textContent = "…";
    S.wheelSpins++; store.set("wheelSpins", S.wheelSpins);
    $("#wheelSpins").textContent = S.wheelSpins;
    setTimeout(() => {
      wheeling = false;
      $("#wheelResult").textContent = C.arcade.wheel[idx].label + " — " + C.arcade.wheel[idx].reply;
      toast(pick(["You won. You always win here.", "Prize delivered, princess.", "Another spin? Greedy. I love it."]));
      sfx([659.25, 880, 1174.66]);
    }, reduced ? 300 : 5700);
  });

  /* ═══════════════ D · NAUGHTY CORNER ═══════════════ */
  const N = C.naughty;
  function blush(el) { el.classList.remove("blushing"); void el.offsetWidth; el.classList.add("blushing"); }
  $("#naughtyBtn").addEventListener("click", e => {
    $("#naughtyOut").textContent = pick(N.compliments);
    blush(e.currentTarget.closest(".ncard"));
    const r = e.currentTarget.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top, 6);
    sfx([659.25, 880]);
  });
  $("#teaseBtn").addEventListener("click", e => { $("#teaseOut").textContent = pick(N.teases); blush(e.currentTarget.closest(".ncard")); });

  function kissLabel() {
    $("#kissCount").textContent = S.kisses;
    $("#kissMsg").textContent = S.kisses === 0
      ? "Not one kiss yet. That's a scandal."
      : S.kisses < 5 ? "A modest start. I expected greed."
      : S.kisses < 20 ? "This is becoming a collection, princess."
      : S.kisses < 60 ? "You're insatiable. I'm not complaining."
      : "Okay, we're going to need a bigger counter.";
  }
  kissLabel();
  function kissRain(n = 10) {
    const host = $("#kissRain");
    for (let i = 0; i < n; i++) fly(pick(["💋", "♥", "✿", "♡"]), 0, 0, { cls: "kiss-drop", delay: i * .06, host });
  }
  $("#kissGive").addEventListener("click", e => {
    S.kisses++; store.set("kisses", S.kisses); kissLabel();
    $("#statKisses").textContent = S.kisses;
    blush($("#kissCard"));
    kissRain(9);
    const r = e.currentTarget.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top, 8);
    toast(pick(["Mwah. One for your forehead, baby.", "A kiss with feelings in it. Dangerous.", "Saved one for later — it's in the jar.", "Kisses are free today. Take six."]));
    sfx([880, 1046.5]);
  });
  $("#statKisses").textContent = S.kisses;

  $("#hugBtn").addEventListener("click", e => {
    S.hugs++; store.set("hugs", S.hugs);
    $("#hugMsg").textContent = pick([
      "The long one. The one where neither of us moves first.",
      "Held a second longer than necessary, and then another one.",
      "Forehead to shoulder. Nothing required of you.",
      "Arms around you, chin on your head, phone face-down.",
      "You're hugged. Partially. The rest is pending."
    ]);
    blush(e.currentTarget.closest(".ncard"));
    const r = e.currentTarget.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top, 10);
  });

  $("#attentionBtn").addEventListener("click", e => {
    $("#attentionOut").textContent = pick([
      "Noted. Loudly. I'm on my way in spirit and in traffic.",
      "You have my full attention. I've put the phone down and everything.",
      "Say it again but slower so I can enjoy being needed.",
      "Attention granted. Unlimited. No appointment required."
    ]);
    kissRain(14);
    blush(e.currentTarget.closest(".ncard"));
    sfx([698.46, 880, 1046.5]);
  });
  $("#comeBtn").addEventListener("click", e => {
    $("#attentionOut").textContent = pick([
      "Coming. Well — metaphorically. Emotionally I'm already there.",
      "You say 'come here' and my whole nervous system files a flight plan.",
      "On my way, darling. Save my seat. Save my face a spot.",
      "Already there. Been there. Never left."
    ]);
    blush(e.currentTarget.closest(".ncard"));
    const r = e.currentTarget.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top, 7);
  });

  (function miss() {
    const lab = $("#missLabels");
    N.missScale.forEach(s => { const el = document.createElement("span"); el.textContent = s; lab.appendChild(el); });
    const range = $("#missRange");
    const update = () => {
      const i = clamp(parseInt(range.value, 10), 0, N.missScale.length - 1);
      $("#missOut").textContent = N.missReplies[i];
    };
    range.addEventListener("input", update);
    update();
  })();

  $("#challengeBtn").addEventListener("click", e => { $("#challengeOut").textContent = pick(N.challenges); blush(e.currentTarget.closest(".ncard")); });
  $("#questionBtn").addEventListener("click", e => { $("#questionOut").textContent = pick(N.questions); blush(e.currentTarget.closest(".ncard")); });

  /* ═══════════════ LITTLE SURPRISES ═══════════════ */
  (function gifts() {
    const host = $("#giftGrid");
    C.surprises.forEach((g, i) => {
      const b = document.createElement("button");
      b.className = "gift glass reveal" + (S.opened.has(i) ? " open" : "");
      b.innerHTML = `<span class="g-glyph">${g.glyph}</span>
        <span class="g-title">${g.title}</span>
        <span class="g-text">${g.text}</span>
        <span class="kicker">${S.opened.has(i) ? "opened" : "tap to unwrap"}</span>`;
      b.addEventListener("click", e => {
        b.classList.toggle("open");
        const open = b.classList.contains("open");
        b.querySelector(".kicker").textContent = open ? "opened" : "tap to unwrap";
        if (open && !S.opened.has(i)) {
          S.opened.add(i); store.set("openedGifts", [...S.opened]);
          const r = b.getBoundingClientRect();
          burstHearts(r.left + r.width / 2, r.top + 30, 6);
          sfx([783.99, 987.77]);
        }
      });
      host.appendChild(b);
    });
  })();

  /* ═══════════════ FUTURE + CALENDAR ═══════════════ */
  (function timeline() {
    const host = $("#timeline");
    C.future.forEach((f, i) => {
      const d = document.createElement("div");
      d.className = "tl-item glass reveal";
      d.innerHTML = `<span class="tl-icon">${f.icon}</span>
        <span class="tl-status">plan ${pad(i + 1)} · ${i < 2 ? "soon" : i < 6 ? "not yet, but" : "eventually, certainly"}</span>
        <h3>${f.title}</h3><p>${f.note}</p>`;
      host.appendChild(d);
    });
  })();

  const CAL = { y: new Date().getFullYear(), m: new Date().getMonth(), sel: null };
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DOW = ["S", "M", "T", "W", "T", "F", "S"];
  function eventsFor(y, m, d) {
    const key = pad(m + 1) + "-" + pad(d);
    return C.calendarEvents.filter(ev => String(ev.date).slice(-5) === key);
  }
  function renderCalendar() {
    const grid = $("#calGrid");
    grid.innerHTML = "";
    $("#calTitle").textContent = MONTHS[CAL.m] + " " + CAL.y;
    DOW.forEach(d => { const s = document.createElement("div"); s.className = "cal-dow"; s.textContent = d; grid.appendChild(s); });

    const first = new Date(CAL.y, CAL.m, 1).getDay();
    const days = new Date(CAL.y, CAL.m + 1, 0).getDate();
    const today = new Date();
    for (let i = 0; i < first; i++) { const b = document.createElement("div"); b.className = "cal-day blank"; grid.appendChild(b); }
    for (let d = 1; d <= days; d++) {
      const b = document.createElement("button");
      b.className = "cal-day";
      b.textContent = d;
      const evs = eventsFor(CAL.y, CAL.m, d);
      if (evs.length) { b.classList.add("has-event"); b.setAttribute("aria-label", d + " " + MONTHS[CAL.m] + ": " + evs.map(e => e.title).join(", ")); }
      if (today.getFullYear() === CAL.y && today.getMonth() === CAL.m && today.getDate() === d) b.classList.add("today");
      if (CAL.sel === d) b.classList.add("sel");
      b.addEventListener("click", () => {
        CAL.sel = d;
        renderCalendar();
        const list = eventsFor(CAL.y, CAL.m, d);
        $("#calDetail").innerHTML = list.length
          ? `<div class="cd-t">${list[0].icon} ${list[0].title}</div><div class="cd-n">${list[0].note}</div>`
          : `<div class="cd-t">${d} ${MONTHS[CAL.m]}</div><div class="cd-n">Nothing official. Which means it's available for a completely unnecessary date, sweetheart.</div>`;
      });
      grid.appendChild(b);
    }
  }
  $("#calPrev").addEventListener("click", () => { CAL.m--; if (CAL.m < 0) { CAL.m = 11; CAL.y--; } CAL.sel = null; renderCalendar(); });
  $("#calNext").addEventListener("click", () => { CAL.m++; if (CAL.m > 11) { CAL.m = 0; CAL.y++; } CAL.sel = null; renderCalendar(); });
  (function eventList() {
    const host = $("#eventList");
    C.calendarEvents.forEach(ev => {
      const d = document.createElement("div");
      d.className = "event-item";
      d.innerHTML = `<span class="ev-d">${ev.date} · ${ev.type}</span><span class="ev-t">${ev.icon} ${ev.title}</span><span class="ev-n">${ev.note}</span>`;
      host.appendChild(d);
    });
  })();
  renderCalendar();

  /* ═══════════════ E · SECRET ROOM ═══════════════ */
  const secretHeart = $("#secretHeart");
  function openSecret() {
    const body = $("#secretBody");
    body.innerHTML = C.secret.letter.map((p, i) => `<p>${i === 0 ? "<strong>" + p + "</strong>" : p}</p>`).join("") +
      `<p class="hand" style="color:#8c2b4b">${C.secret.letter2}</p>`;
    $("#secretSign").textContent = "— " + C.identity.myName;
    $("#secretPhoto").src = C.secret.photo;
    const wrap = $("#voiceWrap");
    wrap.innerHTML = "";
    if (C.secret.voiceNote) {
      $("#voiceTitle").textContent = "A voice note, from me to you";
      $("#voiceNote").textContent = "Press play. Headphones if you have them.";
      const a = document.createElement("audio");
      a.controls = true; a.src = C.secret.voiceNote; a.style.width = "100%";
      wrap.appendChild(a);
    } else {
      $("#voiceTitle").textContent = "The voice note slot";
      $("#voiceNote").textContent = C.secret.voiceFallback;
    }
    $("#secretRoom").classList.add("open");
    document.body.classList.add("locked");
    cv.classList.add("over");
    shower = true; syncParts();
    burstHearts(window.innerWidth / 2, window.innerHeight / 2, 16);
    sfx([523.25, 659.25, 783.99, 1046.5]);
  }
  function closeSecret() {
    if (!$("#secretRoom").classList.contains("open")) return;
    $("#secretRoom").classList.remove("open");
    document.body.classList.remove("locked");
    if (!$("#finale").classList.contains("open")) cv.classList.remove("over");
    shower = false; syncParts();
  }
  function secretAttempt() {
    if (S.secretUnlocked) return openSecret();
    toast("That door is hidden, " + C.identity.herNickname.toLowerCase() + ". Look for something small and glowing. ♡");
    closeDrawer();
  }
  $("#secretNav").addEventListener("click", secretAttempt);
  $("#secretClose").addEventListener("click", closeSecret);
  $("#secretLeave").addEventListener("click", closeSecret);
  $("#secretRoom").addEventListener("click", e => { if (e.target.id === "secretRoom") closeSecret(); });

  secretHeart.addEventListener("click", e => {
    if (!S.secretUnlocked) {
      S.secretTaps++;
      const r = secretHeart.getBoundingClientRect();
      burstHearts(r.left + r.width / 2, r.top, 4);
      if (S.secretTaps === 1) toast("…did that heart just move?");
      if (S.secretTaps === 3) toast("Keep going, curious girl.");
      if (S.secretTaps >= 5) {
        S.secretUnlocked = true; store.set("secretUnlocked", true);
        toast("Oh. You found the door. ♡");
        secretHeart.classList.add("tapped");
        setTimeout(openSecret, 700);
      }
    } else {
      openSecret();
    }
  });
  if (S.secretUnlocked) secretHeart.style.color = "rgba(244,198,212,.9)";

  /* ═══════════════ FINALE ═══════════════ */
  function openFinale() {
    const f = C.finale;
    $("#finaleH2").innerHTML = f.lines.join("<br>");
    $("#finaleBody").textContent = f.body;
    $("#finaleLove").textContent = f.love;
    $("#finaleSign").textContent = f.sign;
    $("#finale").classList.add("open");
    document.body.classList.add("locked");
    cv.classList.add("over");
    shower = true; syncParts();
    sfx([523.25, 659.25, 783.99, 1046.5, 1318.5], .16);
    setTimeout(() => toast("Every lifetime, on purpose. ♡"), 4200);
  }
  function closeFinale() {
    if (!$("#finale").classList.contains("open")) return;
    $("#finale").classList.remove("open");
    document.body.classList.remove("locked");
    if (!$("#secretRoom").classList.contains("open")) cv.classList.remove("over");
    if (!$("#secretRoom").classList.contains("open")) { shower = false; syncParts(); }
  }
  function closeKiss() {
    $("#kissOverlay").classList.remove("open");
    if (!$("#finale").classList.contains("open") && !$("#secretRoom").classList.contains("open")) {
      cv.classList.remove("over"); shower = false; syncParts();
    }
  }
  $("#finaleBtn").addEventListener("click", openFinale);
  $("#finaleClose").addEventListener("click", closeFinale);
  $("#oneMoreKiss").addEventListener("click", () => {
    $("#kissEcho").textContent = pick(C.finale.kissEcho);
    $("#kissOverlay").classList.add("open");
    cv.classList.add("over"); shower = true; syncParts();
    kissRain(26);
    for (let i = 0; i < 16; i++) setTimeout(() => fly(pick(["♥", "✿", "❀", "💋"]), rand(60, window.innerWidth - 60), rand(80, window.innerHeight - 80), {}), i * 90);
    sfx([880, 1046.5, 1318.5]);
    setTimeout(closeKiss, 2600);
  });
  $("#kissOverlay").addEventListener("click", closeKiss);

  /* ═══════════════ MUSIC (generative, no files needed) ═══════════════ */
  const Music = {
    ctx: null, master: null, gain: .55, playing: false, track: 0, startedAt: 0, loop: 24,
    timer: null, pad: null, raf: null,
    scales: {
      garden: [261.63, 329.63, 392.00, 493.88, 587.33, 659.25],
      warm:   [220.00, 261.63, 329.63, 392.00, 440.00, 523.25],
      night:  [174.61, 220.00, 261.63, 329.63, 349.23, 440.00]
    },
    ensure() {
      if (this.ctx) return this.ctx;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.gain;
      this.master.connect(this.ctx.destination);
      return this.ctx;
    },
    note(freq, dur = 2.2, type = "sine", vol = .12, delay = 0) {
      const ctx = this.ctx; if (!ctx) return;
      const t = ctx.currentTime + delay;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + .08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + dur + .1);
    },
    padOn(scale) {
      const ctx = this.ctx; if (!ctx) return;
      const o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
      o.type = "triangle"; o.frequency.value = scale[0] / 2;
      g.gain.value = .035;
      lfo.frequency.value = .08; lg.gain.value = .018;
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(this.master);
      o.start(); lfo.start();
      this.pad = { o, g, lfo };
    },
    padOff() { if (this.pad) { try { this.pad.o.stop(); this.pad.lfo.stop(); } catch (e) {} this.pad = null; } },
    play() {
      const song = C.songs[this.track] || C.songs[0];
      if (song && song.src) {
        if (!this.audio) { this.audio = new Audio(); this.audio.loop = true; this.audio.volume = this.gain; }
        if (this.audio.src.indexOf(song.src) === -1) { this.audio.src = song.src; }
        this.audio.volume = this.gain;
        this.audio.play().catch(() => {});
        this.playing = true; this.startedAt = Date.now(); tickDock(); return;
      }
      const ctx = this.ensure(); if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      const scale = this.scales[song.mood] || this.scales.garden;
      this.playing = true; this.startedAt = Date.now();
      this.padOn(scale);
      const step = () => {
        if (!this.playing) return;
        const s = this.scales[(C.songs[this.track] || {}).mood] || this.scales.garden;
        this.note(pick(s), rand(1.8, 3.4), "sine", rand(.06, .12));
        if (Math.random() < .5) this.note(pick(s) * 2, rand(1.2, 2.2), "triangle", rand(.02, .05), rand(.2, .9));
        if (Math.random() < .25) this.note(pick(s) / 2, 4, "sine", .05);
      };
      step();
      this.timer = setInterval(step, 1700);
      tickDock();
    },
    stop() {
      this.playing = false;
      if (this.timer) clearInterval(this.timer), this.timer = null;
      this.padOff();
      if (this.audio) this.audio.pause();
    },
    toggle() { this.playing ? this.stop() : this.play(); updatePlayBtn(); },
    setVolume(v) {
      this.gain = v;
      if (this.master) this.master.gain.value = v;
      if (this.audio) this.audio.volume = v;
    },
    next() {
      const wasPlaying = this.playing;
      this.stop();
      this.track = (this.track + 1) % C.songs.length;
      paintTrack();
      if (wasPlaying) { this.play(); }
      updatePlayBtn();
      toast("Now playing: " + ((C.songs[this.track] || {}).title || "something soft"));
    }
  };
  function paintTrack() {
    const s = C.songs[Music.track] || {};
    $("#trackTitle").textContent = s.title || "—";
    $("#trackSub").textContent = s.artist || "for you, always";
  }
  function updatePlayBtn() {
    const b = $("#playBtn");
    b.textContent = Music.playing ? "❚❚" : "▶";
    b.setAttribute("aria-pressed", String(Music.playing));
    b.setAttribute("aria-label", Music.playing ? "Pause" : "Play");
    $("#musicBtn").classList.toggle("on", Music.playing);
    $("#musicBtn").setAttribute("aria-pressed", String(Music.playing));
  }
  function tickDock() {
    if (Music.raf) cancelAnimationFrame(Music.raf);
    const step = () => {
      if (!Music.playing) { $("#dockFill").style.width = "0%"; return; }
      const elapsed = ((Date.now() - Music.startedAt) / 1000) % Music.loop;
      const pct = (elapsed / Music.loop) * 100;
      $("#dockFill").style.width = pct + "%";
      $("#dockBar").setAttribute("aria-valuenow", Math.round(pct));
      Music.raf = requestAnimationFrame(step);
    };
    step();
  }
  paintTrack();
  $("#playBtn").addEventListener("click", () => { Music.toggle(); });
  $("#nextBtn").addEventListener("click", () => { Music.next(); });
  $("#musicBtn").addEventListener("click", () => {
    const on = !$("#musicDock").classList.contains("show");
    setDock(on);
    toast(on ? "Music down here, my love. Press play." : "Dock hidden. Sound keeps playing.");
  });
  $("#volume").addEventListener("input", e => Music.setVolume(e.target.value / 100));
  $("#dockMin").addEventListener("click", () => {
    setDock(false);
    toast(Music.playing ? "Dock hidden — the music keeps playing. Tap ♫ to bring it back." : "Dock hidden. Tap ♫ whenever you want it.");
  });
  $("#dockBar").addEventListener("click", () => toast("It's a 24-second loop, darling. Nothing to skip — it's all the same mood."));

  /* interaction sounds */
  function sfx(notes, gap = .09) {
    if (!S.sound || reduced) return;
    const ctx = Music.ensure(); if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();
    notes.forEach((f, i) => {
      const t = ctx.currentTime + i * gap;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(.05, t + .04);
      g.gain.exponentialRampToValueAtTime(.0001, t + .8);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + .9);
    });
  }
  $("#soundBtn").addEventListener("click", () => {
    S.sound = !S.sound; store.set("sound", S.sound);
    $("#soundBtn").classList.toggle("on", S.sound);
    $("#soundBtn").setAttribute("aria-pressed", String(S.sound));
    if (S.sound) { toast("Gentle sounds on, sweetheart."); sfx([659.25, 880]); }
    else toast("Sounds off. Silence is romantic too.");
  });
  if (S.sound) { $("#soundBtn").classList.add("on"); $("#soundBtn").setAttribute("aria-pressed", "true"); }

  /* ═══════════════ INIT ═══════════════ */
  (function init() {
    show("universe", { reveal: false });
    document.body.classList.add("locked");
    setTimeout(() => $$("#view-universe .reveal").forEach((el, i) => setTimeout(() => el.classList.add("in"), i * 70)), 400);

    /* the greeting ticker on the dashboard */
    let gi = 0;
    setInterval(() => {
      gi = (gi + 1) % C.greetings.length;
      const t = $("#greetTicker");
      if (t) t.textContent = C.greetings[gi];
    }, 9000);
    $("#greetTicker").textContent = pick(C.greetings);

    /* ambient affection — never spammy */
    let drift = 0, interacted = false;
    ["click", "keydown", "touchstart"].forEach(ev =>
      document.addEventListener(ev, () => { interacted = true; }, { once: true, passive: true }));
    const DRIFT = [
      "Hey babe, there is another reason I adore you.",
      "Someone is looking dangerously pretty today.",
      "You're my favourite notification, sweetheart.",
      "Darling, if I could choose again, I would still find you.",
      "Rasmalai, you make my entire universe sweeter.",
      "Come here, baby. You deserve a thousand kisses.",
      "Meri jaan, just checking — are you drinking water?",
      "Princess, the roses asked about you.",
      "My love, you are allowed to rest today.",
      "My favourite human, the secret room is still hidden. Just saying."
    ];
    setInterval(() => {
      if (!interacted || document.hidden || drift >= 5) return;
      drift++;
      toast(pick(DRIFT));
    }, 42000);

    /* footer room links */
    const foot = $("#footLinks");
    if (foot) {
      ROOMS.forEach(r => {
        const b = document.createElement("button");
        b.textContent = r.name;
        b.addEventListener("click", () => show(r.id));
        foot.appendChild(b);
      });
      const sb = document.createElement("button");
      sb.textContent = "Secret Room 🔑";
      sb.addEventListener("click", secretAttempt);
      foot.appendChild(sb);
    }
    const ff = $("#footFinale");
    if (ff) ff.addEventListener("click", openFinale);

    /* topbar auto-hide on scroll */
    let lastY = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      $("#topbar").classList.toggle("hide", y > lastY && y > 320);
      lastY = y;
    }, { passive: true });

    /* reveal-on-scroll for long views */
    const io = new IntersectionObserver(rows => {
      rows.forEach(r => { if (r.isIntersecting) { r.target.classList.add("in"); io.unobserve(r.target); } });
    }, { threshold: .08, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach(el => io.observe(el));
  })();

  /* unlock body once the opening is dismissed */
  $("#enterBtn").addEventListener("click", () => { }, { passive: true });

  /* ═══════════════ APP SHELL · tab bar · deep links · install · offline ═══════════════ */
  function buzz(ms = 7) {
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
  }
  const isStandalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function syncTabs(id) {
    const items = $$("#tabbar .tab-item[data-tab]");
    items.forEach(b => {
      const on = b.dataset.tab === id;
      b.classList.toggle("on", on);
      b.setAttribute("aria-current", on ? "page" : "false");
    });
    const badge = (sel, on) => { const b = $(sel); if (b) b.classList.toggle("badge", !!on); };
    badge('.tab-item[data-tab="letters"]', !(S.letters && S.letters.size));
    badge('.tab-item[data-tab="reasons"]', !(S.revealed && S.revealed.size));
  }

  function pushRoom(id) {
    if (!/^https?:$/.test(location.protocol)) return;   // file:// can't pushState
    try {
      const url = new URL(location.href);
      url.searchParams.set("room", id);
      history.pushState({ room: id }, "", url);
    } catch (e) {}
  }
  window.addEventListener("popstate", e => {
    const id = (e.state && e.state.room) ||
               new URLSearchParams(location.search).get("room") || "universe";
    show(id, { silent: true });
  });

  $$("#tabbar .tab-item").forEach(b => {
    b.addEventListener("click", () => {
      if (b.id === "tabMore") { buzz(5); openDrawer(); return; }
      if (S.view !== b.dataset.tab) buzz(6);
      show(b.dataset.tab);
    });
  });
  syncTabs(S.view || "universe");

  /* haptic-ish feedback on the affectionate things */
  document.addEventListener("pointerdown", e => {
    if (e.target.closest("#kissGive,#hugBtn,.gift,.catch-item,.mm-card,.find-card,#secretHeart,.tab-item"))
      buzz(6);
  }, { passive: true });

  /* deep links: index.html?room=letters — also what the app shortcuts use */
  (function deepLink() {
    const room = BOOT_ROOM;
    if (!room || !ROOMS.some(r => r.id === room)) return;
    setTimeout(() => {
      const enter = $("#enterBtn");
      if (enter) enter.click();
      setTimeout(() => show(room, { silent: true }), reduced ? 340 : 1500);
    }, 620);
  })();

  /* ── install (PWA) ── */
  let installEvent = null, installAsked = false;
  const sheet = $("#installSheet");
  const INSTALL_FLAG = "fmd:install";

  const INSTALL_COPY = {
    ios: {
      lead: "Safari keeps her one tap away — full screen, no address bar, and she still opens with no signal.",
      steps: ["Tap <b>Share</b> in the toolbar", "Choose <b>Add to Home Screen</b>", "Name her anything, then tap <b>Add</b>"]
    },
    generic: {
      lead: "Your browser can keep her on your home screen — full screen, no address bar, and she opens with no signal.",
      steps: ["Open the browser menu (<b>⋮</b> or <b>Share</b>)", "Tap <b>Install app</b> or <b>Add to Home Screen</b>", "Confirm — that's it"]
    },
    chromium: {
      lead: "One tap and this lives beside her other apps — full screen, no address bar, and it opens with no signal.",
      steps: null
    }
  };
  function openInstallSheet(mode) {
    if (!sheet) return;
    const copy = INSTALL_COPY[mode] || INSTALL_COPY.generic;
    const steps = $("#installSteps"), go = $("#installGo");
    $("#installLead").textContent = copy.lead;
    steps.hidden = !copy.steps;
    if (copy.steps) steps.innerHTML = copy.steps.map((t, i) => `<span>${i + 1} · ${t}</span>`).join("");
    go.hidden = !(mode === "chromium" && installEvent);
    sheet.classList.remove("open");
    void sheet.offsetWidth;            // restart the slide-up
    sheet.classList.add("open");
  }
  function closeInstallSheet() { sheet && sheet.classList.remove("open"); }

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    installEvent = e;
    // if she's looking at the sheet already, offer the one-tap button
    if (sheet && sheet.classList.contains("open")) openInstallSheet("chromium");
  });
  window.addEventListener("appinstalled", () => {
    try { localStorage.setItem(INSTALL_FLAG, "done"); } catch (e) {}
    installEvent = null; closeInstallSheet();
    toast("She's on your home screen now. Open her from there. ♡");
  });
  if ($("#installGo")) $("#installGo").addEventListener("click", async () => {
    closeInstallSheet();
    if (!installEvent) return;
    installEvent.prompt();
    try { await installEvent.userChoice; } catch (e) {}
    installEvent = null;
  });
  if ($("#installNo")) $("#installNo").addEventListener("click", () => {
    closeInstallSheet();
    try { localStorage.setItem(INSTALL_FLAG, "no"); } catch (e) {}
  });

  function offerInstall() {
    if (installAsked || isStandalone()) return;
    let flag = null;
    try { flag = localStorage.getItem(INSTALL_FLAG); } catch (e) {}
    if (flag) return;
    installAsked = true;
    if (installEvent) openInstallSheet("chromium");
    else openInstallSheet(isIOS() ? "ios" : "generic");
  }
  /* a soft nudge, never a nag: one line, no overlay, never mid-game */
  setTimeout(() => {
    if (!$("#opening") || !$("#opening").classList.contains("gone")) return;
    if (isStandalone()) return;
    let flag = null;
    try { flag = localStorage.getItem(INSTALL_FLAG); } catch (e) {}
    if (flag) return;
    const busy = document.querySelector(".modal.open, #game-catch.open, #game-quiz.open, #game-match.open, #game-wheel.open, #game-find.open, #drawer.open, #secretRoom.open");
    if (busy) return;
    toast(installEvent ? "Tip: “Add to home screen” puts her beside your other apps. Menu → Add to home screen."
                       : "Tip: your browser can keep her on your home screen. Menu → Add to home screen.", 6500);
  }, 34000);

  /* drawer gets an explicit install entry when it's actually possible */
  (function installEntry() {
    const foot = document.querySelector(".drawer-foot");
    if (!foot || isStandalone()) return;
    const b = document.createElement("button");
    b.className = "drawer-install";
    b.type = "button";
    b.innerHTML = '<span aria-hidden="true">⤓</span> Add to home screen';
    b.addEventListener("click", () => {
      closeDrawer();
      openInstallSheet(installEvent ? "chromium" : (isIOS() ? "ios" : "generic"));
    });
    const note = $("#drawerNote");
    foot.insertBefore(b, note);
  })();

  /* ── offline: cache the whole universe once it's been opened ── */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  /* iOS suspends the audio context when you leave the app */
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Music.playing && Music.ctx && Music.ctx.state === "suspended") {
      Music.ctx.resume().catch(() => {});
    }
  });

  /* expose a tiny debug surface (harmless, useful for me) */
  window.FMD_APP = { show, S, Music, toast, install: offerInstall, buzz };
})();
