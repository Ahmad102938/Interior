import {
  CanvasTexture,
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RGBAFormat,
  RepeatWrapping,
  SRGBColorSpace,
  type Texture,
} from "three";
import { blurHeight, heightToNormal, heightToRoughness, lumaHeight } from "./heightmaps";

/**
 * Small procedural textures generated once on the client. They add the surface
 * variation that keeps flat PBR materials from looking "CG". Replace with
 * photographic KTX2 textures in public/textures/ when available.
 */
const cache = new Map<string, Texture>();

function make(key: string, size: number, draw: (ctx: CanvasRenderingContext2D, size: number) => void, repeat = 1, srgb = true) {
  const hit = cache.get(key);
  if (hit) return hit;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, size);
  const tex = new CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 8;
  if (srgb) tex.colorSpace = SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}

// Deterministic PRNG so textures are identical between sessions.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** Speckled aggregate — concrete, gravel, earth. */
export function speckle(key: string, base: string, tones: string[], density = 0.35, size = 512, repeat = 1) {
  return make(`speckle:${key}`, size, (ctx, s) => {
    const r = rng(key.length * 7919 + 13);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, s, s);
    const count = Math.floor(s * s * density * 0.02);
    for (let i = 0; i < count; i++) {
      ctx.globalAlpha = 0.08 + r() * 0.25;
      ctx.fillStyle = tones[Math.floor(r() * tones.length)];
      const d = 1 + r() * 3;
      ctx.fillRect(r() * s, r() * s, d, d);
    }
    // Soft large-scale blotches for tonal variation.
    for (let i = 0; i < 18; i++) {
      ctx.globalAlpha = 0.05;
      ctx.fillStyle = tones[i % tones.length];
      ctx.beginPath();
      ctx.arc(r() * s, r() * s, s * (0.1 + r() * 0.25), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }, repeat);
}

/** Photovoltaic module: 6×12 cells, silver busbars, thin frame gap. */
export function pvModules(cols = 2, rows = 6) {
  return make(`pv:${cols}x${rows}`, 1024, (ctx, s) => {
    ctx.fillStyle = "#c9ced4";
    ctx.fillRect(0, 0, s, s);
    const mw = s / cols;
    const mh = s / rows;
    for (let m = 0; m < cols; m++) {
      for (let n = 0; n < rows; n++) {
        const x0 = m * mw + 3;
        const y0 = n * mh + 3;
        const w = mw - 6;
        const h = mh - 6;
        ctx.fillStyle = "#0b1422";
        ctx.fillRect(x0, y0, w, h);
        const cx = 6;
        const cy = 10;
        for (let i = 0; i < cx; i++) {
          for (let j = 0; j < cy; j++) {
            const px = x0 + (i * w) / cx + 1;
            const py = y0 + (j * h) / cy + 1;
            const g = ctx.createLinearGradient(px, py, px + w / cx, py + h / cy);
            g.addColorStop(0, "#14233a");
            g.addColorStop(1, "#0c1726");
            ctx.fillStyle = g;
            ctx.fillRect(px, py, w / cx - 2, h / cy - 2);
          }
        }
        ctx.strokeStyle = "rgba(190,200,215,0.35)";
        ctx.lineWidth = 1;
        for (let i = 1; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(x0 + (i * w) / 4, y0);
          ctx.lineTo(x0 + (i * w) / 4, y0 + h);
          ctx.stroke();
        }
      }
    }
  });
}

/**
 * One solar module as seen from a distance: silver frame, blue cells, light
 * busbars. Brighter than `pvModules` so arrays still read as solar at the
 * scale of the neighbourhood and in dusk light.
 */
export function solarModule() {
  return make("solar-module", 256, (ctx, s) => {
    ctx.fillStyle = "#cfd5dc";
    ctx.fillRect(0, 0, s, s);
    const pad = 8;
    const cols = 6;
    const rows = 10;
    const w = (s - pad * 2) / cols;
    const h = (s - pad * 2) / rows;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = pad + i * w;
        const y = pad + j * h;
        const g = ctx.createLinearGradient(x, y, x + w, y + h);
        g.addColorStop(0, "#2d5f9e");
        g.addColorStop(1, "#173a68");
        ctx.fillStyle = g;
        ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
      }
    }
    ctx.fillStyle = "rgba(205,215,230,0.45)";
    for (let i = 1; i < 3; i++) ctx.fillRect(pad + (i * (s - pad * 2)) / 3 - 1, pad, 2, s - pad * 2);
  });
}

