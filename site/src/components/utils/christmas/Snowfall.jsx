import { useEffect, useRef } from "react";

// Повноекранний сніг на canvas: м'які кремові пластівці (частина мерехтить) + кілька
// геометричних кристалів, що обертаються, та легкий вітер. Не перехоплює кліки,
// зупиняється у фоновій вкладці, на мобільних — менше пластівців.
// При «менше руху» малює один нерухомий кадр.

const MAX_DPR = 2;

// Пластівці теплого кремового відтінку з бежево-золотою облямівкою (brand beige),
// щоб їх було видно і на темному хедері, і на білому тлі сторінки.
function makeFlakeSprite() {
  const size = 32;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,250,240,1)");
  grad.addColorStop(0.4, "rgba(255,246,228,0.95)");
  grad.addColorStop(0.68, "rgba(201,170,110,0.5)");
  grad.addColorStop(1, "rgba(201,170,110,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

// Геометричний кристал у стилі лінійної графіки логотипу: шість променів
// зі «стрілками»-шевронами та шестикутник у центрі, золото-бежева лінія.
function makeCrystalSprite() {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const r = size / 2 - 5;
  g.translate(size / 2, size / 2);
  g.lineCap = "round";
  g.lineJoin = "round";

  const shape = () => {
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);
      g.moveTo(0, -r * 0.32);
      g.lineTo(0, -r);
      // шеврон біля кінця променя
      g.moveTo(-r * 0.2, -r * 0.62);
      g.lineTo(0, -r * 0.8);
      g.lineTo(r * 0.2, -r * 0.62);
      g.restore();
    }
    // шестикутник у центрі
    for (let i = 0; i <= 6; i++) {
      const t = (i * Math.PI) / 3 + Math.PI / 6;
      const px = Math.cos(t) * r * 0.32;
      const py = Math.sin(t) * r * 0.32;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
  };

  shape();
  g.strokeStyle = "rgba(120,80,30,0.45)";
  g.lineWidth = 5.5;
  g.stroke();
  shape();
  g.strokeStyle = "rgba(243,230,200,1)";
  g.lineWidth = 2.4;
  g.stroke();
  return c;
}

const rand = (a, b) => a + Math.random() * (b - a);

function makeFlake(w, h, anywhere) {
  const z = Math.random() * Math.random(); // більшість — дрібні та далекі
  return {
    x: rand(0, w),
    y: anywhere ? rand(0, h) : rand(-20, -4),
    z,
    r: 1.2 + z * 2.8,
    vy: 18 + z * 42,
    amp: rand(6, 18),
    phase: rand(0, Math.PI * 2),
    freq: rand(0.4, 1.1),
    alpha: 0.55 + z * 0.45,
    glint: Math.random() < 0.18 ? rand(1.5, 3) : 0, // частина пластівців мерехтить
  };
}

function makeCrystal(w, h, anywhere) {
  return {
    x: rand(0, w),
    y: anywhere ? rand(0, h) : rand(-40, -16),
    size: rand(12, 20),
    rot: rand(0, Math.PI * 2),
    vr: rand(0.25, 0.7) * (Math.random() < 0.5 ? -1 : 1),
    vy: rand(26, 40),
    amp: rand(10, 24),
    phase: rand(0, Math.PI * 2),
    freq: rand(0.3, 0.6),
    alpha: rand(0.75, 0.95),
  };
}

export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const flakeSprite = makeFlakeSprite();
    const crystalSprite = makeCrystalSprite();

    let w = 0;
    let h = 0;
    let flakes = [];
    let crystals = [];
    let raf = 0;
    let last = 0;
    let time = 0;

    const targetCounts = () => {
      const area = w * h;
      return mobile.matches
        ? { flakes: Math.min(45, Math.round(area / 9000)), crystals: 2 }
        : { flakes: Math.min(140, Math.round(area / 11000)), crystals: 6 };
    };

    const fill = (list, count, make) => {
      while (list.length < count) list.push(make(w, h, true));
      list.length = count;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const counts = targetCounts();
      fill(flakes, counts.flakes, makeFlake);
      fill(crystals, counts.crystals, makeCrystal);
      for (const p of [...flakes, ...crystals]) if (p.x > w) p.x = rand(0, w);
    };

    // Вітер: повільна суміш двох хвиль, без різких поривів (px/с)
    const wind = (t) => 14 * Math.sin(t * 0.11) + 7 * Math.sin(t * 0.047 + 1.3);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        const x = f.x + Math.sin(time * f.freq + f.phase) * f.amp;
        const d = f.r * 2.6; // спрайт має м'яке світіння навколо ядра
        ctx.globalAlpha = f.glint
          ? f.alpha * (0.55 + 0.45 * Math.sin(time * f.glint + f.phase))
          : f.alpha;
        ctx.drawImage(flakeSprite, x - d / 2, f.y - d / 2, d, d);
      }
      for (const c of crystals) {
        const x = c.x + Math.sin(time * c.freq + c.phase) * c.amp;
        ctx.globalAlpha = c.alpha;
        ctx.save();
        ctx.translate(x, c.y);
        ctx.rotate(c.rot);
        ctx.drawImage(crystalSprite, -c.size / 2, -c.size / 2, c.size, c.size);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const step = (dt) => {
      time += dt;
      const wv = wind(time);
      const wrap = (p, make, pad) => {
        if (p.y > h + pad) Object.assign(p, make(w, h, false));
        if (p.x < -pad * 2) p.x += w + pad * 4;
        else if (p.x > w + pad * 2) p.x -= w + pad * 4;
      };
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.x += wv * (0.4 + f.z) * dt;
        wrap(f, makeFlake, 10);
      }
      for (const c of crystals) {
        c.y += c.vy * dt;
        c.x += wv * 0.9 * dt;
        c.rot += c.vr * dt;
        wrap(c, makeCrystal, 24);
      }
    };

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05); // без стрибків після пауз
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const start = () => {
      stop();
      if (reducedMotion.matches) {
        draw(); // один нерухомий кадр
        return;
      }
      if (document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onResize = () => {
      resize();
      if (!raf) draw();
    };

    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    start();

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", start);
    mobile.addEventListener("change", onResize);

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", start);
      mobile.removeEventListener("change", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}
