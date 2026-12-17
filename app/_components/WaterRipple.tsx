"use client";

import { useEffect, useRef } from "react";

// Genangan di foto hero beriak saat disentuh kursor, dan lampu hias berkelip pelan.
// Canvas hanya menggambar bagian air di atas <img>; tanpa WebGL atau dengan reduced motion, foto tetap utuh.

const HORIZON = 0.53; // garis di foto tempat bangunan bertemu pantulannya
const MAX_DROPS = 8;
const DROP_LIFE = 4.5;

const VERTEX = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uPhoto;
uniform vec4 uCover;
uniform float uTime;
uniform vec4 uDrops[${MAX_DROPS}];
const float H = ${HORIZON};

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

// Titik di foto ke permukaan air, supaya riak mengikuti perspektif kamera
vec2 surface(vec2 uv) {
  float d = max(uv.y - H, 0.012);
  return vec2((uv.x - 0.5) * 1.333, 1.0) / d;
}

void main() {
  vec2 uv = vUv * uCover.xy + uCover.zw;

  // Langit dan atap: tidak ada air atau lampu, jadi tidak perlu dihitung
  if (uv.y < 0.36) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec2 p = surface(uv);

  vec2 slope = vec2(
    sin(p.y * 2.1 + uTime * 0.8),
    sin(p.x * 1.7 + p.y * 3.1 - uTime * 1.2)
  ) * 0.05;

  if (uv.y > H) for (int i = 0; i < ${MAX_DROPS}; i++) {
    vec4 drop = uDrops[i];
    float t = uTime - drop.z;
    if (t < 0.0 || t > ${DROP_LIFE.toFixed(1)}) continue;
    vec2 q = p - surface(drop.xy);
    float r = length(q) + 0.0001;
    float front = r - t * 1.5;
    float envelope = exp(-front * front * 3.0) * exp(-t * 0.9) * smoothstep(0.0, 0.12, t) * drop.w;
    slope += (q / r) * cos(front * 11.0) * envelope;
  }

  float water = smoothstep(H + 0.015, H + 0.11, uv.y);
  float depth = clamp((uv.y - H) / 0.28, 0.12, 1.0);
  vec2 shifted = uv + vec2(slope.x * 0.55, -slope.y) * 0.02 * depth;
  shifted.y = max(shifted.y, H + 0.004);
  vec3 color = texture2D(uPhoto, shifted).rgb;
  color *= 1.0 + slope.y * 0.8;
  color += vec3(1.0, 0.78, 0.5) * max(0.0, slope.y - 0.12) * 0.3;

  // Lampu hias di kanopi: hanya piksel terang yang hangat
  vec3 base = texture2D(uPhoto, uv).rgb;
  float zone = step(0.38, uv.x) * step(uv.x, 0.65) * step(0.36, uv.y) * step(uv.y, 0.47);
  float warm = clamp((base.r - base.b) * 2.4, 0.0, 1.0) * smoothstep(0.6, 0.9, base.r) * zone;
  float seed = hash(floor(uv * vec2(96.0, 72.0)));
  float twinkle = 0.5 + 0.5 * sin(uTime * (1.0 + seed * 2.4) + seed * 40.0);

  gl_FragColor = vec4(color * water + vec3(1.0, 0.76, 0.4) * warm * twinkle * 0.5, water);
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

export function WaterRipple({ focusX, focusY }: { focusX: number; focusY: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.closest("section")!;
    const photo = canvas.parentElement!.querySelector("img")!;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uCover = gl.getUniformLocation(program, "uCover");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uDrops = gl.getUniformLocation(program, "uDrops");

    const drops = new Float32Array(MAX_DROPS * 4).fill(-100);
    const cover = { sx: 1, sy: 1, ox: 0, oy: 0 };
    const start = performance.now();
    const now = () => (performance.now() - start) / 1000;
    let next = 0;
    let frame = 0;
    let visible = false;
    let mounted = true;
    let nextIdleDrop = 2;
    let drawn = 0;
    // Layar sentuh cukup 30 gambar per detik, yang memakai kursor 60. Layar 120 Hz tidak ikut menggandakan beban
    const interval = matchMedia("(pointer: coarse)").matches ? 0.03 : 0.015;

    const addDrop = (x: number, y: number, strength: number) => {
      if (y < HORIZON + 0.03) return;
      drops.set([x, y, now(), strength], next * 4);
      next = (next + 1) % MAX_DROPS;
    };

    // Samakan potongan foto dengan object-fit: cover milik <img>
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const ratio = Math.min(devicePixelRatio, 1.5);
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      gl.viewport(0, 0, canvas.width, canvas.height);
      const scale = Math.max(w / photo.naturalWidth, h / photo.naturalHeight);
      cover.sx = w / (photo.naturalWidth * scale);
      cover.sy = h / (photo.naturalHeight * scale);
      cover.ox = (1 - cover.sx) * focusX;
      cover.oy = (1 - cover.sy) * focusY;
      gl.uniform4f(uCover, cover.sx, cover.sy, cover.ox, cover.oy);
    };

    const draw = () => {
      frame = 0;
      if (!visible) return;
      frame = requestAnimationFrame(draw);
      const t = now();
      if (t - drawn < interval) return;
      drawn = t;
      if (t > nextIdleDrop) {
        addDrop(0.25 + Math.random() * 0.5, 0.64 + Math.random() * 0.2, 0.7);
        nextIdleDrop = t + 2.5 + Math.random() * 3;
      }
      gl.uniform1f(uTime, t);
      gl.uniform4fv(uDrops, drops);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let last = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const pressed = event.type === "pointerdown";
      if (!pressed && Math.hypot(x - last.x, y - last.y) < 56) return;
      last = { x, y };
      addDrop((x / box.width) * cover.sx + cover.ox, (y / box.height) * cover.sy + cover.oy, pressed ? 1.5 : 0.55);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(draw);
    });

    const texture = gl.createTexture();
    const begin = () => {
      if (!mounted) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
      resize();
      // Riak pertama saat nama masjid naik dari permukaan air
      for (let i = 0; i < 6; i++) drops.set([0.12 + i * 0.15, 0.66, now() + 0.1 + i * 0.09, 1], i * 4);
      observer.observe(canvas);
      hero.addEventListener("pointermove", onPointer);
      hero.addEventListener("pointerdown", onPointer);
      window.addEventListener("resize", resize);
    };
    photo.decode().then(begin, () => {});

    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", resize);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    };
  }, [focusX, focusY]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
