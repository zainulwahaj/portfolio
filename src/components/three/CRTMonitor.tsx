"use client";

import * as THREE from "three";
import { useEffect, useRef } from "react";

const PALETTES = {
  green: { bg: "#03110A", dim: "#397B54", txt: "#6FFB9F", hi: "#CFFFE0", glow: 0x46ff8e },
  amber: { bg: "#170D02", dim: "#96622A", txt: "#FFC46B", hi: "#FFE9C4", glow: 0xffb454 },
} as const;

const LINES: { t: string; c: "dim" | "txt" | "hi"; big?: 1; d: number }[] = [
  { t: "ZW/TERM MODEL 001 — 60HZ OK", c: "dim", d: 9 },
  { t: "MEM 64K OK — MOUNT /dossier", c: "dim", d: 9 },
  { t: "$ whoami", c: "txt", d: 30 },
  { t: "SYED ZAIN-UL-WAHAJ", c: "hi", big: 1, d: 52 },
  { t: "$ cat role.txt", c: "txt", d: 30 },
  { t: "AI ENGINEER @ GENMEDITECH", c: "txt", d: 24 },
  { t: "LLM SYSTEMS · AGENTS · AWS", c: "dim", d: 24 },
  { t: "$ status", c: "txt", d: 30 },
  { t: "● OPEN TO OPPORTUNITIES", c: "hi", d: 34 },
];