/** Warm oak planks. */
export function wood(repeat = 1) {
  return make(`wood:${repeat}`, 512, (ctx, s) => {
    const r = rng(42);
    const plank = s / 8;
    for (let i = 0; i < 8; i++) {
      const tone = 150 + Math.floor(r() * 30);
      ctx.fillStyle = `rgb(${tone + 30},${tone - 5},${tone - 55})`;
      ctx.fillRect(0, i * plank, s, plank);
      for (let g = 0; g < 40; g++) {
        ctx.globalAlpha = 0.08;
        ctx.strokeStyle = "#5a3a20";
        ctx.beginPath();
        const y = i * plank + r() * plank;
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(s * 0.3, y + r() * 4 - 2, s * 0.6, y + r() * 4 - 2, s, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = "#3a2615";
      ctx.fillRect(0, i * plank, s, 1);
      ctx.fillRect(r() * s, i * plank, 1, plank);
      ctx.globalAlpha = 1;
    }
  }, repeat);
}

/** Trapezoidal metal roof / wall sheeting. */
export function corrugated(base = "#9aa1a8", repeat = 1) {
  return make(`corr:${base}:${repeat}`, 256, (ctx, s) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 16; i++) {
      const x = (i * s) / 16;
      const g = ctx.createLinearGradient(x, 0, x + s / 16, 0);
      g.addColorStop(0, "rgba(255,255,255,0.18)");
      g.addColorStop(0.3, "rgba(0,0,0,0.0)");
      g.addColorStop(0.8, "rgba(0,0,0,0.22)");
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, s / 16, s);
    }
  }, repeat);
}

/** Large-format stone tile with subtle veining. */
export function stone(repeat = 1) {
  return make(`stone:${repeat}`, 512, (ctx, s) => {
    const r = rng(7);
    ctx.fillStyle = "#d9d2c6";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 26; i++) {
      ctx.globalAlpha = 0.06 + r() * 0.06;
      ctx.strokeStyle = "#8f877a";
      ctx.lineWidth = 0.5 + r() * 1.5;
      ctx.beginPath();
      let x = r() * s;
      let y = r() * s;
      ctx.moveTo(x, y);
      for (let k = 0; k < 6; k++) {
        x += (r() - 0.3) * 90;
        y += (r() - 0.5) * 60;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = "#b5ac9d";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, s / 2, s / 2);
    ctx.strokeRect(s / 2, 0, s / 2, s / 2);
    ctx.strokeRect(0, s / 2, s / 2, s / 2);
    ctx.strokeRect(s / 2, s / 2, s / 2, s / 2);
    ctx.globalAlpha = 1;
  }, repeat);
}

/** Concrete block masonry, stretcher bond, with mortar joints. */
export function blocks(repeat = 1) {
  return make(`blocks:${repeat}`, 512, (ctx, s) => {
    const r = rng(91);
    ctx.fillStyle = "#b9b4aa"; // mortar
    ctx.fillRect(0, 0, s, s);
    const rows = 8;
    const bh = s / rows;
    const bw = s / 2;
    for (let i = 0; i < rows; i++) {
      const off = i % 2 ? bw / 2 : 0;
      for (let j = -1; j < 3; j++) {
        const x = j * bw + off;
        const t = 140 + Math.floor(r() * 26);
        ctx.fillStyle = `rgb(${t},${t - 4},${t - 12})`;
        ctx.fillRect(x + 3, i * bh + 3, bw - 6, bh - 6);
        for (let k = 0; k < 60; k++) {
          ctx.globalAlpha = 0.15;
          ctx.fillStyle = r() > 0.5 ? "#6f6a62" : "#d1cbc0";
          ctx.fillRect(x + 3 + r() * (bw - 6), i * bh + 3 + r() * (bh - 6), 2, 2);
        }
        ctx.globalAlpha = 1;
      }
    }
  }, repeat);
}

