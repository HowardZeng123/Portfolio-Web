(() => {
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), D);

  /* ---------- Gán chữ đơn ---------- */
  $$("[data-bind]").forEach(el => { const v = get(el.dataset.bind); if (v != null) el.textContent = v; });
  document.title = `${D.name} — ${D.roles[0]}`;
  $$('[data-href="cvUrl"]').forEach(a => (a.href = D.cvUrl));
  $$('[data-href="mailto"]').forEach(a => (a.href = `mailto:${D.email}`));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Hero ---------- */
  $("#heroRoles").innerHTML = D.roles.map(r => `<span>${esc(r)}</span>`).join("");
  $("#stats").innerHTML = D.stats.map(s => `<li><b>${esc(s.value)}</b><small>${esc(s.unit)}</small><p>${esc(s.label)}</p></li>`).join("");
  $("#ringTextPath").textContent = `${D.roles.join(" ✦ ")} ✦ `.repeat(2);

  /* ---------- Hàng ấn triện ---------- */
  const ROTS = [-5, 3, -2, 4, -4, 2];
  $("#sealRow").innerHTML = (D.seals || []).map((s, i) => `
    <li class="seal" style="--i:${i};--rot:${ROTS[i % ROTS.length]}deg">
      <div class="seal-chop" aria-hidden="true"><span>${esc(s.han)}</span></div>
      <p class="seal-en">${esc(s.en)}</p>
      <p class="seal-vi">${esc(s.vi)}</p>
    </li>`).join("");

  /* ---------- Giới thiệu ---------- */
  const ICONS = {
    eye: '<svg viewBox="0 0 32 32" fill="none" stroke="#f2cf6b" stroke-width="2.4"><path d="M2 16s5-9 14-9 14 9 14 9-5 9-14 9S2 16 2 16z"/><circle cx="16" cy="16" r="4.5" fill="#b8322a" stroke="#f2cf6b"/></svg>',
    cloud: '<svg viewBox="0 0 200 80"><use href="#cloud" fill="#f2cf6b"/></svg>',
    flow: '<svg viewBox="0 0 32 32" fill="none" stroke="#f2cf6b" stroke-width="2.4"><path d="M2 11c5-5 9 5 14 0s9 5 14 0M2 21c5-5 9 5 14 0s9 5 14 0"/></svg>',
    box: '<svg viewBox="0 0 32 32" fill="none" stroke="#f2cf6b" stroke-width="2.4" stroke-linejoin="round"><path d="M16 3l12 6v14l-12 6-12-6V9zM4 9l12 6 12-6M16 15v14"/></svg>',
  };
  $("#traits").innerHTML = D.about.traits.map((t, i) => `
    <li class="reveal" style="transition-delay:${i * 0.1}s">
      <span class="ico">${ICONS[t.icon] || ICONS.cloud}</span>
      <div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>
    </li>`).join("");

  /* ---------- Kỹ năng ---------- */
  $("#skillsGrid").innerHTML = D.skills.map((s, i) => `
    <div class="skill reveal" style="transition-delay:${(i % 4) * 0.08}s">
      <div><h3>${esc(s.name)}</h3><p>${esc(s.en)}</p></div>
      <div class="chips">${s.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    </div>`).join("");
  /* ---------- Kinh nghiệm ---------- */
  $("#stations").innerHTML = D.journey.map((j, i) => `
    <li class="station reveal ${j.current ? "current" : ""}" data-no="${String(i + 1).padStart(2, "0")}">
      <article class="station-card">
        <div class="station-top">
          <span class="station-name">${esc(j.type)}</span>
          <span class="time ${j.current ? "now" : ""}">${esc(j.time)}${j.current ? "" : ""}</span>
        </div>
        <h3>${esc(j.title)}</h3>
        <p class="org">${esc(j.org)}</p>
        <p class="summary">${esc(j.summary)}</p>
        <ul class="points">${j.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        <div class="chips">${j.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      </article>
    </li>`).join("");

  /* ---------- Dự án ---------- */
  $("#scrolls").innerHTML = D.projects.map((p, i) => `
    <article class="scroll c-${esc(p.color || "red")}">
      <span class="scroll-rod top"></span>
      <div class="scroll-body">
        <div class="scroll-banner"><ol class="flow" aria-label="Kiến trúc">${(p.flow || []).map(f => `<li>${esc(f)}</li>`).join("")}</ol><svg viewBox="0 0 200 80"><use href="#cloud"/></svg></div>
        <p class="scroll-meta">${esc(p.code)} · ${esc(p.year)} · ${esc(p.duration)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="desc">${esc(p.desc)}</p>
        <div class="metrics">${p.metrics.map(m => `<div><b>${esc(m.v)}</b><small>${esc(m.l)}</small></div>`).join("")}</div>
        <div class="chips">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
        <a class="btn btn-ghost" href="${esc(p.link)}" target="_blank" rel="noopener">Xem mã nguồn →</a>
      </div>
      <span class="scroll-rod bottom"></span>
    </article>`).join("");

  /* ---------- Học vấn & ngoại ngữ ---------- */
  const GEM = { cert: "印", academic: "書", contest: "旗", lang: "言" };
  $("#treasureGrid").innerHTML = D.achievements.map((a, i) => `
    <article class="treasure reveal" data-cat="${esc(a.cat)}" style="transition-delay:${(i % 3) * 0.08}s">
      <div class="gem">${GEM[a.cat] || "書"}</div>
      <p class="cat">${esc(a.catLabel)}${a.year ? ` · ${esc(a.year)}` : ""}</p>
      <h3>${esc(a.title)}</h3>
      <p class="org">${esc(a.org)}</p>
      <p class="t">${esc(a.text)}</p>
    </article>`).join("");
  /* ---------- Liên hệ ---------- */
  const links = [
    { k: "Điện thoại / Zalo", v: D.phone, href: `tel:${D.phone.replace(/\s/g, "")}` },
    { k: "LinkedIn", v: "Kết nối", href: D.linkedin },
    { k: "GitHub", v: D.github.replace(/\/$/, "").split("/").pop(), href: D.github },
    { k: "Hồ sơ", v: "Tải CV (PDF)", href: D.cvUrl },
    { k: "Địa điểm", v: D.location, href: null },
  ];
  $("#contactLinks").innerHTML = links.map(l => `<li>${l.href
    ? `<a href="${esc(l.href)}" ${l.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}><small>${esc(l.k)}</small><span>${esc(l.v)}</span></a>`
    : `<a role="presentation"><small>${esc(l.k)}</small><span>${esc(l.v)}</span></a>`}</li>`).join("");
  $("#copyEmail").addEventListener("click", async () => {
    const hint = $("#copyHint");
    try { await navigator.clipboard.writeText(D.email); hint.textContent = "Đã sao chép"; }
    catch { hint.textContent = "Không sao chép được"; }
    setTimeout(() => (hint.textContent = "Sao chép"), 1800);
  });

  /* ---------- Hiện dần khi cuộn ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal, .scroll, .seals").forEach(el => io.observe(el));
  // Hero hiện ra khi màn mở đầu xong (xem phần "Màn mở đầu" bên dưới)
  const showHero = () => $$(".hero .reveal").forEach(el => el.classList.add("in"));

  /* ---------- Nav: menu mobile + mục đang xem ---------- */
  const nav = $("#nav"), toggle = $("#navToggle");
  toggle.addEventListener("click", () => { const o = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }));
  const sections = $$("main section[id]");
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      $$("#navLinks a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  /* ---------- Cuộn: thanh tiến độ + mây trên trục thời gian ---------- */
  const bar = $(".staff-bar"), toTop = $("#toTop");
  const journey = $(".journey"), fill = $("#journeyFill"), jCloud = $("#journeyCloud");
  const jLine = journey.querySelector(".journey-line");
  let scrollRaf = 0;
  const paintScroll = () => {
    scrollRaf = 0;
    // đọc layout một lần, sau đó chỉ ghi transform
    const h = document.documentElement, top = h.scrollTop;
    const p = top / (h.scrollHeight - h.clientHeight || 1);
    const r = journey.getBoundingClientRect(), lineH = jLine.offsetHeight;
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.55 - r.top) / lineH));
    bar.style.transform = `translate3d(${((p - 1) * 100).toFixed(2)}%, 0, 0)`;
    toTop.classList.toggle("show", top > 600);
    fill.style.transform = `scaleY(${prog.toFixed(4)})`;
    jCloud.style.transform = `translate3d(-50%, calc(-50% + ${(prog * lineH).toFixed(1)}px), 0)`;
  };
  const onScroll = () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(paintScroll); };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  // dừng vòng chữ xoay khi hero ra khỏi màn hình
  new IntersectionObserver(([en]) => en.target.classList.toggle("paused", !en.isIntersecting)).observe($(".hero-art"));

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Màn mở đầu: mở cuộn thư + đàn hạc ---------- */
  const intro = $("#intro");
  let introFinished = false;

  /* Đàn hạc: mỗi con bay theo một đường cong mượt (Catmull-Rom qua các điểm mốc),
     thân nghiêng theo hướng bay, quay đầu khi đổi hướng, to/nhỏ theo độ xa gần. */
  const R = (a, b) => a + Math.random() * (b - a);
  const spline = (pts, n) => {
    const out = [];
    const P = [pts[0], ...pts, pts[pts.length - 1]];
    for (let s = 1; s < P.length - 2; s++) {
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        const [p0, p1, p2, p3] = [P[s - 1], P[s], P[s + 1], P[s + 2]];
        const c = (i) => 0.5 * ((2 * p1[i]) + (-p0[i] + p2[i]) * t + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t2 + (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * t3);
        out.push([c(0), c(1), c(2)]);
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  };
  // điểm mốc dạng [x, y, scale]
  const flight = (node, pts, { size, duration, delay = 0, fadeIn = 0.06, fadeOut = 0.9, steps = 10 }) => {
    const path = spline(pts, steps);
    const h = size * 0.53;
    let flip = 1;
    const frames = path.map((p, i) => {
      const q = path[Math.min(i + 1, path.length - 1)], o = path[Math.max(i - 1, 0)];
      const dx = q[0] - o[0], dy = q[1] - o[1];
      if (Math.abs(dx) > 2) flip = dx > 0 ? 1 : -1;
      const ang = Math.max(-35, Math.min(35, Math.atan2(dy, Math.abs(dx) + 0.001) * 180 / Math.PI)) * flip;
      const offset = i / (path.length - 1);
      const op = offset < fadeIn ? offset / fadeIn : offset > fadeOut ? Math.max(0, (1 - offset) / (1 - fadeOut)) : 1;
      return { transform: `translate(${(p[0] - size / 2).toFixed(1)}px, ${(p[1] - h / 2).toFixed(1)}px) rotate(${ang.toFixed(1)}deg) scale(${(p[2] * flip).toFixed(3)}, ${p[2].toFixed(3)})`, opacity: op, offset };
    });
    const anim = node.animate(frames, { duration, delay, easing: "cubic-bezier(.25,.1,.45,1)", fill: "both" });
    anim.onfinish = () => node.remove();
  };
  const makeCrane = (layer, size, glide) => {
    const node = $("#craneTpl").content.firstElementChild.cloneNode(true);
    node.style.setProperty("--size", `${size}px`);
    node.style.setProperty("--flap", `${R(0.3, 0.5).toFixed(2)}s`);
    node.style.setProperty("--glide", `${R(2.2, 3).toFixed(2)}s`);
    if (glide) node.classList.add("glide");
    layer.appendChild(node);
    return node;
  };

  // đàn hạc bay hình chữ V xa xa phía sau cuộn kinh
  const launchFormation = () => {
    const layer = $("#cranesFar"), W = innerWidth, H = innerHeight;
    const size = W < 600 ? 22 : 30, lead = [-size * 2, H * R(0.12, 0.2)];
    for (let i = 0; i < 7; i++) {
      const rank = Math.ceil(i / 2), side = i % 2 ? -1 : 1;
      const ox = -rank * size * 1.1, oy = side * rank * size * 0.55;
      const node = makeCrane(layer, size, false);
      flight(node, [
        [lead[0] + ox, lead[1] + oy, 1],
        [W * 0.3 + ox, lead[1] + oy - H * 0.04, 1],
        [W * 0.65 + ox, lead[1] + oy + H * 0.02, 0.95],
        [W + size * 6 + ox, lead[1] + oy - H * 0.06, 0.9],
      ], { size, duration: 8500, delay: 200 + rank * 60, fadeIn: 0.02, fadeOut: 0.97, steps: 8 });
    }
  };

  // box = khung mà đàn hạc bay ra từ đó (mặc định: cuộn kinh ở màn mở đầu)
  const launchCranes = (count, box = $("#introScroll").getBoundingClientRect()) => {
    const layer = $("#cranes");
    const cx = box.left + box.width / 2, cy = box.top + box.height / 2;
    const W = innerWidth, H = innerHeight;
    const base = W < 600 ? 62 : 92;
    const kinds = ["swirl", "circle", "toward", "swirl", "distance", "swirl", "circle", "toward", "swirl", "distance", "swirl"].slice(0, count);
    kinds.forEach((kind, i) => {
      const side = i % 2 ? 1 : -1;
      const size = base * R(0.75, 1.15);
      const sx = cx + side * R(0.05, 0.3) * box.width, sy = cy + R(-0.25, 0.25) * box.height;
      let pts, duration = R(4200, 5600), fadeOut = 0.9;
      if (kind === "swirl") {
        // vút ra, sà xuống, vòng ngược lên rồi bay mất
        pts = [[sx, sy, 0.2], [sx + side * W * 0.16, sy - H * 0.12, 0.8], [sx + side * W * R(0.32, 0.42), sy + H * R(0.02, 0.12), 1],
          [sx + side * W * R(0.2, 0.3), sy - H * R(0.25, 0.32), 1.1], [sx - side * W * R(0.0, 0.12), -H * 0.05, 0.85], [sx - side * W * R(0.15, 0.3), -H * 0.35, 0.7]];
      } else if (kind === "circle") {
        // lượn một vòng quanh cuộn kinh
        const rx = Math.min(W * 0.42, box.width * 0.62), ry = Math.min(H * 0.36, box.height * 1.05);
        const a0 = side > 0 ? Math.PI * 0.55 : Math.PI * 0.45, dir = side;
        pts = [[sx, sy, 0.2]];
        for (let k = 0; k <= 7; k++) {
          const a = a0 - dir * (k / 7) * Math.PI * 1.75;
          pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 0.85 + 0.25 * Math.sin(a)]);
        }
        pts.push([cx + side * W * 0.25, -H * 0.35, 0.7]);
        duration = R(5600, 6400);
      } else if (kind === "toward") {
        // bay về phía người xem: to dần rồi lướt qua
        pts = [[sx, sy, 0.15], [sx + side * W * 0.08, sy - H * 0.1, 0.6], [sx + side * W * 0.22, sy - H * 0.02, 1.4], [sx + side * W * 0.42, sy + H * 0.15, 2.6], [sx + side * W * 0.7, sy + H * 0.4, 3.6]];
        duration = R(3600, 4200); fadeOut = 0.72;
      } else {
        // bay xa vào trời: nhỏ dần
        pts = [[sx, sy, 0.25], [sx + side * W * 0.12, sy - H * 0.18, 0.9], [cx + side * W * 0.05, cy - H * 0.38, 0.55], [cx - side * W * 0.08, cy - H * 0.55, 0.22], [cx - side * W * 0.12, cy - H * 0.62, 0.08]];
        duration = R(4800, 5400); fadeOut = 0.8;
      }
      const node = makeCrane(layer, size, kind !== "toward" && Math.random() < 0.6);
      flight(node, pts, { size, duration, delay: i * 140, fadeOut });
    });
  };

  const finishIntro = () => {
    if (introFinished) return;
    introFinished = true;
    document.body.classList.remove("intro-lock");
    showHero();
  };

  if (!intro || reduce) {
    intro && intro.remove();
    finishIntro();
  } else {
    document.body.classList.add("intro-lock");
    $("#introRoles").textContent = D.roles.join(" · ");
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    let exiting = false;
    const exit = () => {
      if (exiting) return;
      exiting = true;
      timers.forEach(clearTimeout);
      intro.classList.add("untie", "open", "out");
      finishIntro();
      // hạc mờ dần để không che nội dung
      $("#cranes").animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
      setTimeout(() => intro.remove(), 1000);
    };
    const start = () => {
      if (exiting) return;
      launchFormation();                                      // đàn hạc chữ V bay xa phía sau
      at(400, () => intro.classList.add("untie"));            // dây buộc rơi xuống
      at(800, () => intro.classList.add("open"));             // trục mở ra (1,4s)
      at(2150, () => launchCranes(innerWidth < 600 ? 5 : 8)); // mở xong hạc mới bay, tránh dồn việc
      at(4200, exit);                                         // mở vào trang
    };
    // đợi ảnh núi + font sẵn sàng (tối đa 1,2s) để không khựng giữa chừng
    const ready = [document.fonts.ready, ...$$("img", intro).map(im => im.decode().catch(() => {}))];
    Promise.race([Promise.all(ready), new Promise(r => setTimeout(r, 1200))]).then(start);
    intro.addEventListener("click", exit);
    addEventListener("keydown", e => { if (["Escape", "Enter", " "].includes(e.key)) exit(); }, { once: true });
  }

  /* ---------- Ngày / Đêm ---------- */
  const themeBtn = $("#themeBtn");
  const setTheme = (night, save) => {
    document.documentElement.dataset.theme = night ? "night" : "day";
    themeBtn.setAttribute("aria-label", night ? "Chuyển sang ban ngày" : "Chuyển sang ban đêm");
    if (save) { try { localStorage.setItem("theme", night ? "night" : "day"); } catch {} }
    if (window.buildLandscapes) window.buildLandscapes();
  };
  if (themeBtn) {
    themeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const night = document.documentElement.dataset.theme !== "night";
      setTheme(night, true);
    });
  }
})();
