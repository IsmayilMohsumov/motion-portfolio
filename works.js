// 16 motion. Hər iş: draw(c, t, W, H), t saniyə ilə (0..dur), en həmişə 1000 vahiddir.
const WORKS = (() => {
  const C = {
    blue: '#2B3BFF', tomato: '#FF4B2E', lime: '#E3F24B', pink: '#FFB3D1',
    green: '#0E3B2E', ink: '#111318', paper: '#F7F7F5', sky: '#BFE0FF',
  };
  const TAU = Math.PI * 2;
  const { sin, cos, abs, min, max, floor, PI, hypot } = Math;
  const clamp = (x, a = 0, b = 1) => min(b, max(a, x));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const lerp = (a, b, p) => a + (b - a) * p;
  const out = (p) => 1 - (1 - p) ** 4;
  const io = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
  const back = (p) => 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2;
  const mod = (a, n) => ((a % n) + n) % n;
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
  const fill = (c, col, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); };
  const circle = (c, x, y, r) => { c.beginPath(); c.arc(x, y, max(0, r), 0, TAU); c.fill(); };
  const box = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, max(0, w), max(0, h), min(r, max(0, w) / 2, max(0, h) / 2)); c.fill(); };
  const font = (c, size, weight = 700, wide = false) => { c.font = `${weight} ${wide ? 'expanded ' : ''}${size}px Archivo, Arial, sans-serif`; };
  const text = (c, s, x, y, align = 'left', base = 'alphabetic') => { c.textAlign = align; c.textBaseline = base; c.fillText(s, x, y); };

  // Sözü verilən enə sığdırır, hər hərfin yerini və ölçüsünü qaytarır.
  function letters(c, word, width, weight = 900, wide = true) {
    font(c, 100, weight, wide); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    const size = (100 * width) / c.measureText(word).width;
    font(c, size, weight, wide);
    return { size, cap: size * 0.69, list: [...word].map((ch, i) => ({ ch, x: c.measureText(word.slice(0, i)).width, w: c.measureText(ch).width })) };
  }
  function cursor(c, x, y, s = 1) {
    c.save(); c.translate(x, y); c.scale(s, s); c.beginPath();
    [[0, 0], [0, 62], [15, 48], [26, 73], [38, 68], [27, 43], [47, 43]].forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
    c.closePath(); c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = C.ink; c.fill(); c.restore();
  }

  // ---------- 1. Kinetik yazı
  function kinetic(c, t, W, H) {
    const B = 1.2, n = floor(t / B), u = t - n * B, cy = H / 2;
    if (n === 0) {
      fill(c, C.tomato, W, H); c.fillStyle = C.ink;
      const L = letters(c, 'MAKE', 760);
      L.list.forEach((l, i) => {
        const p = out(seg(u, i * 0.09, 0.5 + i * 0.09)), q = seg(u, 1.0, 1.2) ** 3;
        c.fillText(l.ch, 120 + l.x, cy + L.cap / 2 + (1 - p) * H - q * H);
      });
    } else if (n === 1) {
      fill(c, C.ink, W, H); c.fillStyle = C.paper;
      const p = out(seg(u, 0, 0.6)), L = letters(c, 'FRAMES', 600);
      c.save(); c.translate(W / 2, cy); c.scale(lerp(1.9, 1, p), lerp(1.9, 1, p));
      c.globalAlpha = p; L.list.forEach((l) => c.fillText(l.ch, l.x - 300, L.cap / 2)); c.restore();
      c.strokeStyle = C.lime; c.lineWidth = 9;
      const bw = lerp(560, 370, p), bh = lerp(330, 165, p), k = 60;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => {
        const x = W / 2 + a * bw, y = cy + b * bh;
        c.beginPath(); c.moveTo(x - a * k, y); c.lineTo(x, y); c.lineTo(x, y - b * k); c.stroke();
      });
    } else if (n === 2) {
      fill(c, C.lime, W, H);
      const L = letters(c, 'MOVE', 860), p = out(seg(u, 0, 0.75));
      for (let g = 7; g >= 0; g--) {
        c.globalAlpha = g ? 0.12 * (1 - p * 0.9) : 1; c.fillStyle = g ? C.blue : C.ink;
        L.list.forEach((l, i) => {
          const d = (1 - out(seg(u - i * 0.035, 0, 0.75))) * 900;
          c.fillText(l.ch, 70 + l.x + d + g * d * 0.09, cy + L.cap / 2);
        });
      }
      c.globalAlpha = 1; c.fillStyle = C.ink; c.fillRect(70, cy + L.cap / 2 + 36, 860 * io(seg(u, 0.35, 0.95)), 12);
    } else {
      fill(c, C.blue, W, H);
      const L = letters(c, 'REPEAT', 780), p = back(seg(u, 0, 0.6)), step = L.cap * 1.42 * p;
      for (const r of [-2, 2, -1, 1, 0]) {
        c.fillStyle = r ? C.paper : C.lime; c.globalAlpha = r ? (abs(r) === 1 ? 0.5 : 0.22) : 1;
        L.list.forEach((l) => c.fillText(l.ch, 110 + l.x, cy + L.cap / 2 + r * step));
      }
    }
  }

  // ---------- 2. Bildirişlər
  const NOTES = [
    ['Maya', 'Booked it, we fly Saturday!', C.tomato], ['Weather', 'Lisbon: 24°, sunny', '#FFB020'],
    ['Calendar', 'Design review in 15 min', C.blue], ['Leo', 'The new video looks great', '#12A36B'],
  ];
  function notes(c, t, W, H) {
    fill(c, C.pink, W, H);
    const S = 1.5, k = floor(t / S), p = back(seg(t - k * S, 0.1, 0.75)), N = 4;
    c.fillStyle = C.ink; font(c, 210, 800, true);
    text(c, '09:41', W / 2, 330, 'center');
    for (let d = N; d >= 0; d--) {
      const pos = d - 1 + p; // 0 = ən öndəki kart
      const [name, msg, col] = NOTES[mod(k - d, N)];
      const s = 1 - max(0, pos) * 0.07, y = pos < 0 ? lerp(700, H + 180, -pos) : 700 + pos * 78 * 1.0;
      const a = pos > 2.2 ? clamp(1 - (pos - 2.2) / 0.8) : 1;
      if (a <= 0) continue;
      c.save(); c.translate(W / 2, y); c.scale(s, s); c.globalAlpha = a;
      c.shadowColor = 'rgba(90,20,50,.22)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
      c.fillStyle = '#fff'; box(c, -420, -105, 840, 210, 52); c.shadowColor = 'transparent';
      c.globalAlpha = a * clamp(1 - max(0, pos) * 1.6);
      c.fillStyle = col; box(c, -380, -62, 124, 124, 36);
      c.fillStyle = '#fff'; font(c, 66, 800); text(c, name[0], -318, 3, 'center', 'middle');
      c.fillStyle = C.ink; font(c, 46, 700); text(c, name, -224, -14);
      c.fillStyle = '#5a5f69'; font(c, 40, 500); text(c, msg, -224, 44);
      c.restore();
    }
  }

  // ---------- 3. Elastik şrift
  function stretch(c, t, W, H) {
    fill(c, C.green, W, H);
    const word = [...'EUROPE'], rows = 5, pad = 36, gap = 14, a = (t / 5) * TAU;
    const hs = Array.from({ length: rows }, (_, r) => 1 + 0.62 * sin(a + r * 1.25)), hsum = hs.reduce((x, y) => x + y);
    let y = pad; const availH = H - pad * 2 - gap * (rows - 1);
    font(c, 200, 900, true); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    const m = word.map((ch) => c.measureText(ch));
    for (let r = 0; r < rows; r++) {
      const h = (hs[r] / hsum) * availH;
      const ws = word.map((_, i) => 1 + 0.72 * sin(a + i * 1.05 - r * 0.7)), sum = ws.reduce((x, q) => x + q);
      const availW = W - pad * 2 - gap * (word.length - 1); let x = pad;
      word.forEach((ch, i) => {
        const w = (ws[i] / sum) * availW, b = m[i];
        const bw = b.actualBoundingBoxLeft + b.actualBoundingBoxRight, bh = b.actualBoundingBoxAscent + b.actualBoundingBoxDescent;
        c.save(); c.translate(x, y); c.scale(w / bw, h / bh);
        c.fillStyle = r === 2 ? C.pink : C.lime; c.fillText(ch, b.actualBoundingBoxLeft, b.actualBoundingBoxAscent); c.restore();
        x += w + gap;
      });
      y += h + gap;
    }
  }

  // ---------- 4. Nöqtəli maye
  function halftone(c, t, W, H) {
    fill(c, C.tomato, W, H); c.fillStyle = C.pink;
    const a = (t / 9) * TAU, st = 25;
    const blobs = [[0.5 + 0.34 * cos(a), 0.5 + 0.3 * sin(2 * a), 150], [0.5 + 0.36 * cos(a + 2.2), 0.5 + 0.34 * sin(a + 1), 125], [0.5 + 0.3 * sin(2 * a + 1), 0.5 + 0.36 * cos(a), 105], [0.5 + 0.42 * sin(a + 4), 0.5 + 0.2 * cos(3 * a), 90]];
    for (let j = 0, y = st / 2; y < H + st; y += st * 0.866, j++) for (let x = (j % 2) * st / 2; x < W + st; x += st) {
      let f = 0; for (const [bx, by, r] of blobs) f += (r * r) / ((x - bx * W) ** 2 + (y - by * H) ** 2 + 900);
      circle(c, x, y, 2 + 12.5 * clamp((f - 0.28) / 1.15) ** 0.8);
    }
  }

  // ---------- 5. Statistika
  const BARS = [22, 31, 27, 40, 36, 52, 47, 61, 58, 74, 83, 100];
  function chart(c, t, W, H) {
    fill(c, C.paper, W, H);
    const g = io(seg(t, 0.2, 2.6)) * (1 - io(seg(t, 5.3, 6.1)));
    c.fillStyle = '#5a5f69'; font(c, 44, 500); text(c, 'Monthly views', 80, 130);
    c.fillStyle = C.ink; font(c, 168, 800, true);
    text(c, Math.round(128400 * g).toString().replace(/\B(?=(\d{3})+$)/g, ','), 72, 290);
    const x0 = 80, w = (W - 160 - 11 * 16) / 12, base = H - 130, mh = 690;
    BARS.forEach((v, i) => {
      const p = back(seg(t, 0.2 + i * 0.12, 1.2 + i * 0.12)) * (1 - io(seg(t, 5.2 + i * 0.03, 5.8 + i * 0.03)));
      const h = max(10, (v / 100) * mh * p), x = x0 + i * (w + 16);
      c.fillStyle = i === 11 ? C.tomato : C.blue; c.globalAlpha = i === 11 ? 1 : 0.25 + 0.75 * (i / 11);
      box(c, x, base - h, w, h, 14);
    });
    c.globalAlpha = 1; c.fillStyle = '#5a5f69'; font(c, 36, 500); text(c, 'January', 80, H - 62); text(c, 'December', W - 80, H - 62, 'right');
  }

  // ---------- 6. Qlobus
  const CITY = { Baku: [40.4, 49.9], Istanbul: [41, 29], Berlin: [52.5, 13.4], Rome: [41.9, 12.5], Paris: [48.9, 2.35], Madrid: [40.4, -3.7], London: [51.5, -0.1], Stockholm: [59.3, 18.1] };
  const vec = (la, lo) => { la *= PI / 180; lo *= PI / 180; return [cos(la) * sin(lo), sin(la), cos(la) * cos(lo)]; };
  function globe(c, t, W, H) {
    fill(c, C.ink, W, H);
    const R = 820, cx = W / 2, cy = 870, yaw = ((23 + 6 * sin((t / 10) * TAU)) * PI) / 180, tilt = (24 * PI) / 180;
    const proj = ([x, y, z]) => {
      const x1 = x * cos(yaw) - z * sin(yaw), z1 = x * sin(yaw) + z * cos(yaw);
      return [cx + R * x1, cy - R * (y * cos(tilt) - z1 * sin(tilt)), y * sin(tilt) + z1 * cos(tilt)];
    };
    const g = c.createRadialGradient(cx, cy - 250, 80, cx, cy, R); g.addColorStop(0, '#26349f'); g.addColorStop(1, '#171c46');
    c.fillStyle = g; circle(c, cx, cy, R);
    c.fillStyle = '#8f9bff';
    for (let la = -30; la <= 85; la += 4) {
      const n = Math.max(1, Math.round(90 * cos((la * PI) / 180)));
      for (let k = 0; k < n; k++) { const [x, y, z] = proj(vec(la, (k / n) * 360)); if (z > 0 && y < H + 5) { c.globalAlpha = 0.15 + 0.5 * z; circle(c, x, y, 2.6); } }
    }
    c.globalAlpha = 1; c.lineCap = 'round';
    const A = vec(...CITY.Baku);
    Object.entries(CITY).forEach(([name, ll], i) => {
      const B = vec(...ll);
      if (i) {
        const s0 = 0.4 + i * 0.55, p = io(seg(t, s0, s0 + 1.5)), q = io(seg(t, 8.2, 9.5));
        const om = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]);
        c.strokeStyle = i % 2 ? C.lime : C.tomato; c.lineWidth = 6; c.beginPath();
        if (p > q) for (let k = 0; k <= 40; k++) {
          const u = lerp(q, p, k / 40), f = sin((1 - u) * om) / sin(om), h = sin(u * om) / sin(om), l = 1 + 0.13 * sin(u * PI);
          const [x, y] = proj(A.map((a, j) => (a * f + B[j] * h) * l)); k ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        if (p > q) c.stroke();
      }
    });
    // Adlar xətlərin üstündə qalsın deyə ayrıca çəkilir.
    Object.entries(CITY).forEach(([name, ll], i) => {
      const B = vec(...ll);
      const a = i ? back(seg(t, 1.7 + i * 0.55, 2.1 + i * 0.55)) * (1 - seg(t, 9.2, 9.7)) : 1, [x, y] = proj(B);
      if (a > 0) {
        c.fillStyle = '#fff'; circle(c, x, y, (i ? 9 : 14) * a); c.globalAlpha = clamp(a); font(c, i ? 32 : 44, 700);
        const left = ['London', 'Paris', 'Madrid'].includes(name); const tx = x + (left ? -20 : 20), ty = y + (name === 'Paris' ? 30 : name === 'London' ? 2 : name === 'Istanbul' ? 42 : i ? 12 : 54);
        c.textAlign = left ? 'right' : 'left'; c.lineJoin = 'round'; c.lineWidth = 10; c.strokeStyle = '#1d2673'; c.strokeText(name, tx, ty); c.fillText(name, tx, ty); c.globalAlpha = 1;
      }
    });
  }

  // ---------- 7. Sonsuz pilləkən
  function stairs(c, t, W, H) {
    fill(c, C.lime, W, H);
    const T = 0.9, u = (t % T) / T, S = 250, D = 105, r = 50, bx = 430, by = 400, hop = 215;
    c.fillStyle = C.blue;
    for (let i = -3; i <= 5; i++) c.fillRect(bx + (i - 0.5 - u) * S, by + (i - u) * D, S + 1, H * 2);
    const at = (v) => [bx + (v - u) * S, by + (v - u) * D + D * 0 - 4 * hop * mod(v, 1) * (1 - mod(v, 1))];
    for (let g = 9; g > 0; g--) { const [x, y] = at(u - g * 0.11); c.globalAlpha = 0.32 * (1 - g / 10); c.fillStyle = C.ink; circle(c, x, y - r, r * 0.92); }
    c.globalAlpha = 1;
    const [x, y] = at(u), e = min(u, 1 - u), sq = e < 0.09 ? 1 - e / 0.09 : 0, sp = e >= 0.09 ? abs(u - 0.5) * 0.28 : 0.11 * (1 - sq);
    c.save(); c.translate(x, y); c.scale(1 + 0.32 * sq - sp * 0.6, 1 - 0.34 * sq + sp); c.fillStyle = C.tomato; circle(c, 0, -r, r); c.restore();
  }

  // ---------- 8. Xalça
  const CG = { w: 33, h: 41 };
  function rug(x, y) {
    const dx = abs(x - 16), dy = abs(y - 20), ex = 16 - dx, ey = 20 - dy, e = min(ex, ey);
    const red = '#A51E2D', navy = '#15234B', sand = '#E9D8B4', gold = '#DE9A2B', teal = '#1F6F6B';
    if (e === 0) return navy; if (e === 1) return (x + y) % 2 ? sand : red; if (e === 2) return navy;
    if (e === 3) return sand; if (e === 4) return (ex === e ? dy : dx) % 4 < 2 ? gold : teal; if (e === 5) return sand;
    const cy = dy <= 7 ? dy : abs(dy - 11), m = dx + cy;
    if (dy <= 7) { if (m === 0) return sand; if (m <= 1) return red; if (m <= 3) return gold; if (m === 4) return navy; if (m <= 6) return sand; if (m === 7) return teal; if (m === 8) return navy; }
    else if (m <= 1) return gold; else if (m === 2) return navy; else if (m === 3) return sand;
    return (dx + dy) % 6 === 0 && (dx - dy + 60) % 6 === 0 ? gold : red;
  }
  function carpet(c, t, W, H) {
    fill(c, '#15234B', W, H);
    const s = W / CG.w, oy = (H - CG.h * s) / 2;
    for (let y = -1; y <= CG.h; y++) for (let x = 0; x < CG.w; x++) {
      const d = (abs(x - 16) + abs(y - 20)) / 36, p = back(seg(t, d * 2.6, d * 2.6 + 0.6)) * (1 - io(seg(t, 5.6 + d * 1.5, 6.1 + d * 1.5)));
      if (p <= 0.01) continue;
      const k = min(p, 1.12) * s * 0.94; c.fillStyle = rug(x, clamp(y, 0, CG.h - 1));
      c.save(); c.translate((x + 0.5) * s, oy + (y + 0.5) * s); c.rotate((1 - min(1, p)) * 1.6); c.fillRect(-k / 2, -k / 2, k, k); c.restore();
    }
  }

  // ---------- 9. Axtarış
  const QUERY = 'cheapest city in europe', HITS = ['Krakow', 'Budapest', 'Porto'];
  function search(c, t, W, H) {
    fill(c, C.sky, W, H);
    const n = floor(seg(t, 0.6, 2.8) * QUERY.length) * (t < 6.1 ? 1 : 0) || 0;
    const shown = t < 6.1 ? n : floor((1 - seg(t, 6.1, 6.6)) * QUERY.length), open = back(seg(t, 2.9, 3.5)) * (1 - io(seg(t, 5.7, 6.1)));
    const y = lerp(H / 2 - 60, 70, clamp(open)), x = 110, w = 780;
    c.shadowColor = 'rgba(20,60,110,.2)'; c.shadowBlur = 36; c.shadowOffsetY = 12; c.fillStyle = '#fff';
    box(c, x, y, w, 120 + 300 * max(0, open), 56); c.shadowColor = 'transparent';
    c.strokeStyle = C.blue; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.arc(x + 62, y + 56, 20, 0, TAU); c.moveTo(x + 77, y + 71); c.lineTo(x + 92, y + 86); c.stroke();
    font(c, 48, 600); c.fillStyle = C.ink; const s = QUERY.slice(0, shown); text(c, s, x + 124, y + 62, 'left', 'middle');
    if ((t > 0.6 && t < 2.8) || t % 1 < 0.55) { c.fillStyle = C.blue; c.fillRect(x + 130 + c.measureText(s).width, y + 32, 5, 56); }
    HITS.forEach((h, i) => {
      const p = out(seg(t, 3.15 + i * 0.14, 3.75 + i * 0.14)) * (1 - seg(t, 5.6, 5.8)); if (p <= 0) return;
      const ry = y + 138 + i * 90 + (1 - p) * 40; c.globalAlpha = p;
      const hot = i === 1 ? seg(t, 4.5, 4.7) : 0; if (hot) { c.fillStyle = C.lime; c.globalAlpha = p * hot; box(c, x + 22, ry - 4, w - 44, 80, 30); c.globalAlpha = p; }
      c.fillStyle = [C.tomato, C.blue, '#12A36B'][i]; circle(c, x + 72, ry + 36, 18); c.fillStyle = C.ink; font(c, 42, 600); text(c, h, x + 124, ry + 38, 'left', 'middle'); c.globalAlpha = 1;
    });
    const cp = io(seg(t, 3.7, 4.5)) * (1 - io(seg(t, 5.3, 6))); cursor(c, lerp(1040, 640, cp), lerp(H + 40, 320, cp), 0.95);
  }

  // ---------- 10. Səyahət tətbiqi
  const TRIPS = [['The Alps', '4 days by train'], ['Adriatic Sea', '7 days sailing'], ['Prague', '3 days on foot']];
  function scene(c, k, w, h) {
    if (k === 0) {
      c.fillStyle = C.sky; c.fillRect(0, 0, w, h); c.fillStyle = C.lime; circle(c, w * 0.74, h * 0.25, 46);
      [['#7C8CFF', 0.35, [0, 0.75, 0.28, 0.3, 0.55, 0.72, 0.8, 0.38, 1, 0.65]], [C.blue, 1, [0, 0.6, 0.2, 0.82, 0.48, 0.46, 0.75, 0.85, 1, 0.7]]].forEach(([col, , p]) => {
        c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i] * w, p[i + 1] * h); c.lineTo(w, h); c.fill();
      });
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(w * 0.48, h * 0.46); c.lineTo(w * 0.395, h * 0.57); c.lineTo(w * 0.45, h * 0.55); c.lineTo(w * 0.49, h * 0.61); c.lineTo(w * 0.53, h * 0.55); c.lineTo(w * 0.57, h * 0.59); c.fill();
    } else if (k === 1) {
      c.fillStyle = C.pink; c.fillRect(0, 0, w, h); c.fillStyle = C.tomato; circle(c, w * 0.32, h * 0.56, 84);
      c.fillStyle = '#0F7C8A'; c.fillRect(0, h * 0.58, w, h); c.fillStyle = '#fff';
      c.beginPath(); c.moveTo(w * 0.64, h * 0.2); c.lineTo(w * 0.64, h * 0.64); c.lineTo(w * 0.83, h * 0.64); c.fill(); c.beginPath(); c.moveTo(w * 0.62, h * 0.28); c.lineTo(w * 0.62, h * 0.64); c.lineTo(w * 0.5, h * 0.64); c.fill();
      c.fillStyle = C.ink; c.beginPath(); c.moveTo(w * 0.47, h * 0.67); c.lineTo(w * 0.85, h * 0.67); c.lineTo(w * 0.78, h * 0.76); c.lineTo(w * 0.54, h * 0.76); c.fill();
    } else {
      c.fillStyle = '#FFC861'; c.fillRect(0, 0, w, h); c.fillStyle = C.green;
      [[0.08, 0.16, 0.5], [0.3, 0.13, 0.3], [0.48, 0.2, 0.58], [0.74, 0.15, 0.4]].forEach(([x, bw, y]) => {
        c.fillRect(x * w, y * h, bw * w, h); c.beginPath(); c.moveTo((x - 0.015) * w, y * h); c.lineTo((x + bw / 2) * w, (y - 0.2) * h); c.lineTo((x + bw + 0.015) * w, y * h); c.fill();
      });
      c.fillRect(0, h * 0.86, w, h); c.fillStyle = C.lime; [[0.13, 0.6], [0.345, 0.42], [0.53, 0.68], [0.61, 0.68], [0.795, 0.52]].forEach(([x, y]) => box(c, x * w, y * h, 22, 42, 11));
    }
  }
  function phone(c, t, W, H) {
    fill(c, C.blue, W, H);
    const S = 2.4, k = floor(t / S), u = t - k * S, pos = k + io(seg(u, 1.55, 2.4));
    c.translate(W / 2, H / 2 + 60 + 10 * sin((t / 7.2) * TAU)); c.rotate(-0.1 + 0.025 * sin((t / 7.2) * TAU));
    const w = 590, h = 1180; c.shadowColor = 'rgba(0,0,40,.4)'; c.shadowBlur = 60; c.shadowOffsetY = 26; c.fillStyle = C.ink; box(c, -w / 2 - 20, -h / 2 - 20, w + 40, h + 40, 104); c.shadowColor = 'transparent';
    c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 84); c.clip(); c.fillStyle = C.paper; c.fillRect(-w / 2, -h / 2, w, h);
    const cw = w - 64, ch = 560, ih = 400, gap = 34;
    for (let d = -1; d <= 2; d++) {
      const idx = floor(pos) + d, y = -h / 2 + 200 + (idx - pos) * (ch + gap), [a, b] = TRIPS[mod(idx, 3)];
      c.save(); c.translate(-cw / 2, y); c.fillStyle = '#fff'; box(c, 0, 0, cw, ch, 44); c.beginPath(); c.roundRect(0, 0, cw, ch, 44); c.clip();
      c.save(); c.beginPath(); c.rect(0, 0, cw, ih); c.clip(); scene(c, mod(idx, 3), cw, ih); c.restore();
      c.fillStyle = C.ink; font(c, 46, 700); text(c, a, 34, ih + 70); c.fillStyle = '#5a5f69'; font(c, 34, 500); text(c, b, 34, ih + 120);
      const like = idx === k ? back(seg(u, 0.7, 1.05)) : idx < k ? 1 : 0, hs = idx === k ? 1 + 0.35 * sin(PI * seg(u, 0.65, 1.1)) : 1;
      c.translate(cw - 66, ih + 76); c.scale(hs, hs); c.beginPath(); c.moveTo(0, 24); c.bezierCurveTo(-46, -8, -24, -38, 0, -16); c.bezierCurveTo(24, -38, 46, -8, 0, 24);
      c.lineWidth = 5; c.strokeStyle = like > 0.5 ? C.tomato : '#a9adb5'; c.stroke(); if (like > 0.5) { c.fillStyle = C.tomato; c.fill(); }
      c.restore();
    }
    c.fillStyle = C.paper; c.fillRect(-w / 2, -h / 2, w, 172); c.fillStyle = C.ink; font(c, 58, 800, true); text(c, 'Trips', -w / 2 + 38, -h / 2 + 142); box(c, -80, -h / 2 + 20, 160, 44, 22);
  }

  // ---------- 11. Düymə
  function button(c, t, W, H) {
    fill(c, '#E4E6FF', W, H);
    const cx = W / 2, cy = H / 2, sh = io(seg(t, 1.25, 1.65)) * (1 - io(seg(t, 4.3, 4.75))), w = lerp(470, 160, sh), ok = out(seg(t, 3.05, 3.4)) * (1 - seg(t, 4.3, 4.6));
    const press = 1 - 0.07 * sin(PI * seg(t, 1.0, 1.25)) + 0.12 * sin(PI * seg(t, 3.05, 3.45));
    const b = seg(t, 3.1, 3.9); if (b > 0 && b < 1) for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU, r = 95 + out(b) * (i % 2 ? 230 : 170); c.fillStyle = [C.tomato, C.blue, C.pink, '#12A36B'][i % 4]; circle(c, cx + cos(a) * r, cy + sin(a) * r, 15 * (1 - b));
    }
    c.save(); c.translate(cx, cy); c.scale(press, press); c.shadowColor = 'rgba(30,35,110,.28)'; c.shadowBlur = 34; c.shadowOffsetY = 14; c.fillStyle = C.ink; box(c, -w / 2, -80, w, 160, 80); c.shadowColor = 'transparent';
    if (ok > 0) { c.globalAlpha = clamp(ok); c.fillStyle = '#12A36B'; box(c, -w / 2, -80, w, 160, 80); }
    c.globalAlpha = 1 - clamp(sh * 3); c.fillStyle = '#fff'; font(c, 66, 700); text(c, 'Send', 0, 4, 'center', 'middle'); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    const l = seg(t, 1.6, 3.0); if (l > 0 && l < 1) { c.strokeStyle = C.lime; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, 50, -PI / 2 + l * 5, -PI / 2 + l * 5 + max(0.05, io(l) * TAU)); c.stroke(); }
    const q = seg(t, 3.15, 3.5); if (q > 0 && t < 4.5) {
      c.globalAlpha = 1 - seg(t, 4.2, 4.4); c.strokeStyle = '#fff'; c.lineWidth = 15; c.beginPath(); c.moveTo(-34, 3); const p1 = min(1, q / 0.35), p2 = seg(q, 0.35, 1); c.lineTo(-34 + 24 * p1, 3 + 25 * p1); if (p2) c.lineTo(-10 + 46 * p2, 28 - 52 * p2); c.stroke();
    }
    c.restore();
    const m = io(seg(t, 0.1, 0.95)) * (1 - io(seg(t, 1.45, 2.3))); cursor(c, lerp(880, 585, m), lerp(890, 525, m), 1.15 * (1 - 0.12 * sin(PI * seg(t, 1, 1.25))));
  }

  // ---------- 12. Hissəciklər
  const HELLO = ['SALAM', 'CIAO', 'HALLO', 'HOLA'], NP = 1700; let clouds;
  function sample() {
    const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 562; const g = cv.getContext('2d', { willReadFrequently: true }), r = rng(7);
    return HELLO.map((w) => {
      g.clearRect(0, 0, 1000, 562); g.fillStyle = '#000'; const L = letters(g, w, 820); g.fillText(w, 90, 281 + L.cap / 2);
      const d = g.getImageData(0, 0, 1000, 562).data, pts = []; let guard = 0;
      while (pts.length < NP && guard++ < 4e5) { const x = floor(r() * 1000), y = floor(r() * 562); if (d[(y * 1000 + x) * 4 + 3] > 128) pts.push([x, y]); }
      return pts;
    });
  }
  const PR = (() => { const r = rng(3); return Array.from({ length: NP }, () => [r(), r(), r()]); })();
  function particles(c, t, W, H) {
    fill(c, C.ink, W, H); clouds ||= sample();
    const S = 2.2, k = floor(t / S), u = t - k * S, A = clouds[k], B = clouds[(k + 1) % 4], col = [C.lime, C.pink, C.sky, C.tomato];
    for (let i = 0; i < NP; i++) {
      const [a, b, z] = PR[i], p = io(seg(u, 0.9 + a * 0.35, 1.8 + a * 0.4)), arc = sin(p * PI) * (50 + 190 * b), an = z * TAU + p * 2.5;
      c.fillStyle = col[i % 4]; circle(c, lerp(A[i][0], B[i][0], p) + cos(an) * arc, lerp(A[i][1], B[i][1], p) + sin(an) * arc, 3.2 + 2.6 * b);
    }
  }

  // ---------- 13. Dalğa
  function cubes(c, t, W, H) {
    fill(c, C.tomato, W, H); const N = 11, a = 43, b = 25, ph = (t / 4) * TAU;
    for (let s = 0; s <= 2 * (N - 1); s++) for (let i = max(0, s - N + 1); i <= min(s, N - 1); i++) {
      const j = s - i, d = hypot(i - 5, j - 5), v = 0.5 + 0.5 * sin(d * 0.95 - ph), h = 40 + 190 * v;
      const x = W / 2 + (i - j) * a, y = 340 + (i + j) * b - h + 60;
      const quad = (col, p) => { c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); p.forEach(([q, w], n) => (n ? c.lineTo(q, w) : c.moveTo(q, w))); c.closePath(); c.fill(); c.stroke(); };
      quad(C.ink, [[x - a, y], [x, y + b], [x, y + b + h], [x - a, y + h]]); quad('#3A1420', [[x + a, y], [x, y + b], [x, y + b + h], [x + a, y + h]]);
      quad(v > 0.8 ? C.lime : v > 0.45 ? C.pink : '#FFE4EE', [[x, y - b], [x + a, y], [x, y + b], [x - a, y]]);
    }
  }

  // ---------- 14. Milçək
  function fly(c, t, W, H) {
    fill(c, '#FFD23F', W, H); const a = (t / 6) * TAU;
    const pos = (q) => [W / 2 + 360 * cos(q) + 40 * sin(5 * q), 400 + 260 * sin(2 * q) + 28 * cos(7 * q)], [fx, fy] = pos(a);
    const lean = (fx - W / 2) / 360;
    c.save(); c.translate(W / 2, H); c.transform(1, 0, -lean * 0.12, 1, 0, 0); c.scale(1, 1 + 0.02 * sin(a * 4));
    c.fillStyle = C.blue; c.beginPath(); c.moveTo(-330, 40); c.bezierCurveTo(-340, -420, -230, -640, 0, -640); c.bezierCurveTo(230, -640, 340, -420, 330, 40); c.fill();
    const blink = min(...[0.9, 3.1, 3.4, 5.2].map((b) => clamp(abs(t - b) / 0.09))), ey = -400;
    for (const s of [-1, 1]) {
      const ex = s * 112, dx = fx - W / 2 - ex, dy = fy - H - ey, d = hypot(dx, dy) || 1, m = min(42, d * 0.16);
      c.save(); c.translate(ex, ey); c.scale(1, max(0.06, blink)); c.fillStyle = '#fff'; circle(c, 0, 0, 92); c.fillStyle = C.ink; circle(c, (dx / d) * m, (dy / d) * m, 44); c.fillStyle = '#fff'; circle(c, (dx / d) * m + 15, (dy / d) * m - 16, 12); c.restore();
    }
    const near = clamp(1 - (hypot(fx - W / 2, fy - 560) - 180) / 260); c.fillStyle = C.ink; c.beginPath(); c.ellipse(lean * 26, -215, lerp(46, 34, near), lerp(12, 46, near), 0, 0, TAU); c.fill(); c.restore();
    c.fillStyle = C.ink; for (let g = 1; g < 15; g++) { const [x, y] = pos(a - g * 0.045); c.globalAlpha = 0.5 * (1 - g / 15); circle(c, x, y, 4); } c.globalAlpha = 1;
    c.fillStyle = '#fff'; const f = 0.5 + 0.5 * sin(t * TAU * 12); for (const s of [-1, 1]) { c.save(); c.translate(fx, fy - 8); c.rotate(s * lerp(0.5, 1.1, f)); c.beginPath(); c.ellipse(0, -24, 13, 27, 0, 0, TAU); c.fill(); c.restore(); }
    c.fillStyle = C.ink; circle(c, fx, fy, 20);
  }

  // ---------- 15. Həndəsə
  const TILES = (() => { const r = rng(21); return Array.from({ length: 16 }, () => ({ k: floor(r() * 3), r: floor(r() * 4), d: r() > 0.5 ? 1 : -1, c: floor(r() * 5) })); })();
  const PAIRS = [[C.blue, C.pink], [C.lime, C.green], [C.tomato, '#FFE4EE'], [C.ink, C.lime], [C.sky, C.blue]];
  function geometry(c, t, W, H) {
    const s = W / 4, S = 1.6;
    TILES.forEach((q, i) => {
      const x = i % 4, y = floor(i / 4), k = floor(t / S), dl = (x + y) * 0.07, p = k + io(seg(t - k * S, 0.15 + dl, 0.95 + dl)), [bg, fg] = PAIRS[q.c];
      c.save(); c.translate((x + 0.5) * s, (y + 0.5) * s); c.beginPath(); c.rect(-s / 2, -s / 2, s + 0.6, s + 0.6); c.clip(); c.fillStyle = bg; c.fillRect(-s / 2, -s / 2, s + 1, s + 1); c.rotate((q.r + q.d * p) * PI / 2); c.fillStyle = fg;
      const h = s / 2; c.beginPath();
      if (q.k === 0) { c.moveTo(-h, -h); c.arc(-h, -h, s, 0, PI / 2); c.fill(); }
      else if (q.k === 1) { c.arc(-h, 0, h, -PI / 2, PI / 2); c.fill(); c.beginPath(); c.arc(0, 0, h, -PI / 2, PI / 2); c.fill(); }
      else { c.arc(-h, -h, h, 0, PI / 2); c.lineTo(-h, -h); c.fill(); c.beginPath(); c.arc(h, h, h, PI, PI * 1.5); c.lineTo(h, h); c.fill(); }
      c.restore();
    });
  }


  // ---------- 16. Açıq server: dünyanın hər yerindən serverə giriş cəhdləri, sonra firewall bağlayır
  const ORIG = (() => { const r = rng(42); return Array.from({ length: 64 }, () => [lerp(-50, 70, r()), r() * 360, r()]); })();
  function openServer(c, t, W, H) {
    fill(c, '#070b1a', W, H);
    const R = 520, cx = W / 2, cy = H - 150, yaw = 0.35 * sin((t / 10) * TAU), tilt = 0.32;
    const proj = ([x, y, z]) => {
      const x1 = x * cos(yaw) - z * sin(yaw), z1 = x * sin(yaw) + z * cos(yaw);
      return [cx + R * x1, cy - R * (y * cos(tilt) - z1 * sin(tilt)), y * sin(tilt) + z1 * cos(tilt)];
    };
    const halo = c.createRadialGradient(cx, cy, R * 0.7, cx, cy, R * 1.35); halo.addColorStop(0, 'rgba(56,120,255,.35)'); halo.addColorStop(1, 'rgba(56,120,255,0)');
    c.fillStyle = halo; circle(c, cx, cy, R * 1.35);
    const g = c.createRadialGradient(cx - 120, cy - 200, 40, cx, cy, R); g.addColorStop(0, '#1d2f7a'); g.addColorStop(1, '#0b1238');
    c.fillStyle = g; circle(c, cx, cy, R);
    c.fillStyle = '#7f95ff';
    for (let la = -80; la <= 80; la += 5) {
      const n = max(1, Math.round(64 * cos((la * PI) / 180)));
      for (let k = 0; k < n; k++) { const [x, y, z] = proj(vec(la, (k / n) * 360)); if (z > 0) { c.globalAlpha = 0.12 + 0.5 * z; circle(c, x, y, 3); } }
    }
    c.globalAlpha = 1;
    const sx = cx, sy = cy - R + 10, shield = back(seg(t, 6.9, 7.5)), closed = t > 7.1;
    const ring = 150 * clamp(shield, 0, 1.2);
    // Giriş cəhdləri: hər nöqtə 2,5 saniyədə bir "atəş" edir (10 saniyəlik dövrə tam sığır).
    ORIG.forEach(([la, lo, f]) => {
      const [ox, oy, oz] = proj(vec(la, lo)); if (oz < 0.15) return;
      const p = mod(t / 2.5 + f, 1), born = t - p * 2.5;
      if (born < 0.2 || born > 8.2) return;
      const blocked = born + 1.1 > 7.1, mx = (ox + sx) / 2, my = min(oy, sy) - 220;
      const at = (u) => [(1 - u) ** 2 * ox + 2 * (1 - u) * u * mx + u * u * sx, (1 - u) ** 2 * oy + 2 * (1 - u) * u * my + u * u * sy];
      const u = clamp(p / 0.44);
      let stop = 1;
      if (blocked) { const [ex, ey] = at(u); if (hypot(ex - sx, ey - sy) < ring) stop = u; }
      c.strokeStyle = blocked ? 'rgba(227,242,75,.6)' : 'rgba(255,75,46,.75)'; c.lineWidth = 4.5; c.lineCap = 'round';
      c.beginPath(); for (let k = 0; k <= 24; k++) { const v = max(0, u - 0.35) + (min(u, stop) - max(0, u - 0.35)) * (k / 24); const [x, y] = at(v); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
      c.fillStyle = '#ff8a6b'; circle(c, ox, oy, 9 * (1 - p));
      const [hx, hy] = at(min(u, stop)); c.fillStyle = blocked ? C.lime : C.tomato;
      if (u < 1) circle(c, hx, hy, 9);
      if (blocked && stop < 1) { c.globalAlpha = 1 - seg(p, 0.3, 0.6); c.strokeStyle = C.lime; c.lineWidth = 3; c.beginPath(); c.arc(hx, hy, 8 + 40 * seg(p, 0.2, 0.6), 0, TAU); c.stroke(); c.globalAlpha = 1; }
    });
    // Server
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(sx, sy + 8, 110, 22, 0, 0, TAU); c.fill();
    c.fillStyle = '#d9dde8'; box(c, sx - 80, sy - 190, 160, 196, 16);
    for (let k = 0; k < 3; k++) {
      const y = sy - 176 + k * 60; c.fillStyle = '#1a2033'; box(c, sx - 66, y, 132, 48, 8);
      const on = closed ? 1 : 0.5 + 0.5 * sin(t * 14 + k * 2);
      c.fillStyle = closed ? C.lime : C.tomato; c.globalAlpha = 0.35 + 0.65 * on; circle(c, sx + 44, y + 24, 7); c.globalAlpha = 1;
      c.fillStyle = '#3b4560'; for (let b = 0; b < 4; b++) box(c, sx - 52 + b * 16, y + 14, 8, 20, 3);
    }
    if (shield > 0) { c.globalAlpha = 0.12 * clamp(shield); c.fillStyle = C.lime; circle(c, sx, sy - 90, ring); c.globalAlpha = clamp(shield); c.strokeStyle = C.lime; c.lineWidth = 6; c.beginPath(); c.arc(sx, sy - 90, ring, 0, TAU); c.stroke(); c.globalAlpha = 1; }
    // Port nişanı
    const label = closed ? 'PORT 22 · CLOSED' : 'PORT 22 · OPEN';
    font(c, 34, 800); const lw = c.measureText(label).width + 48;
    c.fillStyle = closed ? C.lime : C.tomato; box(c, sx - lw / 2, sy - 268, lw, 58, 29);
    c.fillStyle = closed ? C.ink : '#fff'; text(c, label, sx, sy - 228, 'center');
    // Sayğac
    const n = floor(12480 * out(seg(t, 0.3, 7.1)));
    c.fillStyle = '#8b93ad'; font(c, 34, 700); text(c, 'LOGIN ATTEMPTS', 80, 104);
    c.fillStyle = '#fff'; font(c, 120, 900); text(c, n.toLocaleString('en-US'), 74, 224);
    c.fillStyle = closed ? C.lime : C.tomato; font(c, 34, 700); text(c, closed ? 'Firewall on · 0 getting in' : 'Bots found it in 4 minutes', 80, 276);
    // Dövrün əvvəli və sonu yumşaq keçid
    const veil = max(1 - seg(t, 0, 0.45), seg(t, 9.4, 10));
    if (veil > 0) { c.globalAlpha = veil; fill(c, '#070b1a', W, H); c.globalAlpha = 1; }
  }

  const wide = 16 / 9, tall = 4 / 5;
  return [
    { title: 'Open server', type: 'Data or map', ratio: tall, dur: 10, still: 5.5, draw: openServer, alt: 'Login attempts from all over the globe fly into a server until a firewall shield closes the port' },
    { title: 'Make frames move', type: 'Kinetic type', ratio: wide, dur: 4.8, still: 1.9, draw: kinetic, alt: 'The words “make frames move, repeat” slam onto the screen one by one' },
    { title: 'Notifications', type: 'Product demo', ratio: tall, dur: 6, still: 1.2, draw: notes, alt: 'Phone notifications stack up on a lock screen' },
    { title: 'Elastic type', type: 'Kinetic type', ratio: 1, dur: 5, still: 1, draw: stretch, alt: 'The letters of “Europe” stretch and squeeze' },
    { title: 'Halftone liquid', type: 'Character or pattern', ratio: wide, dur: 9, still: 2, draw: halftone, alt: 'Blobs made of dots merge and separate' },
    { title: 'Growing chart', type: 'Data or map', ratio: tall, dur: 6.5, still: 4, draw: chart, alt: 'A bar chart grows while a counter climbs' },
    { title: 'Flight map', type: 'Data or map', ratio: 1, dur: 10, still: 7.5, draw: globe, alt: 'Routes draw themselves from Baku to cities across Europe on a globe' },
    { title: 'Endless stairs', type: 'Character or pattern', ratio: wide, dur: 0.9, still: 0.4, draw: stairs, alt: 'A ball bounces down stairs that never end' },
    { title: 'Woven carpet', type: 'Character or pattern', ratio: tall, dur: 8.4, still: 4.5, draw: carpet, alt: 'A carpet pattern weaves outward from its centre' },
    { title: 'Search', type: 'Product demo', ratio: wide, dur: 7, still: 5, draw: search, alt: 'A question is typed into a search bar and results open' },
    { title: 'Travel app', type: 'Product demo', ratio: tall, dur: 7.2, still: 1.3, draw: phone, alt: 'Trip cards scroll on a phone and get liked' },
    { title: 'Send button', type: 'Product demo', ratio: 1, dur: 5.2, still: 3.7, draw: button, alt: 'A button is clicked, loads and turns into a check mark' },
    { title: 'Hello, world', type: 'Kinetic type', ratio: wide, dur: 8.8, still: 0.4, draw: particles, alt: 'Particles form greetings in different languages' },
    { title: 'Block wave', type: 'Character or pattern', ratio: 1, dur: 4, still: 1, draw: cubes, alt: 'Isometric columns rise and fall like a wave' },
    { title: 'The fly', type: 'Character or pattern', ratio: 1, dur: 6, still: 2, draw: fly, alt: 'A blue character follows a fly with its eyes' },
    { title: 'Geometry', type: 'Character or pattern', ratio: 1, dur: 6.4, still: 0.6, draw: geometry, alt: 'Colourful geometric tiles rotate into new patterns' },
  ];
})();
