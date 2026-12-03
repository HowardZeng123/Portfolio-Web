/* ==========================================================
   SƠN THỦY — hiển thị các lớp núi đã vẽ sẵn trong assets/landscape/
   Ảnh được xuất từ tools/landscape-generator.js (mở tools/bake.html).
   ========================================================== */
(() => {
  const LAYERS = 3;
  const NIGHT = new Set(["hero", "night", "footer"]);     // cảnh có bản ban đêm
  const lands = [...document.querySelectorAll("[data-land]")].map((el) => ({ el, key: el.dataset.land, imgs: [] }));

  const nameOf = (key) => {
    if (key === "intro") return innerWidth < 700 ? "introM" : "intro";
    return NIGHT.has(key) && document.documentElement.dataset.theme === "night" ? `${key}Night` : key;
  };
  const build = () => lands.forEach((L) => {
    if (!L.el.isConnected) return;
    const name = nameOf(L.key);
    for (let i = 0; i < LAYERS; i++) {
      let img = L.imgs[i];
      if (!img) {
        img = L.imgs[i] = new Image();
        img.alt = "";
        img.decoding = "async";
        L.el.appendChild(img);
      }
      const src = `assets/landscape/${name}-${i}.webp`;
      if (img.getAttribute("src") !== src) img.src = src;
    }
  });
  window.buildLandscapes = build;
  build();

  /* ---------- Parallax: lớp xa trôi chậm, lớp gần trôi nhanh ---------- */
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let mx = 0, tx = 0, raf = 0;
  const apply = () => {
    raf = 0;
    tx += (mx - tx) * 0.12;
    const vh = innerHeight;
    // đọc vị trí trước, ghi transform sau để không ép trình duyệt tính layout nhiều lần
    const rects = lands.map((L) => (L.el.isConnected ? L.el.getBoundingClientRect() : null));
    lands.forEach((L, n) => {
      const r = rects[n];
      if (!r || r.bottom < -100 || r.top > vh + 100) return;
      const s = (r.top + r.height / 2 - vh / 2) / vh;
      L.imgs.forEach((img, i) => {
        const d = i / (LAYERS - 1);
        img.style.transform = `translate3d(${(-tx * (6 + 26 * d)).toFixed(1)}px, ${(s * (34 * (1 - d) + 6)).toFixed(1)}px, 0)`;
      });
    });
    if (Math.abs(mx - tx) > 0.002) kick();
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(apply); };
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - 0.5; kick(); } }, { passive: true });
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", () => { build(); kick(); });
  kick();
})();