/**
 * Board-formed architectural concrete: 2.4 m × 1.2 m panels, tie holes,
 * soft tonal variation. One texture tile = 4.8 m × 4.8 m of facade.
 */
export function concretePanels() {
  return make("concrete-panels", 1024, (ctx, s) => {
    const r = rng(1234);
    ctx.fillStyle = "#c9c4bb";
    ctx.fillRect(0, 0, s, s);
    const cols = 2;
    const rows = 4;
    const pw = s / cols;
    const ph = s / rows;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const t = 188 + Math.floor(r() * 22) - 11;
        ctx.fillStyle = `rgb(${t},${t - 4},${t - 10})`;
        ctx.fillRect(i * pw, j * ph, pw, ph);
        // Mottling
        for (let k = 0; k < 220; k++) {
          ctx.globalAlpha = 0.05 + r() * 0.06;
          ctx.fillStyle = r() > 0.5 ? "#8e897f" : "#e2ded6";
          const rad = 2 + r() * 14;
          ctx.beginPath();
          ctx.arc(i * pw + r() * pw, j * ph + r() * ph, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        // Vertical streaks (weathering)
        for (let k = 0; k < 6; k++) {
          ctx.globalAlpha = 0.05;
          ctx.fillStyle = "#7d786f";
          ctx.fillRect(i * pw + r() * pw, j * ph, 1 + r() * 3, ph * (0.4 + r() * 0.6));
        }
        ctx.globalAlpha = 1;
        // Tie holes: 3 × 2 per panel
        for (let a = 0; a < 3; a++) {
          for (let b = 0; b < 2; b++) {
            const x = i * pw + pw * (0.18 + a * 0.32);
            const y = j * ph + ph * (0.28 + b * 0.44);
            ctx.fillStyle = "#77736b";
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#a9a49a";
            ctx.beginPath();
            ctx.arc(x - 1, y - 1, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        // Panel joints
        ctx.fillStyle = "rgba(90,86,80,0.3)";
        ctx.fillRect(i * pw, j * ph, pw, 2);
        ctx.fillRect(i * pw, j * ph, 2, ph);
      }
    }
  });
}

/** Large-format stone paving, 1.2 m modules, dark joints. One tile = 4.8 m. */
export function paving() {
  return make("paving", 512, (ctx, s) => {
    const r = rng(77);
    const n = 4;
    const c = s / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const t = 96 + Math.floor(r() * 22);
        ctx.fillStyle = `rgb(${t},${t + 2},${t + 6})`;
        ctx.fillRect(i * c, j * c, c, c);
        for (let k = 0; k < 120; k++) {
          ctx.globalAlpha = 0.08;
          ctx.fillStyle = r() > 0.5 ? "#2e3134" : "#8b8f94";
          ctx.fillRect(i * c + r() * c, j * c + r() * c, 2, 2);
        }
        ctx.globalAlpha = 1;
      }
    }
    ctx.strokeStyle = "#1e2124";
    ctx.lineWidth = 3;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath();
      ctx.moveTo(i * c, 0);
      ctx.lineTo(i * c, s);
      ctx.moveTo(0, i * c);
      ctx.lineTo(s, i * c);
      ctx.stroke();
    }
  });
}

