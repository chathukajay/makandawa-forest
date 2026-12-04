"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * The "living" layer of the hero (Three.js, one transparent canvas):
 *  - pollen and spores drifting through three depth layers (one Points draw call)
 *  - Blue Mormon butterflies — Sri Lanka's national butterfly — flying on a
 *    wandering path, drifting toward the pointer, and now and then landing on
 *    an element marked [data-perch] to rest with slow wingbeats.
 * Everything is procedural (no model files). Renders only while on screen.
 */

export type SceneControl = { progress: number; paused: boolean };

const pollenVert = /* glsl */ `
  uniform float uTime; uniform float uPR; uniform float uScroll;
  attribute float aSize; attribute float aSeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float t = uTime * (0.35 + aSeed * 0.5);
    p.x += sin(t + aSeed * 31.0) * 0.55 + sin(t * 0.37 + aSeed * 7.0) * 0.4;
    p.y += mod(uTime * (0.05 + aSeed * 0.12) + aSeed * 20.0, 12.0) - 6.0;
    p.z += uScroll * 6.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPR * (14.0 / -mv.z);
    float flick = 0.6 + 0.4 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 50.0);
    vAlpha = flick * smoothstep(0.0, 2.0, -mv.z) * (1.0 - uScroll * 0.6);
  }
`;
const pollenFrag = /* glsl */ `
  uniform vec3 uColor; varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    gl_FragColor = vec4(uColor, a * vAlpha);
  }
`;

