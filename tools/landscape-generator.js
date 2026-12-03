/* ==========================================================
   SƠN THỦY — núi Ngũ Hành Sơn vẽ kiểu tranh thủy mặc
   - Sống núi lởm chởm sinh bằng nhiễu (noise), không phải đường cong trơn
   - Mặt khuất bóng đậm, nét "thuân" bút lông dọc thân núi, chấm rêu trên sống núi
   - Vệt mực loang bằng SVG filter (feTurbulence), sương mù giữa các lớp
   - Cây thông kiểu Hoàng Sơn mọc trên vách đá gần
   Ảnh được vẽ một lần thành <img> nên nhẹ khi cuộn trang.
   ========================================================== */
(() => {
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const f = (n) => n.toFixed(1);
  const makeNoise = (r) => {
    const N = 512, v = Float32Array.from({ length: N }, r);
    const n1 = (x) => {
      const i = Math.floor(x), t = x - i, s = t * t * (3 - 2 * t);
      const a = v[((i % N) + N) % N], b = v[(((i + 1) % N) + N) % N];
      return a + (b - a) * s;
    };
    return (x, oct = 4) => {
      let s = 0, amp = 1, fr = 1, norm = 0;
      for (let o = 0; o < oct; o++) { s += amp * (n1(x * fr + o * 37.1) * 2 - 1); norm += amp; amp *= 0.5; fr *= 2.1; }
      return s / norm;
    };
  };
  // hình một ngọn núi: s lớn = vách dựng đứng, đỉnh bằng (kiểu cột đá Ngũ Hành Sơn)
  const bump = (t, s) => { const a = Math.abs(t); return a >= 1 ? 0 : Math.pow(1 - Math.pow(a, s), 1.35); };

  /* ---------- Bộ cảnh ----------
     peaks: [x, cao, rộng, độ dốc, phía khuất bóng (1 phải / -1 trái)]
     pines: [lớp, x, cỡ, hướng nghiêng]                                    */
  const five = (cx, scale, spread, steep = 2.2) =>
    [0.58, 0.84, 1, 0.8, 0.55].map((k, i) => [cx + (i - 2) * spread, scale * k, spread * 1.9, steep, i < 2 ? -1 : 1]);

  const PRESETS = {
    intro: {
      w: 1600, h: 760, mist: "#ffffff", layers: [
        { c: "#9aa3ac", o: 0.55, rough: 0.16, mistAfter: 0.9, peaks: [[180, 380, 460, 1.5, 1], [600, 470, 520, 1.4, 1], [1000, 440, 520, 1.5, -1], [1420, 400, 520, 1.4, 1], [800, 260, 1000, 2, 1]] },
        { c: "#4c545c", o: 0.9, rough: 0.12, mistAfter: 0.85, peaks: [...five(330, 470, 100), ...five(1290, 430, 95), [800, 120, 760, 2, 1]] },
        { c: "#26292d", o: 0.97, rough: 0.22, tint: ["#5e8b7f", 0.38], peaks: [[110, 200, 520, 1.7, 1], [430, 90, 520, 2, 1], [1180, 110, 560, 2, -1], [1540, 220, 440, 1.6, -1]] },
      ],
      pines: [[2, 140, 240, 1], [2, 260, 130, 1], [2, 1500, 210, -1], [2, 1390, 120, -1]],
    },
    introM: {
      w: 700, h: 820, mist: "#ffffff", layers: [
        { c: "#9aa3ac", o: 0.55, rough: 0.16, mistAfter: 0.9, peaks: [[110, 420, 320, 1.5, 1], [370, 500, 340, 1.5, -1], [630, 400, 320, 1.5, 1]] },
        { c: "#4c545c", o: 0.9, rough: 0.12, mistAfter: 0.85, peaks: five(350, 540, 82) },
        { c: "#26292d", o: 0.97, rough: 0.22, tint: ["#5e8b7f", 0.38], peaks: [[70, 180, 300, 1.7, 1], [630, 200, 320, 1.7, -1], [350, 70, 420, 2, 1]] },
      ],
      pines: [[2, 80, 200, 1], [2, 640, 180, -1]],
    },
    hero: {
      w: 1600, h: 320, mist: "#f4ead5", layers: [
        { c: "#2a1d16", o: 0.12, rough: 0.14, mistAfter: 0.7, peaks: [[220, 170, 380, 1.5, 1], [640, 120, 420, 1.6, 1], [1420, 190, 380, 1.5, -1], [900, 90, 800, 2, 1]] },
        { c: "#2f4a40", o: 0.24, rough: 0.1, mistAfter: 0.75, peaks: [...five(1200, 270, 62), ...five(380, 210, 52)] },
        { c: "#2a1d16", o: 0.3, rough: 0.18, mistAfter: 1, peaks: [[160, 80, 520, 1.8, 1], [800, 45, 800, 2, 1], [1500, 95, 420, 1.8, -1]] },
      ],
      pines: [[2, 1490, 120, -1], [2, 140, 90, 1]],
    },
    night: {
      w: 1600, h: 340, mist: "#e9dccb", layers: [
        { c: "#76658a", o: 0.5, rough: 0.14, mistAfter: 0.55, peaks: [[300, 210, 420, 1.5, 1], [820, 160, 600, 1.7, -1], [1350, 230, 420, 1.5, 1]] },
        { c: "#3b3150", o: 0.9, rough: 0.1, mistAfter: 0.4, peaks: [...five(1060, 290, 64), ...five(230, 240, 56)] },
        { c: "#1d1a24", o: 1, solid: true, rough: 0.18, peaks: [[300, 90, 700, 1.8, 1], [900, 60, 900, 2, 1], [1480, 150, 420, 1.8, -1]] },
      ],
      pines: [[2, 1460, 150, -1]],
    },
    footer: {
      w: 1600, h: 260, mist: "#f4ead5", layers: [
        { c: "#2a1d16", o: 0.22, rough: 0.14, mistAfter: 0.65, peaks: [[300, 170, 420, 1.5, 1], [1250, 190, 420, 1.5, -1], [800, 100, 800, 2, 1]] },
        { c: "#2a1d16", o: 0.5, rough: 0.1, mistAfter: 0.5, peaks: five(950, 210, 50) },
        { c: "#2a1d16", o: 1, solid: true, rough: 0.18, peaks: [[160, 140, 360, 1.7, 1], [650, 50, 700, 2, 1], [1150, 60, 800, 2, 1], [1520, 80, 450, 1.8, -1]] },
      ],
      pines: [[2, 150, 140, 1]],
    },

    /* ----- Bản ban đêm: núi tím dưới trăng, sương màu trời đêm ----- */
    heroNight: {
      w: 1600, h: 320, mist: "#1f1b26", layers: [
        { c: "#9b8cb5", o: 0.28, rough: 0.14, mistAfter: 0.6, peaks: [[220, 170, 380, 1.5, 1], [640, 120, 420, 1.6, 1], [1420, 190, 380, 1.5, -1], [900, 90, 800, 2, 1]] },
        { c: "#6a5b8a", o: 0.5, rough: 0.1, mistAfter: 0.6, peaks: [...five(1200, 270, 62), ...five(380, 210, 52)] },
        { c: "#120f17", o: 0.85, rough: 0.18, mistAfter: 1, peaks: [[160, 80, 520, 1.8, 1], [800, 45, 800, 2, 1], [1500, 95, 420, 1.8, -1]] },
      ],
      pines: [[2, 1490, 120, -1], [2, 140, 90, 1]], pineColor: "#0b090e",
    },
    nightNight: {
      w: 1600, h: 340, mist: "#1f1b26", layers: [
        { c: "#9b8cb5", o: 0.35, rough: 0.14, mistAfter: 0.5, peaks: [[300, 210, 420, 1.5, 1], [820, 160, 600, 1.7, -1], [1350, 230, 420, 1.5, 1]] },
        { c: "#4a3f63", o: 0.9, rough: 0.1, mistAfter: 0.35, peaks: [...five(1060, 290, 64), ...five(230, 240, 56)] },
        { c: "#1d1a24", o: 1, solid: true, rough: 0.18, peaks: [[300, 90, 700, 1.8, 1], [900, 60, 900, 2, 1], [1480, 150, 420, 1.8, -1]] },
      ],
      pines: [[2, 1460, 150, -1]],
    },
    footerNight: {
      w: 1600, h: 260, mist: "#1f1b26", layers: [
        { c: "#9b8cb5", o: 0.3, rough: 0.14, mistAfter: 0.55, peaks: [[300, 170, 420, 1.5, 1], [1250, 190, 420, 1.5, -1], [800, 100, 800, 2, 1]] },
        { c: "#5d4f78", o: 0.6, rough: 0.1, mistAfter: 0.45, peaks: five(950, 210, 50) },
        { c: "#2a1d16", o: 1, solid: true, rough: 0.18, peaks: [[160, 140, 360, 1.7, 1], [650, 50, 700, 2, 1], [1150, 60, 800, 2, 1], [1520, 80, 450, 1.8, -1]] },
      ],
      pines: [[2, 150, 140, 1]],
    },
  };

  const DEFS = `
    <filter id="tex" x="-2%" y="-6%" width="104%" height="112%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.11 0.012" numOctaves="3" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.3 0 0 0 -0.6" result="m"/>
      <feComposite in="SourceGraphic" in2="m" operator="in" result="streak"/>
      <feComponentTransfer in="SourceGraphic" result="wash"><feFuncA type="linear" slope="0.62"/></feComponentTransfer>
      <feMerge result="mix"><feMergeNode in="wash"/><feMergeNode in="streak"/></feMerge>
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="w"/>
      <feDisplacementMap in="mix" in2="w" scale="11" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="rough" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="11" result="w"/>
      <feDisplacementMap in="SourceGraphic" in2="w" scale="4" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="mist" x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation="16"/></filter>`;

  /* ---------- Cây thông ---------- */
  const pine = (x, y, size, dir, r) => {
    const lean = dir * size * 0.2;
    const pt = (t) => {
      const cx = x + lean * 1.7, cy = y - size * 0.5, ex = x + lean, ey = y - size;
      return [(1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * ex, (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * ey];
    };
    const L = [], R = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12, [px, py] = pt(t), w = size * (0.05 * (1 - t) + 0.008);
      L.push(`${f(px - w / 2)},${f(py)}`); R.unshift(`${f(px + w / 2)},${f(py)}`);
    }
    let out = `<polygon points="${L.join(" ")} ${R.join(" ")}"/>`;
    const clump = (cx, cy, s) => {
      let g = "";
      for (let i = 0; i < 12; i++) {
        g += `<ellipse cx="${f(cx + (r() - 0.5) * s * 1.7)}" cy="${f(cy + (r() - 0.5) * s * 0.38)}" rx="${f(s * (0.16 + r() * 0.12))}" ry="${f(s * (0.06 + r() * 0.035))}"/>`;
      }
      let needles = "";
      for (let i = 0; i < 18; i++) {
        const nx = cx + (r() - 0.5) * s * 1.8, top = cy - s * (0.1 + r() * 0.16);
        needles += `M${f(nx)} ${f(cy)} L${f(nx + (r() - 0.5) * s * 0.2)} ${f(top)} `;
      }
      return g + `<path d="${needles}" stroke-width="${f(Math.max(1, s * 0.025))}" fill="none"/>`;
    };
    const n = 5 + Math.floor(r() * 3);
    for (let k = 0; k < n; k++) {
      const t = 0.34 + (k / n) * 0.6 + (r() - 0.5) * 0.05;
      const [px, py] = pt(t);
      const side = r() < 0.7 ? dir : -dir;
      const len = size * (0.16 + 0.34 * (1 - t) + r() * 0.1);
      const ex = px + side * len, ey = py - len * 0.12 + r() * len * 0.1;
      out += `<path d="M${f(px)} ${f(py)} Q${f(px + side * len * 0.5)} ${f(py - len * 0.28)} ${f(ex)} ${f(ey)}" fill="none" stroke-width="${f(size * 0.02 * (1 - t * 0.55))}" stroke-linecap="round"/>`;
      out += clump(ex - side * len * 0.12, ey - size * 0.02, size * (0.13 + 0.08 * (1 - t)));
    }
    const [tx, ty] = pt(1);
    out += clump(tx, ty - size * 0.02, size * 0.15);
    return out;
  };

  /* ---------- Vẽ cả bức ---------- */
  const render = (P, seed) => {
    const { w: W, h: H } = P, base = H + 2;
    let defs = DEFS;
    const bodies = P.layers.map(() => "");
    const ridges = [];
    P.layers.forEach((L, li) => {
      const r = rng(seed * 31 + li * 7 + 1);
      const noise = makeNoise(r);
      const pts = [];
      for (let x = -24; x <= W + 24; x += 4) {
        let h = 0;
        for (const p of L.peaks) { const v = p[1] * bump((x - p[0]) / (p[2] / 2), p[3]); if (v > h) h = v; }
        const j = L.rough;
        const n = noise(x * 0.011) * h * j + noise(x * 0.05 + 100, 3) * h * j * 0.5 + noise(x * 0.19 + 300, 2) * Math.min(h, 70) * 0.07;
        pts.push([x, base - Math.max(h + n, 0), h]);
      }
      ridges.push(pts);
      const maxH = Math.max(...L.peaks.map(p => p[1])) * (1 + L.rough);
      const gid = `g${li}`;
      defs += `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(base - maxH)}" x2="0" y2="${base}">
        <stop offset="0" stop-color="${L.c}"/><stop offset=".6" stop-color="${L.c}" stop-opacity=".9"/><stop offset="1" stop-color="${L.c}" stop-opacity=".75"/></linearGradient>`;
      const shape = `M${pts.map(p => `${f(p[0])} ${f(p[1])}`).join(" L")} L${W + 24} ${H + 10} L-24 ${H + 10}Z`;
      // lớp "solid" phải liền màu với phần trang bên dưới: tô đặc rồi phủ vân mực lên
      let g = L.solid
        ? `<path d="${shape}" fill="${L.c}"/><path d="${shape}" fill="#000" fill-opacity=".35" filter="url(#tex)"/>`
        : `<path d="${shape}" fill="url(#${gid})" filter="url(#tex)"/>`;

      // mặt khuất bóng + nét thuân cho từng ngọn
      L.peaks.forEach((p) => {
        if (p[1] < 60) return;
        const span = pts.filter(q => Math.abs(q[0] - p[0]) < p[2] * 0.2);
        if (!span.length) return;
        const top = span.reduce((a, b) => (b[1] < a[1] ? b : a));
        const side = p[4] || 1, xs = top[0], ys = top[1];
        const far = xs + side * p[2] * 0.5;
        const edge = pts.filter(q => (side > 0 ? q[0] >= xs && q[0] <= far : q[0] <= xs && q[0] >= far));
        if (side < 0) edge.reverse();
        let down = "";
        for (let i = 8; i >= 0; i--) {
          const t = i / 8;
          down += ` L${f(xs + side * p[2] * (0.06 + 0.1 * t) + (r() - 0.5) * p[2] * 0.05)} ${f(ys + (base - ys) * t)}`;
        }
        const facet = `M${edge.map(q => `${f(q[0])} ${f(q[1])}`).join(" L")} L${f(far)} ${base}${down}Z`;
        g += `<path d="${facet}" fill="#000" fill-opacity=".3" filter="url(#tex)"/>`;
        let cun = "";
        const count = 4 + Math.floor(p[1] / 70);
        for (let k = 0; k < count; k++) {
          const sx = xs + (r() - 0.5) * p[2] * 0.7;
          const sp = pts.find(q => q[0] >= sx) || top;
          const len = (base - sp[1]) * (0.25 + r() * 0.35);
          const dx = (sx - xs) * 0.12 + (r() - 0.5) * 12;
          cun += `M${f(sx)} ${f(sp[1] + 6)} Q${f(sx + dx * 0.4)} ${f(sp[1] + len * 0.5)} ${f(sx + dx)} ${f(sp[1] + len)} `;
        }
        g += `<path d="${cun}" fill="none" stroke="#000" stroke-opacity=".32" stroke-width="2.4" stroke-linecap="round" filter="url(#rough)"/>`;
      });

      // đường sống núi + chấm rêu
      const crest = pts.filter(q => q[2] > 25);
      if (crest.length) {
        let d = "", moss = "";
        crest.forEach((q, i) => { d += `${i && crest[i - 1][0] === q[0] - 4 ? "L" : "M"}${f(q[0])} ${f(q[1] + 1)} `; });
        crest.forEach((q) => {
          if (r() < 0.07) {
            const k = 1 + Math.floor(r() * 3);
            for (let m = 0; m < k; m++) moss += `<ellipse cx="${f(q[0] + (r() - 0.5) * 14)}" cy="${f(q[1] + 3 + r() * 9)}" rx="${f(2 + r() * 3)}" ry="${f(1.2 + r() * 1.4)}"/>`;
          }
        });
        g += `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2.6" stroke-linejoin="round" filter="url(#rough)"/>`;
        g += `<g fill="#000" fill-opacity=".7">${moss}</g>`;
      }

      // ánh xanh ngọc trên đá gần (như tranh sơn thủy màu)
      if (L.tint) {
        const tid = `t${li}`;
        defs += `<linearGradient id="${tid}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(base - maxH)}" x2="0" y2="${base}">
          <stop offset="0" stop-color="${L.tint[0]}" stop-opacity="0"/><stop offset=".45" stop-color="${L.tint[0]}" stop-opacity="${L.tint[1] * 0.6}"/><stop offset="1" stop-color="${L.tint[0]}" stop-opacity="${L.tint[1]}"/></linearGradient>`;
        g += `<path d="${shape}" fill="url(#${tid})" filter="url(#tex)"/>`;
      }
      bodies[li] += `<g opacity="${L.o}">${g}</g>`;

      // sương mù phủ chân lớp này
      if (L.mistAfter) {
        const mid = `m${li}`, top = base - maxH * 0.55;
        defs += `<linearGradient id="${mid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${P.mist}" stop-opacity="0"/><stop offset=".55" stop-color="${P.mist}" stop-opacity="${L.mistAfter * 0.8}"/><stop offset="1" stop-color="${P.mist}" stop-opacity="${L.mistAfter}"/></linearGradient>`;
        bodies[li] += `<rect x="-30" y="${f(top)}" width="${W + 60}" height="${f(base - top + 10)}" fill="url(#${mid})"/>`;
        let puffs = "";
        for (let k = 0; k < 6; k++) {
          puffs += `<ellipse cx="${f(r() * W)}" cy="${f(base - maxH * (0.15 + r() * 0.35))}" rx="${f(120 + r() * 220)}" ry="${f(14 + r() * 26)}"/>`;
        }
        bodies[li] += `<g fill="${P.mist}" fill-opacity="${L.mistAfter * 0.85}" filter="url(#mist)">${puffs}</g>`;
      }
    });

    // thông mọc trên vách
    const pr = rng(seed * 13 + 5);
    (P.pines || []).forEach(([li, x, size, dir]) => {
      const q = ridges[li].find(p => p[0] >= x) || ridges[li][0];
      const c = P.pineColor || P.layers[li].c;
      bodies[li] += `<g fill="${c}" stroke="${c}" filter="url(#rough)">${pine(x, q[1] + size * 0.04, size, dir, pr)}</g>`;
    });

    // mỗi lớp núi là một ảnh riêng để chạy parallax
    return bodies.map(b => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice"><defs>${defs}</defs>${b}</svg>`);
  };


  /* ---------- Xuất ảnh: mở trang bake.html, kết quả nằm trong <pre> ---------- */
  const SCALE = 1.25;
  (async () => {
    const out = {};
    const draw = async (url, w, h, fade, q) => {
      const im = new Image(); im.src = url; await im.decode();
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const x = c.getContext("2d"); x.drawImage(im, 0, 0, w, h);
      if (fade) { // hero: mờ dần ở chân núi
        const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0.55, "#000"); g.addColorStop(1, "transparent");
        x.globalCompositeOperation = "destination-in"; x.fillStyle = g; x.fillRect(0, 0, w, h);
      }
      return c.toDataURL("image/webp", q);
    };
    for (const name of Object.keys(PRESETS)) {
      const P = PRESETS[name], key = name.replace(/(Night|M)$/, "");
      const layers = render(P, key.length * 97 + 3);
      for (let k = 0; k < layers.length; k++)
        out[`${name}-${k}`] = await draw("data:image/svg+xml;charset=utf-8," + encodeURIComponent(layers[k]), Math.round(P.w * SCALE), Math.round(P.h * SCALE), key === "hero", 0.72);
    }
    if (window.NOISE) out["paper"] = await draw(window.NOISE, 160, 160, false, 0.9);
    const pre = document.createElement("pre");
    pre.textContent = Object.entries(out).map(([k, v]) => `@@${k}|${v}`).join("\n");
    document.body.appendChild(pre);
  })().catch(e => { document.body.append("ERR " + e); });
})();