/** Painted plant and vehicles: fine scratches, chips to primer, dust run-down. Near-white, tinted by the material. */
export function wornPaint() {
  return make("worn-paint", 512, (ctx, s) => {
    const r = rng(907);
    ctx.fillStyle = "#f4f2ee";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 46; i++) {
      const x = r() * s;
      const w = 6 + r() * 40;
      const g = ctx.createLinearGradient(x, 0, x + w, 0);
      g.addColorStop(0, "rgba(110,96,74,0)");
      g.addColorStop(0.5, `rgba(110,96,74,${0.05 + r() * 0.1})`);
      g.addColorStop(1, "rgba(110,96,74,0)");
      ctx.fillStyle = g;
      ctx.fillRect(x, r() * s * 0.6, w, s * (0.2 + r() * 0.5));
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < 170; i++) {
      ctx.strokeStyle = r() > 0.5 ? "rgba(255,255,255,0.35)" : "rgba(80,72,60,0.28)";
      const x = r() * s;
      const y = r() * s;
      const a = (r() - 0.5) * 0.7;
      const l = 8 + r() * 46;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      ctx.stroke();
    }
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = r() > 0.4 ? "rgba(84,70,58,0.75)" : "rgba(60,58,56,0.7)";
      ctx.beginPath();
      ctx.ellipse(r() * s, r() * s, 1 + r() * 4, 0.8 + r() * 2.2, r() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

/** Plain wool weave, near-white: chairs and sofas until the fabric photo arrives. */
export function weave() {
  return make("weave", 256, (ctx, s) => {
    const r = rng(151);
    for (let y = 0; y < s; y += 4) {
      for (let x = 0; x < s; x += 4) {
        const t = ((x + y) / 4) % 2 ? 214 : 188;
        const v = t + Math.floor(r() * 26);
        ctx.fillStyle = `rgb(${v},${v - 1},${v - 4})`;
        ctx.fillRect(x, y, 4, 4);
      }
    }
  });
}

/** A drawing-office screen: plan linework, side panel, toolbar. */
export function deskScreen() {
  return make("desk-screen", 256, (ctx, s) => {
    const r = rng(37);
    ctx.fillStyle = "#101a29";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#22344d";
    ctx.fillRect(0, 0, s, s * 0.09);
    ctx.fillRect(s * 0.76, s * 0.09, s * 0.24, s);
    ctx.strokeStyle = "#a9c6e6";
    ctx.lineWidth = 2;
    ctx.strokeRect(s * 0.1, s * 0.22, s * 0.54, s * 0.6);
    for (let i = 0; i < 9; i++) {
      const x = s * (0.12 + r() * 0.36);
      const y = s * (0.24 + r() * 0.4);
      ctx.strokeRect(x, y, s * (0.06 + r() * 0.12), s * (0.06 + r() * 0.14));
    }
    ctx.strokeStyle = "#d8b77a";
    ctx.beginPath();
    ctx.moveTo(s * 0.1, s * 0.52);
    ctx.lineTo(s * 0.64, s * 0.52);
    ctx.stroke();
    for (let i = 0; i < 11; i++) {
      ctx.fillStyle = i % 4 ? "#6f8cab" : "#d8b77a";
      ctx.fillRect(s * 0.79, s * (0.15 + i * 0.07), s * (0.07 + r() * 0.1), s * 0.018);
    }
  });
}

/** Hot-dip galvanising: soft crystalline spangle in slightly different greys. */
export function spangle() {
  return make("spangle", 256, (ctx, s) => {
    const r = rng(433);
    ctx.fillStyle = "#dcdee0";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 520; i++) {
      const x = r() * s;
      const y = r() * s;
      const t = 196 + Math.floor(r() * 56);
      ctx.fillStyle = `rgba(${t},${t + 2},${t + 4},0.6)`;
      ctx.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + r();
        const d = 6 + r() * 13;
        ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
      }
      ctx.fill();
    }
  });
}

/** Brushed / anodised aluminium: fine streaks along v. */
export function brushed() {
  return make("brushed", 256, (ctx, s) => {
    const r = rng(619);
    ctx.fillStyle = "#e6e8ea";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.16)" : "rgba(120,126,132,0.16)";
      ctx.fillRect(r() * s, r() * s - s * 0.3, 1, s * (0.3 + r() * 0.7));
    }
  });
}