/** Paint one Blue Mormon wing (forewing + hindwing) into a canvas. */
function wingTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const W = 256;
  const shape = new Path2D();
  // forewing
  shape.moveTo(4, 120);
  shape.bezierCurveTo(40, 40, 160, 6, 250, 14);
  shape.bezierCurveTo(240, 60, 214, 104, 188, 126);
  shape.bezierCurveTo(120, 132, 60, 128, 4, 120);
  // hindwing
  shape.moveTo(6, 122);
  shape.bezierCurveTo(90, 124, 186, 128, 196, 160);
  shape.bezierCurveTo(198, 196, 150, 232, 118, 236);
  shape.bezierCurveTo(104, 252, 92, 252, 86, 236);
  shape.bezierCurveTo(46, 214, 14, 170, 6, 122);
  g.save();
  g.clip(shape);
  g.fillStyle = "#07090f";
  g.fillRect(0, 0, W, W);
  // iridescent blue patch on the hindwing, a softer one on the forewing
  const blue = g.createRadialGradient(118, 178, 6, 118, 178, 90);
  blue.addColorStop(0, "rgba(130,200,255,0.95)");
  blue.addColorStop(0.45, "rgba(52,128,235,0.85)");
  blue.addColorStop(1, "rgba(20,40,90,0)");
  g.fillStyle = blue;
  g.fillRect(0, 100, W, 156);
  const blue2 = g.createRadialGradient(150, 92, 4, 150, 92, 70);
  blue2.addColorStop(0, "rgba(90,160,240,0.55)");
  blue2.addColorStop(1, "rgba(20,40,90,0)");
  g.fillStyle = blue2;
  g.fillRect(60, 20, 196, 110);
  // veins
  g.strokeStyle = "rgba(0,0,0,0.55)";
  g.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    g.beginPath();
    g.moveTo(8, 121);
    g.quadraticCurveTo(110, 60 + i * 22, 240 - i * 14, 20 + i * 30);
    g.stroke();
  }
  // pale marginal spots
  g.fillStyle = "rgba(235,240,255,0.85)";
  for (let i = 0; i < 7; i++) {
    g.beginPath();
    g.arc(200 - i * 14, 176 + i * 8, 2.6, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
  g.strokeStyle = "rgba(10,12,18,0.9)";
  g.lineWidth = 3;
  g.stroke(shape);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

type Fly = {
  group: THREE.Group;
  wingL: THREE.Mesh;
  wingR: THREE.Mesh;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  seed: number;
  mode: "fly" | "land" | "rest";
  perch: THREE.Vector3 | null;
  timer: number;
  phase: number;
};

export default function LivingScene({ control }: { control: React.RefObject<SceneControl> }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75);
    renderer.setPixelRatio(pr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    // ── Pollen ────────────────────────────────────────────────────────────
    const N = mobile ? 150 : 320;
    const pos = new Float32Array(N * 3);
    const size = new Float32Array(N);
    const seed = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = -8 + Math.random() * 15;
      size[i] = Math.random() < 0.08 ? 10 + Math.random() * 14 : 2 + Math.random() * 5;
      seed[i] = Math.random();
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pg.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    pg.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    const pm = new THREE.ShaderMaterial({
      vertexShader: pollenVert,
      fragmentShader: pollenFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uPR: { value: pr }, uScroll: { value: 0 }, uColor: { value: new THREE.Color("#f4e7b0") } },
    });
    scene.add(new THREE.Points(pg, pm));

    // ── Butterflies ──────────────────────────────────────────────────────
    const tex = wingTexture();
    const wingGeo = new THREE.PlaneGeometry(1, 1);
    const geoR = wingGeo.clone().translate(0.5, 0, 0);
    const geoL = wingGeo.clone().translate(-0.5, 0, 0);
    const matR = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false });
    const matL = matR.clone();
    const texL = tex.clone();
    texL.wrapS = THREE.RepeatWrapping;
    texL.repeat.x = -1;
    texL.needsUpdate = true;
    matL.map = texL;
    const bodyGeo = new THREE.CapsuleGeometry(0.035, 0.42, 4, 8);
    const bodyMat = new THREE.MeshBasicMaterial({ color: "#0b0d12" });

    const flies: Fly[] = [];
    const count = mobile ? 1 : 2;
    for (let k = 0; k < count; k++) {
      const group = new THREE.Group();
      const wingR = new THREE.Mesh(geoR, matR);
      const wingL = new THREE.Mesh(geoL, matL);
      // wings: tip pointing forward-ish like a real swallowtail at rest
      wingR.rotation.z = -0.12;
      wingL.rotation.z = 0.12;
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      group.add(wingR, wingL, body);
      const s = mobile ? 0.62 : 0.72 - k * 0.14;
      group.scale.setScalar(s);
      scene.add(group);
      flies.push({
        group,
        wingL,
        wingR,
        pos: new THREE.Vector3(k ? 5 : -6, k ? -2 : 1.5, k ? -2 : 0.5),
        vel: new THREE.Vector3(),
        seed: Math.random() * 100,
        mode: "fly",
        perch: null,
        timer: 6 + k * 5 + Math.random() * 4,
        phase: Math.random() * 10,
      });
    }

    // ── Helpers ──────────────────────────────────────────────────────────
    const screenToWorld = (x: number, y: number, z = 0) => {
      const v = new THREE.Vector3((x / host.clientWidth) * 2 - 1, -(y / host.clientHeight) * 2 + 1, 0.5).unproject(camera);
      const dir = v.sub(camera.position).normalize();
      const dist = (z - camera.position.z) / dir.z;
      return camera.position.clone().add(dir.multiplyScalar(dist));
    };
    const pickPerch = () => {
      const perches = [...document.querySelectorAll<HTMLElement>("[data-perch]")].filter((el) => el.offsetParent !== null);
      if (!perches.length) return null;
      const el = perches[Math.floor(Math.random() * perches.length)];
      const r = el.getBoundingClientRect();
      const hr = host.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return null;
      const x = r.left - hr.left + r.width * (0.2 + Math.random() * 0.6);
      const y = r.top - hr.top + 4;
      return screenToWorld(x, y, 1.2);
    };

    const pointer = new THREE.Vector2(0, 0);
    const pointerWorld = new THREE.Vector3(0, 0, 0);
    let hasPointer = false;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      pointerWorld.copy(screenToWorld(e.clientX - r.left, e.clientY - r.top, 0.5));
      hasPointer = true;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);

    // ── Loop ─────────────────────────────────────────────────────────────
    let raf = 0;
    let last = performance.now();
    let time = 0;
    const tmp = new THREE.Vector3();
    const halfW = () => Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    const halfH = () => Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      const ctl = control.current;
      if (ctl?.paused) return;
      time += reduced ? dt * 0.25 : dt;
      const progress = ctl?.progress ?? 0;

      pm.uniforms.uTime.value = time;
      pm.uniforms.uScroll.value = progress;

      // gentle camera parallax
      camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.03;
      camera.position.y += (pointer.y * 0.3 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      const hw = halfW();
      const hh = halfH();
      for (const f of flies) {
        f.timer -= dt;
        let flapSpeed = 15;
        let flapAmp = 1.05;
        if (f.mode === "fly") {
          // wandering target from layered sines, nudged toward the pointer
          const t = time * 0.22 + f.seed;
          const target = tmp.set(
            Math.sin(t * 1.1) * hw * 0.75 + Math.sin(t * 2.7) * 1.2,
            Math.sin(t * 1.7 + 1.3) * hh * 0.55 + Math.cos(t * 3.1) * 0.6,
            Math.sin(t * 0.9) * 2 - 0.5,
          );
          if (hasPointer && f === flies[0]) target.lerp(pointerWorld, 0.35);
          const desired = target.sub(f.pos).multiplyScalar(0.9);
          f.vel.lerp(desired, 0.025);
          f.vel.y += Math.sin(time * 9 + f.seed) * 0.02; // fluttery bob
          if (f.timer <= 0 && progress < 0.15) {
            f.perch = pickPerch();
            f.mode = f.perch ? "land" : "fly";
            f.timer = 8 + Math.random() * 8;
          }
        } else if (f.mode === "land" && f.perch) {
          const to = tmp.copy(f.perch).sub(f.pos);
          const d = to.length();
          f.vel.lerp(to.multiplyScalar(1.6), 0.06);
          flapSpeed = 12;
          if (d < 0.06) {
            f.mode = "rest";
            f.timer = 3 + Math.random() * 3;
            f.vel.set(0, 0, 0);
          }
          if (f.timer <= 0 || progress > 0.15) f.mode = "fly";
        } else if (f.mode === "rest") {
          f.vel.multiplyScalar(0.8);
          flapSpeed = 1.6;
          flapAmp = 0.55;
          if (f.timer <= 0 || progress > 0.1) {
            f.mode = "fly";
            f.timer = 9 + Math.random() * 9;
            f.vel.set((Math.random() - 0.5) * 2, 2.2, 0.5);
          }
        }
        f.pos.addScaledVector(f.vel, dt);
        // flee upward as the visitor scrolls into the forest
        f.pos.y += progress * dt * 4;
        f.group.position.copy(f.pos);

        f.phase += dt * flapSpeed;
        const flap = f.mode === "rest" ? 0.35 + Math.sin(f.phase) * flapAmp * 0.5 : Math.sin(f.phase) * flapAmp;
        f.wingR.rotation.y = -flap;
        f.wingL.rotation.y = flap;
        // bank toward the direction of travel
        const heading = Math.atan2(f.vel.y, f.vel.x) - Math.PI / 2;
        const targetZ = f.mode === "rest" ? -0.25 : THREE.MathUtils.clamp(heading, -1.2, 1.2) * 0.6;
        f.group.rotation.z += (targetZ - f.group.rotation.z) * 0.08;
        f.group.rotation.x = f.mode === "rest" ? -0.9 : -0.45 + Math.sin(f.phase * 0.5) * 0.08;
      }

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      pg.dispose();
      pm.dispose();
      tex.dispose();
      texL.dispose();
      wingGeo.dispose();
      geoR.dispose();
      geoL.dispose();
      matR.dispose();
      matL.dispose();
      bodyGeo.dispose();
      bodyMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [control]);

  return <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
