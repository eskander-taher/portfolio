"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildShapes, glyph, rng, type Shape } from "./shapes";
import { scene as score } from "@/lib/sound";

/** How the world looks for one section: its shape and where it sits. */
type Pose = {
  shape: Shape;
  x: number; // offset toward the end side, in units (mirrored for RTL)
  y: number;
  scale: number;
  spin: number; // rotation speed; 0 holds it facing the viewer
  wave: number; // waves through the terrain
  dim: number; // brightness 0..1
};

const POSES: Record<string, Pose> = {
  top: { shape: "mind", x: 1.15, y: 0.1, scale: 1.12, spin: 1, wave: 0, dim: 1 },
  services: { shape: "lattice", x: 1.55, y: 0, scale: 0.85, spin: 1, wave: 0, dim: 0.55 },
  work: { shape: "terrain", x: 0, y: -1.05, scale: 1.25, spin: 0.15, wave: 1, dim: 0.7 },
  ventures: { shape: "portal", x: -1.6, y: 0, scale: 0.9, spin: 0.5, wave: 0, dim: 0.5 },
  impact: { shape: "bars", x: 0, y: -0.15, scale: 1.25, spin: 0.6, wave: 0, dim: 0.5 },
  lab: { shape: "knot", x: 0, y: 0, scale: 1.25, spin: 0.8, wave: 0, dim: 0.38 },
  skills: { shape: "lattice", x: 1.6, y: 0, scale: 0.9, spin: 1, wave: 0, dim: 0.4 },
  experience: { shape: "helix", x: 1.7, y: 0, scale: 1, spin: 1, wave: 0, dim: 0.6 },
  writing: { shape: "knot", x: -1.6, y: 0, scale: 0.85, spin: 0.8, wave: 0, dim: 0.4 },
  why: { shape: "mind", x: -1.6, y: 0, scale: 0.9, spin: 1, wave: 0, dim: 0.6 },
  process: { shape: "terrain", x: 0, y: -1.1, scale: 1.25, spin: 0.15, wave: 1, dim: 0.6 },
  interlude: { shape: "glyph", x: 0, y: 0.3, scale: 1.25, spin: 0, wave: 0, dim: 1 },
  faq: { shape: "lattice", x: -1.65, y: 0, scale: 0.8, spin: 1, wave: 0, dim: 0.45 },
  contact: { shape: "portal", x: 1.45, y: 0, scale: 1, spin: 0.25, wave: 0, dim: 0.85 },
};

/** Written by the page: which pose to take, and whether the page reads right to left. */
export const world = { pose: "top", rtl: false, burst: 0 };

/**
 * The world behind the page: one cloud of points that flies between shapes as you move
 * through the sections — a mind, a lattice, a landscape, a chart, a knot, a helix, the
 * initials, a portal. Each point travels at its own speed, so a change of shape reads
 * as a swarm. It leans toward the pointer, parts around it, and a click sends a wave.
 */
