(() => {
  "use strict";

  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------
     DATA — memories in chronological order (edit freely)
  ------------------------------------------------------------- */
  const memories = [
    { title: "Our First Meet", img: "images/m1.jpeg", song: "audio/m1.mp3",
      text: "We finally met. I was two hours late, you waited, we had ramen. It was all worth it" },
    { title: "KARD Night", img: "images/m2.jpeg", song: "audio/m2.mp3",
      text: "Our first concert together. We sang, danced and made one of our happiest memories. Cheers to more!" },
    { title: "Favorite Night", img: "images/m3.jpeg", song: "audio/m3.mp3",
      text: "The cafe night when I realized you are important for me" },
    { title: "Our Little Secret", img: "images/m4.jpeg", song: "audio/m4.mp3",
      text: "A night that we will never forget. And only we know why hehe ;)" },
    { title: "Saraswati Puja", img: "images/m5.jpeg", song: "audio/m5.mp3",
      text: "Our first Saraswati Puja together. Top Khichdi and Top Outing" },
    { title: "Little Adventures", img: "images/m6.jpeg", song: "audio/m6.mp3",
      text: "Our sudden trips to anywhere we want to go creating memories for a lifetime" },
    { title: "The Achievement", img: "images/m7.jpeg", song: "audio/m7.mp3",
      text: "We worked hard for it and guess what we did it Sukanya. It's time for more..." },
    { title: "Under Shiva's Blessing", img: "images/m8.jpeg", song: "audio/m8.mp3",
      text: "Our first spiritual journey together. Lord Shiva always blessing and guiding us" },
  ];

  const FINAL = {
    title: "Dear Sukanya",
    song: "audio/final.mp3",
    text: "Life gave me many memories, but some of my favorite ones have you in them. Happy birthday Sukanya — here's to a sky full of many more.",
    sign: "— Antarik"
  };

  // relative positions (in %), spread across the viewport, kept away from the plaque/hint edges
  const positions = [
    [18, 38], [34, 22], [50, 46], [66, 26],
    [30, 66], [50, 78], [76, 62], [82, 34],
  ];
  const finalPos = [50, 54];

  /* ------------------------------------------------------------
     STATE
  ------------------------------------------------------------- */
  let visited = new Set(); // always starts empty — each visit begins fresh

  let currentIndex = -1; // index into memories currently shown in modal, -1 = final / none

  /* ------------------------------------------------------------
     UNLOCK TIMER — the site stays locked until this moment.
     Format: "YYYY-MM-DDTHH:MM:SS+05:30"  (+05:30 = India Standard Time)
     Change the date/time/offset below to whatever you need.
  ------------------------------------------------------------- */
  const UNLOCK_AT = new Date("2026-07-16T00:00:00+05:30");

  const lockedEl = document.getElementById("locked");
  const gateEl = document.getElementById("gate");

  function pad(n) { return String(n).padStart(2, "0"); }

  function tickCountdown() {
    const diff = UNLOCK_AT.getTime() - Date.now();
    if (diff <= 0) {
      unlockNow();
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById("cDays").textContent = pad(d);
    document.getElementById("cHours").textContent = pad(h);
    document.getElementById("cMins").textContent = pad(m);
    document.getElementById("cSecs").textContent = pad(s);
  }

  let countdownTimer = null;

  function unlockNow() {
    if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
    lockedEl.classList.add("gone");
    setTimeout(() => lockedEl.classList.add("hide-instant"), 1050);
  }

  if (UNLOCK_AT.getTime() <= Date.now()) {
    // already time — skip the countdown entirely
    lockedEl.classList.add("gone", "hide-instant");
  } else {
    tickCountdown();
    countdownTimer = setInterval(tickCountdown, 1000);
  }

  /* ------------------------------------------------------------
     STARFIELD (gate + main)
  ------------------------------------------------------------- */
  function paintStars(container, count) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const s = document.createElement("div");
      s.className = "star";
      const z = Math.random() * 2.4 + 0.6;
      s.style.width = z + "px";
      s.style.height = z + "px";
      s.style.left = Math.random() * 100 + "vw";
      s.style.top = Math.random() * 100 + "vh";
      if (!REDUCED) {
        const dur = (Math.random() * 3.5 + 2.5).toFixed(2);
        const delay = (Math.random() * 4).toFixed(2);
        s.style.setProperty("--min-op", (Math.random() * 0.25 + 0.15).toFixed(2));
        s.style.setProperty("--max-op", (Math.random() * 0.4 + 0.6).toFixed(2));
        const baseAnim = `twinkle ${dur}s ease-in-out ${delay}s infinite`;
        s.style.animation = baseAnim;
        s.dataset.baseAnim = baseAnim;
      } else {
        s.style.opacity = "0.7";
      }
      frag.appendChild(s);
    }
    container.appendChild(frag);
  }
  paintStars(document.getElementById("gateStars"), 260);
  paintStars(document.getElementById("lockedStars"), 220);
  paintStars(document.getElementById("stars"), 550);

  /* occasional bright "flare" on a random star, for a living sky */
  if (!REDUCED) {
    setInterval(() => {
      const app = document.getElementById("app");
      if (!app.classList.contains("live")) return;
      const all = document.querySelectorAll("#stars .star");
      if (!all.length) return;
      const s = all[Math.floor(Math.random() * all.length)];
      s.style.animation = "flare 1.4s ease-out";
      s.addEventListener("animationend", function restore() {
        s.style.animation = s.dataset.baseAnim || "";
        s.removeEventListener("animationend", restore);
      });
    }, 900);
  }

  /* ------------------------------------------------------------
     PARALLAX
  ------------------------------------------------------------- */
  if (!REDUCED) {
    const starsEl = document.getElementById("stars");
    const nebulaEl = document.querySelector(".nebula");
    window.addEventListener("pointermove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5);
      const y = (e.clientY / window.innerHeight - 0.5);
      starsEl.style.transform = `translate(${x * -14}px, ${y * -14}px)`;
      nebulaEl.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
    }, { passive: true });
  }

  /* ------------------------------------------------------------
     SHOOTING STARS
  ------------------------------------------------------------- */
  function spawnShootingStar() {
    const holder = document.getElementById("shooting");
    const s = document.createElement("div");
    s.className = "shooting-star";
    const startX = Math.random() * 70 + 10;
    const startY = Math.random() * 40 + 5;
    const angle = 18 + Math.random() * 10;
    const dist = 260 + Math.random() * 160;
    s.style.left = startX + "vw";
    s.style.top = startY + "vh";
    s.style.transform = `rotate(${angle}deg)`;
    holder.appendChild(s);

    const rad = (angle * Math.PI) / 180;
    const dx = Math.cos(rad) * dist;
    const dy = Math.sin(rad) * dist;

    if (window.animate && s.animate) {
      s.animate(
        [
          { transform: `translate(0,0) rotate(${angle}deg)`, opacity: 0 },
          { transform: `translate(${dx * 0.15}px, ${dy * 0.15}px) rotate(${angle}deg)`, opacity: 1, offset: 0.12 },
          { transform: `translate(${dx}px, ${dy}px) rotate(${angle}deg)`, opacity: 0 },
        ],
        { duration: 1100 + Math.random() * 400, easing: "cubic-bezier(.3,.6,.4,1)" }
      ).onfinish = () => s.remove();
    } else {
      setTimeout(() => s.remove(), 1200);
    }
  }
  if (!REDUCED) {
    function scheduleShootingStar() {
      const delay = 1400 + Math.random() * 2200; // faster, more varied cadence
      setTimeout(() => {
        if (document.getElementById("app").classList.contains("live")) {
          spawnShootingStar();
          if (Math.random() < 0.25) setTimeout(spawnShootingStar, 250 + Math.random() * 300); // occasional pair
        }
        scheduleShootingStar();
      }, delay);
    }
    scheduleShootingStar();
  }

  /* ------------------------------------------------------------
     GATE -> APP TRANSITION
  ------------------------------------------------------------- */
  const gate = document.getElementById("gate");
  const app = document.getElementById("app");
  document.getElementById("enterBtn").addEventListener("click", () => {
    gate.classList.add("gone");
    app.classList.add("live");
    app.removeAttribute("aria-hidden");
    setTimeout(() => {
      const hint = document.getElementById("hint");
      hint.classList.add("hide");
    }, 3200);
    setTimeout(() => {
      document.getElementById("musicHint").classList.add("show");
      setTimeout(dismissMusicHint, 4500);
    }, 1600);
  });

  /* ------------------------------------------------------------
     BUILD SKY (memory stars)
  ------------------------------------------------------------- */
  const sky = document.getElementById("sky");
  const svg = document.getElementById("constellation");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svg.innerHTML = `<defs><linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f3dfa0"/><stop offset="100%" stop-color="#8f86d6"/>
    </linearGradient></defs>`;

  function makeStarEl(i, pos, label) {
    const el = document.createElement("div");
    el.className = "memory" + (visited.has(i) ? " visited" : "");
    el.style.left = pos[0] + "vw";
    el.style.top = pos[1] + "vh";
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", "Memory: " + label);
    el.dataset.index = i;
    el.innerHTML = `<span class="ring"></span><span class="dot"></span><span class="label">${label}</span>`;
    return el;
  }

  memories.forEach((m, i) => {
    const el = makeStarEl(i, positions[i], m.title);
    el.addEventListener("click", () => openMemory(i));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMemory(i); }
    });
    sky.appendChild(el);
  });

  const finalEl = document.createElement("div");
  finalEl.className = "memory final";
  finalEl.style.left = finalPos[0] + "vw";
  finalEl.style.top = finalPos[1] + "vh";
  finalEl.setAttribute("role", "button");
  finalEl.setAttribute("tabindex", "0");
  finalEl.innerHTML = `<span class="ring"></span><span class="dot"></span><span class="label"></span>`;
  sky.appendChild(finalEl);

  function allVisited() { return memories.every((_, i) => visited.has(i)); }

  function refreshFinal() {
    const label = finalEl.querySelector(".label");
    if (allVisited()) {
      finalEl.classList.remove("locked");
      finalEl.classList.add("unlocked");
      finalEl.setAttribute("aria-label", "Open your letter");
      label.textContent = "open your letter";
    } else {
      finalEl.classList.add("locked");
      finalEl.classList.remove("unlocked");
      finalEl.setAttribute("aria-label", "Locked — discover every memory first");
      label.textContent = `${visited.size} / ${memories.length} found`;
    }
  }
  refreshFinal();

  let finalWasJustUnlocked = false;
  finalEl.addEventListener("click", () => {
    if (!allVisited()) {
      finalEl.animate?.(
        [{ transform: "translateX(0)" }, { transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "translateX(0)" }],
        { duration: 300 }
      );
      return;
    }
    openFinal();
  });
  finalEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); finalEl.click(); }
  });

  /* ------------------------------------------------------------
     PROGRESS DOTS
  ------------------------------------------------------------- */
  const progress = document.getElementById("progress");
  memories.forEach((_, i) => {
    const d = document.createElement("span");
    d.className = "pd";
    d.dataset.index = i;
    progress.appendChild(d);
  });
  const finalDot = document.createElement("span");
  finalDot.className = "pd final";
  progress.appendChild(finalDot);

  function refreshProgress() {
    progress.querySelectorAll(".pd:not(.final)").forEach((d) => {
      d.classList.toggle("on", visited.has(Number(d.dataset.index)));
    });
    finalDot.classList.toggle("on", allVisited());
  }

  /* ------------------------------------------------------------
     CONSTELLATION LINES
  ------------------------------------------------------------- */
  function refreshConstellation() {
    const paths = [];
    for (let i = 0; i < memories.length - 1; i++) {
      if (visited.has(i) && visited.has(i + 1)) {
        const [x1, y1] = positions[i];
        const [x2, y2] = positions[i + 1];
        paths.push(`<path d="M ${x1} ${y1} L ${x2} ${y2}" vector-effect="non-scaling-stroke"
          style="stroke-dasharray:4 3" />`);
      }
    }
    if (allVisited()) {
      const [x1, y1] = positions[memories.length - 1];
      paths.push(`<path d="M ${x1} ${y1} L ${finalPos[0]} ${finalPos[1]}" vector-effect="non-scaling-stroke" style="stroke-dasharray:4 3"/>`);
    }
    svg.querySelectorAll("path:not(:first-child)").forEach((p) => p.remove());
    // rebuild (keep defs)
    const defs = svg.querySelector("defs").outerHTML;
    svg.innerHTML = defs + paths.join("");
    svg.setAttribute("viewBox", "0 0 100 100");
  }

  // convert vw/vh coordinate system: use a 0-100 viewBox mapped by vw/vh percentages
  function setSvgViewbox() {
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.style.width = "100vw";
    svg.style.height = "100vh";
  }
  setSvgViewbox();

  /* ------------------------------------------------------------
     MODAL
  ------------------------------------------------------------- */
  const modal = document.getElementById("modal");
  const card = document.getElementById("card");
  const content = document.getElementById("content");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  function renderMemory(i) {
    currentIndex = i;
    const m = memories[i];
    card.classList.remove("final-card");
    content.innerHTML = `
      <p class="eyebrow2">Memory ${i + 1} of ${memories.length}</p>
      <h3>${m.title}</h3>
      <div class="frame"><img src="${m.img}" alt="${m.title}" loading="lazy"></div>
      <p class="body-text">${m.text}</p>
    `;
    prevBtn.style.display = "";
    nextBtn.style.display = "";
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === memories.length - 1;
    markVisited(i);
    playMemoryTrack(m);
  }

  function renderFinal() {
    currentIndex = -1;
    card.classList.add("final-card");
    content.innerHTML = `
      <p class="eyebrow2">One last star</p>
      <h3>${FINAL.title}</h3>
      <p class="body-text">${FINAL.text}</p>
      <p class="sign">${FINAL.sign}</p>
    `;
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";
    playMemoryTrack(FINAL);
  }

  function openModal() {
    modal.classList.remove("hidden");
    requestAnimationFrame(() => modal.classList.add("show"));
    document.addEventListener("keydown", onKey);
  }
  function closeModal() {
    modal.classList.remove("show");
    document.removeEventListener("keydown", onKey);
    setTimeout(() => modal.classList.add("hidden"), 380);
    returnToMainTrack();
  }
  function onKey(e) {
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight" && currentIndex >= 0 && !nextBtn.disabled) renderMemory(currentIndex + 1);
    if (e.key === "ArrowLeft" && currentIndex >= 0 && !prevBtn.disabled) renderMemory(currentIndex - 1);
  }

  function openMemory(i) { renderMemory(i); openModal(); }
  function openFinal() { renderFinal(); openModal(); }

  prevBtn.addEventListener("click", () => currentIndex > 0 && renderMemory(currentIndex - 1));
  nextBtn.addEventListener("click", () => currentIndex < memories.length - 1 && renderMemory(currentIndex + 1));
  document.getElementById("closeBtn").addEventListener("click", closeModal);
  document.getElementById("backdrop").addEventListener("click", closeModal);

  /* ------------------------------------------------------------
     VISIT TRACKING + UNLOCK
  ------------------------------------------------------------- */
  function markVisited(i) {
    const wasComplete = allVisited();
    if (!visited.has(i)) {
      visited.add(i);
      const el = sky.querySelector(`.memory[data-index="${i}"]`);
      el && el.classList.add("visited");
      refreshProgress();
      refreshConstellation();
      refreshFinal();
      if (!wasComplete && allVisited()) {
        finalWasJustUnlocked = true;
        setTimeout(() => burst(finalPos), 250);
      }
    }
  }

  refreshProgress();
  refreshConstellation();

  /* ------------------------------------------------------------
     GOLD PARTICLE BURST (unlock celebration)
  ------------------------------------------------------------- */
  function burst(posVwVh) {
    if (REDUCED) return;
    const holder = document.getElementById("burst");
    const cx = (posVwVh[0] / 100) * window.innerWidth;
    const cy = (posVwVh[1] / 100) * window.innerHeight;
    const n = 26;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.left = cx + "px";
      p.style.top = cy + "px";
      holder.appendChild(p);
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.3;
      const dist = 60 + Math.random() * 90;
      const dx = Math.cos(ang) * dist;
      const dy = Math.sin(ang) * dist;
      if (p.animate) {
        p.animate(
          [
            { transform: "translate(0,0) scale(1)", opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) scale(.3)`, opacity: 0 },
          ],
          { duration: 900 + Math.random() * 400, easing: "cubic-bezier(.2,.7,.3,1)" }
        ).onfinish = () => p.remove();
      } else {
        setTimeout(() => p.remove(), 1200);
      }
    }
  }

  /* ------------------------------------------------------------
     BACKGROUND MUSIC — starts off; she opts in
  ------------------------------------------------------------- */
  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicToggle");
  const musicHint = document.getElementById("musicHint");
  const MAIN_TRACK = "audio/song.mp3";
  const TARGET_VOL = 0.5;
  music.volume = 0;

  let musicOn = false;          // has she opted in via the toggle
  let activeSrc = MAIN_TRACK;   // which track is currently loaded
  let mainResumeTime = 0;       // where to resume the main track from
  let fadeTimer = null;

  function fadeTo(vol, ms, done) {
    clearInterval(fadeTimer);
    const start = music.volume;
    const t0 = performance.now();
    fadeTimer = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / ms);
      music.volume = start + (vol - start) * p;
      if (p === 1) {
        clearInterval(fadeTimer);
        if (done) done();
      }
    }, 30);
  }

  function switchTrack(src) {
    if (!musicOn) { activeSrc = src; return; }
    if (src === activeSrc && !music.paused) return; // already playing this one
    fadeTo(0, 350, () => {
      if (activeSrc === MAIN_TRACK) mainResumeTime = music.currentTime || 0;
      activeSrc = src;
      music.src = src;
      music.currentTime = (src === MAIN_TRACK) ? mainResumeTime : 0;
      music.play().catch(() => {});
      fadeTo(TARGET_VOL, 500);
    });
  }

  function playMemoryTrack(item) {
    switchTrack(item.song || MAIN_TRACK);
  }

  function returnToMainTrack() {
    switchTrack(MAIN_TRACK);
  }

  function dismissMusicHint() {
    musicHint.classList.remove("show");
  }

  musicBtn.addEventListener("click", () => {
    dismissMusicHint();
    if (!musicOn) {
      musicOn = true;
      music.src = activeSrc;
      music.currentTime = 0;
      music.play().then(() => {
        fadeTo(TARGET_VOL, 600);
        musicBtn.setAttribute("aria-pressed", "true");
        musicBtn.setAttribute("aria-label", "Pause music");
        musicBtn.querySelector(".mIcon").textContent = "♫";
      }).catch(() => {
        musicOn = false;
        musicBtn.setAttribute("aria-label", "Music unavailable");
      });
    } else {
      musicOn = false;
      fadeTo(0, 350, () => music.pause());
      musicBtn.setAttribute("aria-pressed", "false");
      musicBtn.setAttribute("aria-label", "Play music");
      musicBtn.querySelector(".mIcon").textContent = "♪";
    }
  });

  /* ------------------------------------------------------------
     "TOGETHER FOR X DAYS" COUNTER — set your start date here
  ------------------------------------------------------------- */
  function updateCount() {
    const start = new Date("2017-01-01");
    const now = new Date();
    const days = Math.floor((now - start) / 86400000);
    document.getElementById("count").textContent = `together for ${days.toLocaleString()} days ✦`;
  }
  updateCount();

  /* keep svg mapping correct on resize */
  window.addEventListener("resize", setSvgViewbox);
})();