const SCHED = (() => {
  let t = 1.1;
  return LINES.map((L) => {
    const dur = (L.t.length * L.d) / 1000;
    const seg = { L, t0: t, t1: t + dur };
    t += dur + 0.22;
    return seg;
  });
})();

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}
function cubicOut(x: number) {
  return 1 - Math.pow(1 - x, 3);
}
function rrect(w: number, h: number, r: number, asPath: boolean) {
  const s = asPath ? new THREE.Path() : new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

export function CRTMonitor({ phosphor = "green" as "green" | "amber" }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const phosphorRef = useRef(phosphor);
  phosphorRef.current = phosphor;

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const W = el.clientWidth || 520, H = el.clientHeight || 470;

    let renderer: THREE.WebGLRenderer;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = W; canvas.height = H;
      const gl = (canvas.getContext("webgl2", { antialias: true, alpha: true }) ||
        canvas.getContext("webgl", { antialias: true, alpha: true })) as WebGLRenderingContext | null;
      if (!gl) throw new Error("no ctx");
      renderer = new THREE.WebGLRenderer({ canvas, context: gl as any, antialias: true, alpha: true });
    } catch {
      el.innerHTML =
        '<div style="height:100%;box-sizing:border-box;border:1.5px solid #15160F;border-radius:14px;background:#03110A;color:#6FFB9F;font:500 13px/2 IBM Plex Mono,monospace;padding:22px;">$ whoami<br>SYED ZAIN-UL-WAHAJ<br>$ cat role.txt<br>AI ENGINEER @ GENMEDITECH<br>● OPEN TO OPPORTUNITIES</div>';
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(W, H);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y;";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(32, W / H, 0.1, 60);
    scene.add(new THREE.HemisphereLight(0xfffdf4, 0xb5ae9c, 0.95));
    const key = new THREE.DirectionalLight(0xffffff, 0.9); key.position.set(-3, 4, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0xdfe8ff, 0.3); rim.position.set(4, 3, -3); scene.add(rim);
    const glow = new THREE.PointLight(PALETTES[phosphorRef.current].glow, 0, 5);
    glow.position.set(0, 1.7, 2.0); scene.add(glow);

    const root = new THREE.Group(); scene.add(root);
    const plastic = new THREE.MeshStandardMaterial({ color: 0xE2DBC6, roughness: 0.55, metalness: 0.04 });
    const plastic2 = new THREE.MeshStandardMaterial({ color: 0xD3CCB6, roughness: 0.64, metalness: 0.03 });
    const darkm = new THREE.MeshStandardMaterial({ color: 0x24251E, roughness: 0.48, metalness: 0.1 });
    function box(w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number) {
      const me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      me.position.set(x, y, z); root.add(me); return me;
    }
    box(2.3, 0.16, 1.55, plastic2, 0, 0.08, -0.2);
    box(1.9, 0.1, 1.25, darkm, 0, 0.17, -0.2);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.62, 0.34, 26), plastic2);
    neck.position.set(0, 0.36, -0.25); root.add(neck);

    const CY = 1.85;
    box(2.95, 2.4, 1.5, plastic, 0, CY, -0.75);
    box(2.15, 1.75, 0.55, plastic2, 0, CY, -1.72);
    for (let vi = 0; vi < 6; vi++) box(0.06, 0.012, 1.1, darkm, -0.85 + vi * 0.34, CY + 1.207, -0.85);

    const outer = rrect(3.35, 2.65, 0.2, false) as THREE.Shape;
    outer.holes.push(rrect(2.68, 2.04, 0.14, true));
    const bezelGeo = new THREE.ExtrudeGeometry(outer, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 3, steps: 1 });
    const bezel = new THREE.Mesh(bezelGeo, plastic);
    bezel.position.set(0, CY, 0.02); root.add(bezel);
    box(2.7, 2.06, 0.05, darkm, 0, CY, 0.1);

    const sw = 2.66, sh = 2.02;
    const sg = new THREE.PlaneGeometry(sw, sh, 36, 28);
    const pos = sg.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const nx = pos.getX(i) / (sw / 2), ny = pos.getY(i) / (sh / 2);
      pos.setZ(i, 0.17 * (1 - clamp(nx * nx * 0.82 + ny * ny * 0.82, 0, 1)));
    }
    sg.computeVertexNormals();
    const cv = document.createElement("canvas"); cv.width = 560; cv.height = 440;
    const cx = cv.getContext("2d")!;
    const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; tex.encoding = THREE.sRGBEncoding;
    const screen = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: tex }));
    screen.position.set(0, CY, 0.16); root.add(screen);

    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 20), darkm);
    knob.rotation.x = Math.PI / 2; knob.position.set(1.28, CY - 1.13, 0.59); root.add(knob);
    const led = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), new THREE.MeshBasicMaterial({ color: 0x35d96b }));
    led.position.set(1.05, CY - 1.13, 0.585); root.add(led);

    const shc = document.createElement("canvas"); shc.width = shc.height = 256;
    const shx = shc.getContext("2d")!;
    const g = shx.createRadialGradient(128, 128, 10, 128, 128, 126);
    g.addColorStop(0, "rgba(21,22,15,0.30)"); g.addColorStop(1, "rgba(21,22,15,0)");
    shx.fillStyle = g; shx.fillRect(0, 0, 256, 256);
    const shTex = new THREE.CanvasTexture(shc);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.1), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, 0.003, -0.3); scene.add(shadow);

    function fit() {
      const aspect = (el!.clientWidth || W) / (el!.clientHeight || H);
      cam.aspect = aspect;
      const dist = 5.9 / Math.min(1, aspect * 1.12);
      cam.position.set(dist * 0.3, CY + dist * 0.17, dist);
      cam.lookAt(0, CY - 0.28, 0);
      cam.updateProjectionMatrix();
    }
    fit();

    function paint(t: number) {
      const P = PALETTES[phosphorRef.current];
      const w = cv.width, h = cv.height;
      cx.globalAlpha = 1;
      cx.fillStyle = P.bg; cx.fillRect(0, 0, w, h);
      if (t < 0.85) {
        const pp = clamp(t / 0.85, 0, 1), e = cubicOut(pp);
        cx.fillStyle = P.hi;
        const lh2 = Math.max(1.5, e * e * h * 0.5);
        cx.globalAlpha = 0.9 - pp * 0.4;
        cx.fillRect(w * (0.5 - e * 0.5), h / 2 - lh2 / 2, w * e, lh2);
        cx.globalAlpha = 1;
      } else {
        let y = 58;
        for (let s = 0; s < SCHED.length; s++) {
          const seg = SCHED[s], L = seg.L;
          if (t < seg.t0) break;
          const frac = RM ? 1 : clamp((t - seg.t0) / (seg.t1 - seg.t0 || 0.001), 0, 1);
          const chars = Math.floor(L.t.length * frac);
          const shown = L.t.slice(0, chars);
          cx.font = L.big ? '700 33px "IBM Plex Mono", monospace' : '500 22px "IBM Plex Mono", monospace';
          cx.fillStyle = L.c === "hi" ? P.hi : L.c === "dim" ? P.dim : P.txt;
          cx.shadowColor = P.txt; cx.shadowBlur = L.big ? 16 : 9;
          cx.fillText(shown, 30, y);
          cx.shadowBlur = 0;
          const active = t >= seg.t0 && t <= seg.t1 + 0.15;
          const isLast = s === SCHED.length - 1 && t > seg.t1;
          if ((active || isLast) && (t * 2.2) % 1 < 0.55) {
            const tw = cx.measureText(shown).width;
            cx.fillRect(34 + tw, y - (L.big ? 26 : 18), L.big ? 16 : 11, L.big ? 30 : 21);
          }
          y += L.big ? 52 : 38;
        }
      }
      const by = ((t * 85) % (h + 200)) - 100;
      const bg2 = cx.createLinearGradient(0, by, 0, by + 130);
      bg2.addColorStop(0, "rgba(255,255,255,0)"); bg2.addColorStop(0.5, "rgba(255,255,255,0.055)"); bg2.addColorStop(1, "rgba(255,255,255,0)");
      cx.fillStyle = bg2; cx.fillRect(0, by, w, 130);
      cx.globalAlpha = 0.17; cx.fillStyle = "#000";
      for (let sy = 0; sy < h; sy += 3) cx.fillRect(0, sy, w, 1);
      cx.globalAlpha = 1;
      const vg = cx.createRadialGradient(w / 2, h / 2, h * 0.32, w / 2, h / 2, h * 0.78);
      vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.5)");
      cx.fillStyle = vg; cx.fillRect(0, 0, w, h);
      const gl2 = cx.createLinearGradient(0, 0, w * 0.7, h);
      gl2.addColorStop(0, "rgba(255,255,255,0.075)"); gl2.addColorStop(0.35, "rgba(255,255,255,0)");
      cx.fillStyle = gl2; cx.fillRect(0, 0, w, h);
    }

    let mx = 0, my = 0, userYaw = 0, userPitch = 0, down = false, lx = 0, ly = 0;
    const baseYaw = -0.32, basePitch = -0.05;
    let rotY = baseYaw, rotX = basePitch;
    const onMove = (e: PointerEvent) => {
      if (down) {
        userYaw = clamp(userYaw + (e.clientX - lx) * 0.006, -0.85, 0.95);
        userPitch = clamp(userPitch + (e.clientY - ly) * 0.004, -0.3, 0.35);
        lx = e.clientX; ly = e.clientY;
      } else {
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
      }
    };
    const onUp = () => { down = false; renderer.domElement.style.cursor = "grab"; };
    const onDown = (e: PointerEvent) => {
      down = true; lx = e.clientX; ly = e.clientY;
      renderer.domElement.style.cursor = "grabbing";
      try { renderer.domElement.setPointerCapture(e.pointerId); } catch {}
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    const t0 = performance.now();
    let visible = true, raf = 0;
    function loop(now: number) {
      raf = 0;
      const t = (now - t0) / 1000;
      paint(t); tex.needsUpdate = true;
      glow.intensity = t < 0.85 ? cubicOut(t / 0.85) * 0.55 : 0.42 + Math.sin(t * 6.7) * 0.035;
      glow.color.setHex(PALETTES[phosphorRef.current].glow);
      led.material.color.setHex((t % 2.4) < 2.2 ? 0x35d96b : 0x1a5c31);
      const sy2 = t < 0.7 ? 0.03 + cubicOut(clamp(t / 0.7, 0, 1)) * 0.97 : 1;
      root.scale.set(1, sy2, 1);
      const iy = RM ? 0 : Math.sin(t * 0.5) * 0.045, ix = RM ? 0 : Math.sin(t * 0.33) * 0.02;
      const ty = baseYaw + iy + (RM ? 0 : mx * 0.22) + userYaw;
      const tx = basePitch + ix + (RM ? 0 : my * 0.1) + userPitch;
      rotY += (ty - rotY) * 0.07; rotX += (tx - rotX) * 0.07;
      root.rotation.set(rotX, rotY, 0);
      root.position.y = RM ? 0 : Math.sin(t * 0.8) * 0.014;
      renderer.render(scene, cam);
      if (visible) raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    const ro = new ResizeObserver(() => {
      const w2 = el!.clientWidth, h2 = el!.clientHeight;
      if (w2 > 0 && h2 > 0) { renderer.setSize(w2, h2); fit(); }
    });
    ro.observe(el);

    return () => {
      visible = false; if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      io.disconnect(); ro.disconnect();
      scene.traverse((o: any) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={hostRef} style={{ width: "100%", height: "100%" }} />;
}