export function Universe({ glyphText }: { glyphText: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const N = small ? 7000 : 16000;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL: the page keeps its dark background
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
    camera.position.set(0, 0, 4.4);

    const shapes = buildShapes(N);
    const r = rng(3);
    const pos = new Float32Array(N * 3);
    // Start scattered far out, so the first thing the visitor sees is the mind assembling.
    for (let i = 0; i < N * 3; i++) pos[i] = (r() - 0.5) * 14;
    const speed = new Float32Array(N);
    const seed = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      speed[i] = 0.018 + r() * 0.05;
      seed[i] = r();
    }

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pos, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("position", posAttr);
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));

    void glyph(shapes.glyph, N, glyphText, rng(11));

    const uniforms = {
      uTime: { value: 0 },
      uPixel: { value: renderer.getPixelRatio() },
      uSpin: { value: 0 },
      uTiltX: { value: 0 },
      uTiltY: { value: 0 },
      uScale: { value: 1 },
      uOffset: { value: new THREE.Vector3() },
      uWave: { value: 0 },
      uDim: { value: 1 },
      uAgitate: { value: 0 },
      uPointer: { value: new THREE.Vector3(0, 0, -99) },
      uPush: { value: 0 },
      uRipple: { value: -1 },
      uRippleAt: { value: new THREE.Vector2() },
      uLime: { value: new THREE.Color("#c8ff3d") },
      uDeep: { value: new THREE.Color("#4d7a00") },
    };

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms,
      vertexShader: /* glsl */ `
        attribute float aSeed;
        uniform float uTime, uPixel, uSpin, uTiltX, uTiltY, uScale, uWave, uDim, uAgitate, uPush, uRipple;
        uniform vec3 uOffset, uPointer, uLime, uDeep;
        uniform vec2 uRippleAt;
        varying vec3 vColor;
        varying float vAlpha;

        mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
        mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }

        void main() {
          vec3 p = position;

          // Waves through the terrain.
          float h = sin(p.x * 2.2 + uTime * 0.9) * 0.12 + sin(p.z * 3.1 - uTime * 1.2) * 0.09
                  + sin((p.x + p.z) * 1.3 + uTime * 0.5) * 0.14;
          p.y += h * uWave;

          // Breathing, and a shiver that grows with scroll speed.
          float n = sin(aSeed * 91.0 + uTime * (0.6 + aSeed)) ;
          p += normalize(p + 0.0001) * n * (0.012 + uAgitate * 0.12);

          p = rotX(uTiltX) * rotY(uSpin + uTiltY) * p;
          p = p * uScale + uOffset;

          // Points part around the pointer, which sits on the plane z = 0.
          vec2 d = p.xy - uPointer.xy;
          float dist = length(d);
          float push = exp(-dist * dist / 0.18) * uPush;
          p.xy += normalize(d + 0.0001) * push * 0.35;
          p.z += push * 0.3;

          // A click: a ring racing outward.
          float ring = 0.0;
          if (uRipple >= 0.0) {
            float rd = distance(p.xy, uRippleAt);
            ring = exp(-pow((rd - uRipple * 3.2) / 0.22, 2.0)) * exp(-uRipple * 1.4);
            p.z += ring * 0.45;
          }

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float depth = clamp((p.z + 1.2) / 2.4, 0.0, 1.0);
          float twinkle = 0.55 + 0.45 * sin(uTime * 2.0 + aSeed * 50.0);
          vColor = mix(uDeep, uLime, depth * 0.8 + 0.2);
          vColor = mix(vColor, vec3(1.0), clamp(push * 1.5 + ring + step(0.985, aSeed) * 0.6, 0.0, 1.0));
          vAlpha = uDim * (0.55 + 0.75 * depth) * (0.65 + 0.35 * twinkle) + push + ring;

          gl_PointSize = (2.1 + aSeed * 2.0 + push * 3.0 + ring * 3.0) * uPixel * (3.2 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vColor, a * a * vAlpha);
        }`,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);

    let aspect = 1;
    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    // The pointer on the z = 0 plane, in world units.
    const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const pointer = { x: 0, y: 0, nx: 0, ny: 0, on: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.nx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.x = pointer.nx * halfH * aspect;
      pointer.y = pointer.ny * halfH;
      pointer.on = e.pointerType === "mouse" ? 1 : 0;
    };
    const onLeave = () => (pointer.on = 0);
    let rippleStart = -1;
    const onClick = (e: MouseEvent) => {
      if (e.detail === 0) return;
      uniforms.uRippleAt.value.set(
        ((e.clientX / window.innerWidth) * 2 - 1) * halfH * aspect,
        (-(e.clientY / window.innerHeight) * 2 + 1) * halfH,
      );
      rippleStart = performance.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("click", onClick);

    const cur = { x: 1, y: 0, scale: 1, wave: 0, dim: 1, spinRate: 1 };
    let spin = 0;
    let lastScroll = window.scrollY;
    let velocity = 0;
    let prev = performance.now();
    let raf = 0;
    let running = true;

    const frame = (now: number) => {
      const dt = Math.min((now - prev) / 16.67, 3);
      prev = now;
      const pose = POSES[world.pose] ?? POSES.top;
      const target = shapes[pose.shape];

      // Every point eases toward its place in the target shape at its own pace.
      for (let i = 0; i < N * 3; i += 3) {
        const k = Math.min(speed[i / 3] * dt, 1);
        pos[i] += (target[i] - pos[i]) * k;
        pos[i + 1] += (target[i + 1] - pos[i + 1]) * k;
        pos[i + 2] += (target[i + 2] - pos[i + 2]) * k;
      }
      posAttr.needsUpdate = true;

      // On narrow screens the shape sits behind the text, centred and quieter.
      const narrow = aspect < 0.9;
      const side = world.rtl ? -1 : 1;
      const ease = Math.min(0.05 * dt, 1);
      const tx = narrow ? 0 : pose.x * side * Math.min(aspect / 1.6, 1.25);
      cur.x += (tx - cur.x) * ease;
      cur.y += (pose.y - cur.y) * ease;
      cur.scale += ((narrow ? pose.scale * 0.72 : pose.scale) - cur.scale) * ease;
      cur.wave += (pose.wave - cur.wave) * ease;
      cur.dim += ((narrow ? pose.dim * 0.7 : pose.dim) - cur.dim) * ease;
      cur.spinRate += (pose.spin - cur.spinRate) * ease;
      // The initials face the viewer: unwind the spin toward the nearest full turn.
      if (pose.spin === 0) spin += (Math.round(spin / (Math.PI * 2)) * Math.PI * 2 - spin) * ease;
      else spin += 0.0025 * cur.spinRate * dt;

      const y = window.scrollY;
      velocity += ((y - lastScroll) / dt - velocity) * 0.1;
      lastScroll = y;

      const u = uniforms;
      u.uTime.value = now / 1000;
      u.uSpin.value = spin;
      u.uTiltY.value += (pointer.nx * 0.35 * cur.spinRate - u.uTiltY.value) * 0.04;
      u.uTiltX.value += (-pointer.ny * 0.25 * cur.spinRate + (cur.wave ? 0.5 : 0) - u.uTiltX.value) * 0.04;
      u.uOffset.value.set(cur.x, cur.y, 0);
      u.uScale.value = cur.scale;
      u.uWave.value = cur.wave;
      u.uDim.value = cur.dim;
      u.uAgitate.value += (Math.min(Math.abs(velocity) / 60, 1) + world.burst - u.uAgitate.value) * 0.08;
      world.burst *= 0.94;
      u.uPointer.value.set(pointer.x, pointer.y, 0);
      u.uPush.value += (pointer.on - u.uPush.value) * 0.06;

      // For the score: how much of the shape is under the pointer. A sample of the
      // points, placed as the shader places them and seen through the camera, counted
      // near the pointer.
      score.shape = pose.shape;
      score.touchX = pointer.nx;
      score.touchY = pointer.ny;
      if (pointer.on) {
        const cy = Math.cos(spin + u.uTiltY.value);
        const sy = Math.sin(spin + u.uTiltY.value);
        const cx = Math.cos(u.uTiltX.value);
        const sx = Math.sin(u.uTiltX.value);
        const t = now / 1000;
        const camZ = camera.position.z;
        let near = 0;
        for (let i = 0; i < N * 3; i += 18) {
          const px = pos[i];
          const pz = pos[i + 2];
          let py = pos[i + 1];
          if (cur.wave > 0.01)
            py += (Math.sin(px * 2.2 + t * 0.9) * 0.12 + Math.sin(pz * 3.1 - t * 1.2) * 0.09 + Math.sin((px + pz) * 1.3 + t * 0.5) * 0.14) * cur.wave;
          const x1 = cy * px + sy * pz;
          const z1 = -sy * px + cy * pz;
          const y2 = cx * py - sx * z1;
          const z2 = sx * py + cx * z1;
          const k = camZ / (camZ - z2 * cur.scale);
          const dx = (x1 * cur.scale + cur.x) * k - pointer.x;
          const dy = (y2 * cur.scale + cur.y) * k - pointer.y;
          if (dx * dx + dy * dy < 0.03) near++;
        }
        score.touch = Math.min(near / (small ? 8 : 18), 1);
      } else score.touch = 0;
      const age = rippleStart < 0 ? -1 : (now - rippleStart) / 1000;
      if (age > 2.5) rippleStart = -1;
      u.uRipple.value = rippleStart < 0 ? -1 : age;

      renderer.render(scene, camera);
      if (running) raf = requestAnimationFrame(frame);
    };

    if (reduced) {
      pos.set(shapes.mind);
      posAttr.needsUpdate = true;
      uniforms.uOffset.value.set(window.innerWidth / window.innerHeight < 0.9 ? 0 : 1.15, 0, 0);
      uniforms.uScale.value = 1.1;
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(frame);
    }

    const onVisibility = () => {
      if (reduced) return;
      running = !document.hidden;
      cancelAnimationFrame(raf);
      if (running) {
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibility);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [glyphText]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 size-full" />;
}