/** Asphalt: dark binder, exposed stone, sealed cracks and a paler wheel-worn sheen. One tile = 6 m. */
export function asphalt() {
  return make("asphalt", 512, (ctx, s) => {
    const r = rng(271);
    ctx.fillStyle = "#77797c";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 9000; i++) {
      const t = 80 + Math.floor(r() * 100);
      ctx.fillStyle = `rgba(${t},${t},${t + 3},0.55)`;
      ctx.fillRect(r() * s, r() * s, 1 + r() * 1.6, 1 + r() * 1.6);
    }
    ctx.strokeStyle = "rgba(34,35,37,0.75)";
    for (let i = 0; i < 4; i++) {
      ctx.lineWidth = 1.5 + r() * 1.5;
      let x = r() * s;
      let y = r() * s;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 9; k++) ctx.lineTo((x += (r() - 0.5) * 60), (y += 8 + r() * 26));
      ctx.stroke();
    }
  });
}

/** Compacted site ground: graded earth, stones and crossing tyre tracks. One tile = 12 m. */
export function siteEarth() {
  return make("site-earth", 1024, (ctx, s) => {
    const r = rng(83);
    ctx.fillStyle = "#8f8573";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 60; i++) {
      const x = r() * s;
      const y = r() * s;
      const d = 40 + r() * 130;
      const g = ctx.createRadialGradient(x, y, 0, x, y, d);
      const c = r() > 0.5 ? "164,152,130" : "104,94,78";
      g.addColorStop(0, `rgba(${c},0.3)`);
      g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(x - d, y - d, d * 2, d * 2);
    }
    const track = (x0: number, bend: number, vertical: boolean) => {
      for (let t = -10; t < s + 10; t += 7) {
        const off = x0 + Math.sin((t / s) * Math.PI * 2) * bend;
        for (const lane of [0, 150]) {
          ctx.fillStyle = "rgba(72,64,52,0.4)";
          if (vertical) ctx.fillRect(off + lane, t, 34, 4);
          else ctx.fillRect(t, off + lane, 4, 34);
        }
      }
    };
    track(180, 26, true);
    track(620, 34, true);
    track(390, 30, false);
    for (let i = 0; i < 2600; i++) {
      const t = 90 + Math.floor(r() * 100);
      ctx.fillStyle = `rgba(${t},${t - 6},${t - 18},0.6)`;
      const d = 1 + r() * r() * 5;
      ctx.beginPath();
      ctx.ellipse(r() * s, r() * s, d, d * 0.75, r() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

/** A spray of pointed leaves on a stem, transparent around them (alpha-tested foliage). */
export function leafSpray() {
  return make("leaf-spray", 256, (ctx, s) => {
    const r = rng(311);
    // Leaf-coloured but invisible background: mipmaps must not bleed black into the edges.
    ctx.fillStyle = "rgba(190,196,170,0.004)";
    ctx.fillRect(0, 0, s, s);
    ctx.lineCap = "round";
    const leaf = (x: number, y: number, angle: number, len: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      const t = 185 + Math.floor(r() * 60);
      ctx.fillStyle = `rgb(${t - 8},${t},${t - 28})`;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(len * 0.38, -len * 0.25, len * 0.3, -len * 0.75, 0, -len);
      ctx.bezierCurveTo(-len * 0.3, -len * 0.75, -len * 0.38, -len * 0.25, 0, 0);
      ctx.fill();
      ctx.strokeStyle = "rgba(90,100,60,0.55)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -len * 0.9);
      ctx.stroke();
      ctx.restore();
    };
    ctx.strokeStyle = "#7d7050";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(s / 2, s);
    ctx.lineTo(s / 2, s * 0.2);
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const y = s * (0.94 - i * 0.115);
      const len = s * (0.36 - i * 0.018);
      leaf(s / 2, y, 0.95 + (r() - 0.5) * 0.4, len);
      leaf(s / 2, y - s * 0.04, -0.95 + (r() - 0.5) * 0.4, len);
    }
    leaf(s / 2, s * 0.3, 0, s * 0.28);
  });
}

/** Distant office windows at night for the city backdrop. */
export function cityWindows() {
  return make("city-windows", 256, (ctx, s) => {
    const r = rng(5);
    ctx.fillStyle = "#0d1522";
    ctx.fillRect(0, 0, s, s);
    const cols = 16;
    const rows = 32;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        if (r() < 0.38) {
          ctx.fillStyle = r() < 0.7 ? "#f2c98a" : "#c9dcf2";
          ctx.globalAlpha = 0.5 + r() * 0.5;
          ctx.fillRect(i * (s / cols) + 3, j * (s / rows) + 2, s / cols - 6, s / rows - 4);
        }
      }
    }
    ctx.globalAlpha = 1;
  });
}

/** Commercial carpet tiles: 0.5 m tiles, quarter-turned, flecked. One texture = 2 m. */
export function carpet() {
  return make("carpet", 512, (ctx, s) => {
    const r = rng(303);
    const n = 4;
    const c = s / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const t = 92 + Math.floor(r() * 12);
        ctx.fillStyle = `rgb(${t},${t + 1},${t + 4})`;
        ctx.fillRect(i * c, j * c, c, c);
        // Directional pile stripes, quarter-turned per tile
        ctx.globalAlpha = 0.12;
        ctx.strokeStyle = "#8a8f96";
        for (let k = 0; k < 18; k++) {
          ctx.beginPath();
          const o = (k / 18) * c;
          if ((i + j) % 2) {
            ctx.moveTo(i * c + o, j * c);
            ctx.lineTo(i * c + o, j * c + c);
          } else {
            ctx.moveTo(i * c, j * c + o);
            ctx.lineTo(i * c + c, j * c + o);
          }
          ctx.stroke();
        }
        for (let k = 0; k < 260; k++) {
          ctx.globalAlpha = 0.18;
          ctx.fillStyle = r() > 0.5 ? "#2c2f33" : "#9aa0a8";
          ctx.fillRect(i * c + r() * c, j * c + r() * c, 1.5, 1.5);
        }
        ctx.globalAlpha = 1;
      }
    }
  });
}

