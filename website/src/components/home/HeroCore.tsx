"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { getTheme, HubTheme, THEME_MAP } from "@/lib/theme";

function makeGlowTexture(primary: string, secondary: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "#ffffff");
  grd.addColorStop(0.25, `${primary}99`);
  grd.addColorStop(0.6, `${secondary}28`);
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/**
 * "Neural core" — wireframe icosahedron shell, glowing inner core,
 * orbital rings, and a drifting particle field that reacts to the mouse
 * and live-morphs colors with HUB.OS themes.
 */
export default function HeroCore() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const w = () => Math.max(1, el.clientWidth);
    const h = () => Math.max(1, el.clientHeight);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w(), h());
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w() / h(), 0.1, 100);
    camera.position.set(0, 0, 9);

    const root = new THREE.Group();
    scene.add(root);

    const initMeta = THEME_MAP[getTheme()];
    const primaryCol = new THREE.Color(initMeta.primary);
    const secondaryCol = new THREE.Color(initMeta.secondary);

    // Outer wireframe shell
    const shellGeo = new THREE.IcosahedronGeometry(2.3, 1);
    const shellMat = new THREE.LineBasicMaterial({ color: primaryCol.clone(), transparent: true, opacity: 0.38 });
    const shell = new THREE.LineSegments(new THREE.WireframeGeometry(shellGeo), shellMat);
    root.add(shell);

    // Shell vertices as glowing nodes
    const nodeGeo = new THREE.BufferGeometry().setAttribute("position", shellGeo.getAttribute("position").clone());
    const nodes = new THREE.Points(
      nodeGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    root.add(nodes);

    // Inner geometric core
    const innerMat = new THREE.MeshBasicMaterial({ color: secondaryCol.clone(), wireframe: true, transparent: true, opacity: 0.72 });
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), innerMat);
    root.add(inner);

    // Glow sprite
    let glowTex = makeGlowTexture(initMeta.primary, initMeta.secondary);
    const glowMat = new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.set(3.4, 3.4, 1);
    root.add(glow);

    // Orbit rings
    const ringDefs = [
      { r: 3.2, tilt: [1.2, 0.2], isSec: false, op: 0.36 },
      { r: 3.7, tilt: [0.4, 1.1], isSec: true, op: 0.3 },
      { r: 4.3, tilt: [1.7, -0.6], isSec: false, op: 0.16 },
    ];
    const ringMats: Array<{ mat: THREE.MeshBasicMaterial; isSec: boolean }> = [];
    const rings: THREE.Mesh[] = [];
    ringDefs.forEach((d) => {
      const mat = new THREE.MeshBasicMaterial({ color: (d.isSec ? secondaryCol : primaryCol).clone(), transparent: true, opacity: d.op });
      ringMats.push({ mat, isSec: d.isSec });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(d.r, 0.006, 8, 200), mat);
      ring.rotation.set(d.tilt[0], d.tilt[1], 0);
      root.add(ring);
      rings.push(ring);
    });

    // Satellites riding on rings
    const satMats: Array<{ mat: THREE.MeshBasicMaterial; isSec: boolean }> = [];
    const sats = ringDefs.map((d, i) => {
      const mat = new THREE.MeshBasicMaterial({ color: (i === 1 ? secondaryCol : primaryCol).clone() });
      satMats.push({ mat, isSec: i === 1 });
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), mat);
      const holder = new THREE.Group();
      holder.rotation.copy(rings[i].rotation);
      holder.add(s);
      root.add(holder);
      return { s, r: d.r, speed: 0.4 + i * 0.18, phase: i * 2 };
    });

    // Particle field
    const COUNT = 900;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = 5 + Math.random() * 9;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      pos[i * 3 + 2] = r * Math.cos(ph);
    }
    const fieldMat = new THREE.PointsMaterial({ color: primaryCol.clone().lerp(new THREE.Color(0xffffff), 0.45), size: 0.025, transparent: true, opacity: 0.6, depthWrite: false });
    const field = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(pos, 3)), fieldMat);
    scene.add(field);

    // Live theme sync
    const applyTheme = (id: HubTheme) => {
      const m = THEME_MAP[id] ?? THEME_MAP.plasma;
      const p = new THREE.Color(m.primary);
      const s = new THREE.Color(m.secondary);
      shellMat.color.copy(p);
      innerMat.color.copy(s);
      ringMats.forEach((rm) => rm.mat.color.copy(rm.isSec ? s : p));
      satMats.forEach((sm) => sm.mat.color.copy(sm.isSec ? s : p));
      fieldMat.color.copy(p).lerp(new THREE.Color(0xffffff), 0.45);
      const nextTex = makeGlowTexture(m.primary, m.secondary);
      glowMat.map = nextTex;
      glowMat.needsUpdate = true;
      glowTex.dispose();
      glowTex = nextTex;
    };
    const onTheme = (e: Event) => applyTheme((e as CustomEvent<HubTheme>).detail ?? getTheme());
    window.addEventListener("hub:theme", onTheme);

    // Interaction
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);

    const onResize = () => {
      renderer.setSize(w(), h());
      camera.aspect = w() / h();
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      root.rotation.y = t * 0.12 + mouse.x * 0.5;
      root.rotation.x = Math.sin(t * 0.2) * 0.15 + mouse.y * 0.35;
      inner.rotation.x = t * 0.6;
      inner.rotation.z = t * 0.4;
      const pulse = 1 + Math.sin(t * 2.2) * 0.06;
      inner.scale.setScalar(pulse);
      glow.scale.setScalar(3.2 + Math.sin(t * 2.2) * 0.35);
      shell.rotation.z = t * 0.05;
      rings.forEach((r, i) => (r.rotation.z = t * (0.1 + i * 0.05)));
      sats.forEach(({ s, r, speed, phase }) => {
        const a = t * speed + phase;
        s.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      });
      field.rotation.y = t * 0.015;
      field.rotation.x = mouse.y * 0.1;
      camera.position.x = mouse.x * 0.6;
      camera.position.y = -mouse.y * 0.4;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("hub:theme", onTheme);
      ro.disconnect();
      io.disconnect();
      glowTex.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mount} className="absolute inset-0" />;
}