/** Light terrazzo: warm white base with stone chips in three sizes. */
export function terrazzo(repeat = 1) {
  return make(`terrazzo:${repeat}`, 512, (ctx, s) => {
    const r = rng(2718);
    ctx.fillStyle = "#e6e1d8";
    ctx.fillRect(0, 0, s, s);
    const chips = ["#b9b2a6", "#8f877b", "#d3cabb", "#6f6a63", "#c7b8a0"];
    for (let i = 0; i < 2600; i++) {
      ctx.globalAlpha = 0.55 + r() * 0.4;
      ctx.fillStyle = chips[Math.floor(r() * chips.length)];
      const d = r() < 0.85 ? 1 + r() * 2.5 : 3 + r() * 5;
      ctx.beginPath();
      ctx.ellipse(r() * s, r() * s, d, d * (0.6 + r() * 0.4), r() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }, repeat);
}

/** Walnut: dark warm grain; `fluted` adds 20 vertical half-round flutes per tile. */
export function walnut(fluted = false, repeat = 1) {
  return make(`walnut:${fluted}:${repeat}`, 512, (ctx, s) => {
    const r = rng(fluted ? 64 : 63);
    ctx.fillStyle = "#6b4630";
    ctx.fillRect(0, 0, s, s);
    for (let g = 0; g < 160; g++) {
      ctx.globalAlpha = 0.07 + r() * 0.06;
      ctx.strokeStyle = r() > 0.5 ? "#3d2516" : "#8a5d3e";
      ctx.lineWidth = 0.6 + r() * 1.6;
      ctx.beginPath();
      const x = r() * s;
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + r() * 10 - 5, s * 0.33, x + r() * 10 - 5, s * 0.66, x + r() * 6 - 3, s);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (fluted) {
      const n = 20;
      const w = s / n;
      for (let i = 0; i < n; i++) {
        const g = ctx.createLinearGradient(i * w, 0, (i + 1) * w, 0);
        g.addColorStop(0, "rgba(0,0,0,0.38)");
        g.addColorStop(0.18, "rgba(255,225,190,0.10)");
        g.addColorStop(0.5, "rgba(255,225,190,0.16)");
        g.addColorStop(0.82, "rgba(0,0,0,0.05)");
        g.addColorStop(1, "rgba(0,0,0,0.38)");
        ctx.fillStyle = g;
        ctx.fillRect(i * w, 0, w, s);
      }
    }
  }, repeat);
}

export type TextureSet = { map: Texture; normalMap: DataTexture; roughnessMap: DataTexture };
const setCache = new Map<string, TextureSet>();

/** 1×1 placeholder: same texture object is filled with the real map later. */
function placeholder(rgb: [number, number, number], like: Texture) {
  const t = new DataTexture(new Uint8ClampedArray([...rgb, 255]), 1, 1, RGBAFormat);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.copy(like.repeat);
  t.magFilter = LinearFilter;
  t.minFilter = LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/** Replaces a placeholder's pixels in place (same object → no shader recompile). */
function fill(t: DataTexture, data: Uint8ClampedArray, size: number) {
  t.dispose(); // GPU storage is immutable in WebGL2 — re-create at the new size
  t.image = { data, width: size, height: size };
  t.needsUpdate = true;
}

/* Detail maps are generated one per idle slot after boot, never blocking a frame. */
const queue: (() => void)[] = [];
let pumping = false;
function pump() {
  if (pumping) return;
  pumping = true;
  const step = (deadline?: IdleDeadline) => {
    do {
      queue.shift()?.();
    } while (queue.length && deadline && deadline.timeRemaining() > 40);
    if (queue.length) schedule();
    else pumping = false;
  };
  const schedule = () => {
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(step, { timeout: 2000 });
    else setTimeout(() => step(), 120);
  };
  schedule();
}

/**
 * Colour map + derived normal and roughness maps (linear, not sRGB). The
 * relief is read from the colour image's luminance at `size`², so joints,
 * grain, flutes and tie holes become real surface detail under light.
 * Returns at once with flat placeholders; the real maps arrive in idle time.
 */
export function textureSet(
  key: string,
  color: Texture,
  size: 512 | 1024,
  { strength, roughness: [base, variance], blur = true }: { strength: number; roughness: [number, number]; blur?: boolean },
): TextureSet {
  const id = `${key}:${size}`;
  const hit = setCache.get(id);
  if (hit) return hit;
  const r = Math.round(base * 255);
  const set = {
    map: color,
    normalMap: placeholder([128, 128, 255], color),
    roughnessMap: placeholder([r, r, r], color),
  };
  setCache.set(id, set);
  queue.push(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(color.image as CanvasImageSource, 0, 0, size, size);
    let height = lumaHeight(ctx.getImageData(0, 0, size, size).data, size);
    if (blur) height = blurHeight(height, size);
    fill(set.normalMap, heightToNormal(height, size, strength), size);
    fill(set.roughnessMap, heightToRoughness(height, size, base, variance), size);
  });
  pump();
  return set;
}

/** Sets the same tiling on every map of a set. */
export function repeatSet(set: TextureSet, x: number, y = x) {
  for (const t of [set.map, set.normalMap, set.roughnessMap]) t.repeat.set(x, y);
  return set;
}

export const concreteSet = (size: 512 | 1024) => textureSet("concrete-panels", concretePanels(), size, { strength: 2.5, roughness: [0.86, 0.12] });
export const terrazzoSet = (size: 512 | 1024) => textureSet("terrazzo", terrazzo(), size, { strength: 1.2, roughness: [0.22, 0.12] });
export const timberSet = (size: 512 | 1024, fluted = false) =>
  textureSet(`walnut:${fluted}`, walnut(fluted), size, { strength: fluted ? 6 : 1.5, roughness: [0.5, 0.15] });
export const corrugatedSet = (size: 512 | 1024) => textureSet("corrugated", corrugated("#a3a9ae", 1), size, { strength: 5, roughness: [0.42, 0.1], blur: false });
export const pavingSet = (size: 512 | 1024) => textureSet("paving", paving(), size, { strength: 3, roughness: [0.72, 0.15] });
export const pvSet = (size: 512 | 1024) => textureSet("pv", pvModules(), size, { strength: 1.2, roughness: [0.16, 0.05], blur: false });
