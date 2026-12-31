"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Box, Layers, Maximize2, Pause, Play, RotateCcw } from "lucide-react";
import { categoryMeta, HwCategory } from "@/data/hardware";
import { getTheme, HubTheme, THEME_MAP } from "@/lib/theme";
import { cn } from "@/lib/utils";

type FocusMode = "All" | HwCategory;

type Props = {
  focus: FocusMode;
  activeName: string;
  activeCategory: HwCategory;
  onSelectCategory: (cat: HwCategory) => void;
  onFocusChange: (f: FocusMode) => void;
};

const BASE_Y: Record<HwCategory, number> = {
  Sense: 1.55,
  Brain: 0.48,
  Power: -0.45,
  Act: -1.32,
};

const EXPLODE_OFFSET: Record<HwCategory, number> = {
  Sense: 1.35,
  Brain: 0.48,
  Power: -0.42,
  Act: -1.25,
};

const CAM_PRESETS: Record<FocusMode, { pos: [number, number, number]; target: [number, number, number] }> = {
  All: { pos: [5.4, 2.3, 6.2], target: [0, 0.15, 0] },
  Sense: { pos: [3.2, 2.9, 3.6], target: [0, 1.9, 0] },
  Brain: { pos: [3.6, 1.4, 3.8], target: [0, 0.65, 0] },
  Power: { pos: [3.8, -0.1, 3.9], target: [0, -0.55, 0] },
  Act: { pos: [4.2, -0.8, 4.4], target: [0, -1.5, 0] },
};

function addEdges(mesh: THREE.Mesh, color: THREE.Color | number, opacity = 0.42) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, 20);
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  const line = new THREE.LineSegments(edges, mat);
  mesh.add(line);
  return mat;
}

export default function HardwareViewer3D({ focus, activeName, activeCategory, onSelectCategory, onFocusChange }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [explode, setExplode] = useState(0.55);
  const [xray, setXray] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  // Refs synced into the animation loop without re-creating WebGL context
  const stateRef = useRef({
    explode: 0.55,
    xray: false,
    autoRotate: true,
    focus: focus as FocusMode,
    activeCategory: activeCategory as HwCategory,
    flyTo: null as { pos: THREE.Vector3; target: THREE.Vector3 } | null,
  });

  useEffect(() => {
    stateRef.current.explode = explode;
  }, [explode]);

  useEffect(() => {
    stateRef.current.xray = xray;
  }, [xray]);

  useEffect(() => {
    stateRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    stateRef.current.focus = focus;
    stateRef.current.activeCategory = activeCategory;
    const preset = CAM_PRESETS[focus];
    const ex = stateRef.current.explode;
    const yExtra = focus === "All" ? 0 : EXPLODE_OFFSET[focus] * ex * 0.65;
    stateRef.current.flyTo = {
      pos: new THREE.Vector3(preset.pos[0], preset.pos[1] + yExtra, preset.pos[2]),
      target: new THREE.Vector3(preset.target[0], preset.target[1] + yExtra, preset.target[2]),
    };
  }, [focus, activeCategory]);

  const resetCamera = () => {
    onFocusChange("All");
    const p = CAM_PRESETS.All;
    stateRef.current.flyTo = {
      pos: new THREE.Vector3(...p.pos),
      target: new THREE.Vector3(...p.target),
    };
  };

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const w = () => Math.max(1, el.clientWidth);
    const h = () => Math.max(1, el.clientHeight);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w(), h());
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w() / h(), 0.1, 100);
    camera.position.set(...CAM_PRESETS.All.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.85;
    controls.target.set(...CAM_PRESETS.All.target);

    // Stop camera fly-to when user grabs the viewport
    const onControlStart = () => {
      stateRef.current.flyTo = null;
    };
    controls.addEventListener("start", onControlStart);

    // Lights
    const initTheme = THEME_MAP[getTheme()];
    const amb = new THREE.AmbientLight(0xdce8ff, 0.75);
    scene.add(amb);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const accentLight1 = new THREE.PointLight(new THREE.Color(initTheme.primary), 18, 16);
    accentLight1.position.set(-4.5, 3, 4);
    scene.add(accentLight1);

    const accentLight2 = new THREE.PointLight(new THREE.Color(initTheme.secondary), 14, 16);
    accentLight2.position.set(4.5, -2.5, -3.5);
    scene.add(accentLight2);

    // Floor CAD grid & orbital pedestal ring
    const floorGroup = new THREE.Group();
    floorGroup.position.y = -2.95;
    scene.add(floorGroup);

    const gridMatColor = new THREE.Color(initTheme.primary);
    const floorGrid = new THREE.GridHelper(11, 22, gridMatColor, 0x1b253d);
    (floorGrid.material as THREE.Material).transparent = true;
    (floorGrid.material as THREE.Material).opacity = 0.25;
    floorGroup.add(floorGrid);

    const pedestalRingMat = new THREE.MeshBasicMaterial({ color: gridMatColor, transparent: true, opacity: 0.35 });
    const pedestalRing = new THREE.Mesh(new THREE.RingGeometry(2.15, 2.2, 64), pedestalRingMat);
    pedestalRing.rotation.x = -Math.PI / 2;
    pedestalRing.position.y = 0.01;
    floorGroup.add(pedestalRing);

    // Root robot assembly
    const robot = new THREE.Group();
    scene.add(robot);

    // Material factories per subsystem so we can dynamically highlight & switch X-Ray
    const groups: Record<HwCategory, THREE.Group> = {
      Sense: new THREE.Group(),
      Brain: new THREE.Group(),
      Power: new THREE.Group(),
      Act: new THREE.Group(),
    };
    const bodyMats: Record<HwCategory, THREE.MeshStandardMaterial[]> = {
      Sense: [],
      Brain: [],
      Power: [],
      Act: [],
    };
    const glowMats: Record<HwCategory, THREE.MeshStandardMaterial[]> = {
      Sense: [],
      Brain: [],
      Power: [],
      Act: [],
    };
    const edgeMats: Record<HwCategory, THREE.LineBasicMaterial[]> = {
      Sense: [],
      Brain: [],
      Power: [],
      Act: [],
    };

    const mkBody = (cat: HwCategory, colorHex: number, metalness = 0.65, roughness = 0.32) => {
      const m = new THREE.MeshStandardMaterial({
        color: colorHex,
        metalness,
        roughness,
        transparent: true,
        opacity: 0.96,
      });
      bodyMats[cat].push(m);
      return m;
    };

    const mkGlow = (cat: HwCategory, colorHex: string, intensity = 1.6) => {
      const c = new THREE.Color(colorHex);
      const m = new THREE.MeshStandardMaterial({
        color: c,
        emissive: c,
        emissiveIntensity: intensity,
        roughness: 0.2,
        metalness: 0.1,
        transparent: true,
        opacity: 0.95,
      });
      glowMats[cat].push(m);
      return m;
    };

    const tagMesh = (mesh: THREE.Mesh, cat: HwCategory, edgeColor?: string) => {
      mesh.userData.category = cat;
      const em = addEdges(mesh, new THREE.Color(edgeColor ?? categoryMeta[cat].color), 0.32);
      edgeMats[cat].push(em);
      return mesh;
    };

    // ==================== 1. SENSE (Head, Camera, Mic Array, Gimbal) ====================
    const sense = groups.Sense;
    sense.position.y = BASE_Y.Sense;
    robot.add(sense);

    // Main head chassis
    const headBox = tagMesh(new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.95, 1.15), mkBody("Sense", 0x161d2e, 0.72, 0.28)), "Sense");
    sense.add(headBox);

    // Recessed glossy visor face
    const visor = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.56, 0.08), mkBody("Sense", 0x050811, 0.9, 0.1));
    visor.position.set(0, 0.04, 0.57);
    visor.userData.category = "Sense";
    sense.add(visor);

    // Dual Pi Camera v3 optical lenses + glowing iris rings
    [-0.36, 0.36].forEach((x) => {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.16, 24), mkBody("Sense", 0x202940, 0.85, 0.2));
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(x, 0.05, 0.62);
      barrel.userData.category = "Sense";
      sense.add(barrel);

      const iris = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.024, 12, 32), mkGlow("Sense", categoryMeta.Sense.color, 2.2));
      iris.position.set(x, 0.05, 0.71);
      iris.userData.category = "Sense";
      sense.add(iris);
    });

    // Animated horizontal scanner bar on visor
    const scanBar = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.03, 0.03), mkGlow("Sense", categoryMeta.Sense.color, 2.4));
    scanBar.position.set(0, -0.15, 0.63);
    sense.add(scanBar);

    // 4-Mic Array crown on top of head
    const micBase = tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.1, 24), mkBody("Sense", 0x1b2438)), "Sense");
    micBase.position.set(0, 0.53, 0);
    sense.add(micBase);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const micDot = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 12), mkGlow("Sense", categoryMeta.Sense.color, 1.8));
      micDot.position.set(Math.cos(a) * 0.28, 0.6, Math.sin(a) * 0.28);
      sense.add(micDot);
    }

    // Pan/Tilt neck gimbal
    const neck = tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.32, 16), mkBody("Sense", 0x222c42)), "Sense");
    neck.position.set(0, -0.62, 0);
    sense.add(neck);

    // ==================== 2. BRAIN (Pi 5 + Arduino + ESP32 Compute Core) ====================
    const brain = groups.Brain;
    brain.position.y = BASE_Y.Brain;
    robot.add(brain);

    // Outer open-frame compute cage
    const cage = tagMesh(new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.9, 1.45), mkBody("Brain", 0x14192b, 0.55, 0.35)), "Brain");
    brain.add(cage);

    // Raspberry Pi 5 PCB plate + heatsink fins
    const piBoard = tagMesh(new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.08, 1.05), mkBody("Brain", 0x182b3a, 0.4, 0.45)), "Brain");
    piBoard.position.set(0, 0.12, 0);
    brain.add(piBoard);

    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.56), mkBody("Brain", 0x333c59, 0.9, 0.2));
      fin.position.set(i * 0.11 - 0.15, 0.27, 0);
      fin.userData.category = "Brain";
      brain.add(fin);
    }

    // Glowing neural processor core
    const cpuDie = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.32), mkGlow("Brain", categoryMeta.Brain.color, 2.5));
    cpuDie.position.set(0.45, 0.19, 0.1);
    brain.add(cpuDie);

    // Arduino Uno R4 lower daughterboard + ESP32 wireless module
    const unoBoard = tagMesh(new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.07, 0.85), mkBody("Brain", 0x1b2244)), "Brain");
    unoBoard.position.set(-0.2, -0.22, 0.1);
    brain.add(unoBoard);

    const espChip = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.52), mkGlow("Brain", categoryMeta.Brain.color, 1.4));
    espChip.position.set(0.62, -0.2, -0.18);
    brain.add(espChip);

    // Front telemetry LED strip on compute bay
    const brainStrip = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.04, 0.04), mkGlow("Brain", categoryMeta.Brain.color, 2.2));
    brainStrip.position.set(0, 0.02, 0.74);
    brain.add(brainStrip);

    // ==================== 3. POWER (3S LiPo + Buck Regulators + PDB) ====================
    const power = groups.Power;
    power.position.y = BASE_Y.Power;
    robot.add(power);

    // Power distribution chassis tray
    const pdb = tagMesh(new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.22, 1.55), mkBody("Power", 0x132026, 0.65, 0.35)), "Power");
    pdb.position.y = -0.22;
    power.add(pdb);

    // 3S LiPo battery pack (3 cell ribs)
    [-0.24, 0, 0.24].forEach((z) => {
      const cell = tagMesh(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.36, 0.2), mkBody("Power", 0x182b27, 0.5, 0.4)), "Power");
      cell.position.set(-0.25, 0.08, z);
      power.add(cell);
    });

    // Charge status bar
    for (let i = 0; i < 4; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.04), mkGlow("Power", categoryMeta.Power.color, 2.1));
      bar.position.set(-0.62 + i * 0.22, 0.08, 0.45);
      power.add(bar);
    }

    // Dual LM2596 Buck converter blocks + copper coils
    [-0.22, 0.22].forEach((z) => {
      const buck = tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.32), mkBody("Power", 0x1a2c38)), "Power");
      buck.position.set(0.75, 0.0, z);
      power.add(buck);
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.03, 10, 20), mkGlow("Power", "#ffb547", 1.2));
      coil.rotation.x = Math.PI / 2;
      coil.position.set(0.75, 0.12, z);
      power.add(coil);
    });

    // Power rail glow strips along side edges
    [-1.13, 1.13].forEach((x) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 1.35), mkGlow("Power", categoryMeta.Power.color, 2.0));
      rail.position.set(x, -0.22, 0);
      power.add(rail);
    });

    // ==================== 4. ACT (Differential Drive Base, Motors, Wheels, Sonar) ====================
    const act = groups.Act;
    act.position.y = BASE_Y.Act;
    robot.add(act);

    // Base drive chassis
    const baseDeck = tagMesh(new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.56, 1.75), mkBody("Act", 0x1d1b18, 0.72, 0.3)), "Act");
    act.add(baseDeck);

    // Twin wheels + rotating glowing hub rims
    const wheels: THREE.Group[] = [];
    [-1.42, 1.42].forEach((x) => {
      const wg = new THREE.Group();
      wg.position.set(x, -0.06, 0.05);
      const tire = tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.32, 28), mkBody("Act", 0x111216, 0.3, 0.85)), "Act");
      tire.rotation.z = Math.PI / 2;
      wg.add(tire);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 10, 28), mkGlow("Act", categoryMeta.Act.color, 2.2));
      rim.rotation.y = Math.PI / 2;
      rim.position.x = x > 0 ? 0.17 : -0.17;
      wg.add(rim);

      // Spoke bar so wheel rotation is visibly clear
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.58, 0.06), mkGlow("Act", categoryMeta.Act.color, 1.4));
      spoke.position.x = x > 0 ? 0.17 : -0.17;
      wg.add(spoke);

      act.add(wg);
      wheels.push(wg);
    });

    // L298N Motor Driver heatsink on rear-top of base
    const l298n = tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.28, 0.45), mkBody("Act", 0x2b241c, 0.85, 0.25)), "Act");
    l298n.position.set(0, 0.38, -0.35);
    act.add(l298n);

    // Front ultrasonic bumper transducers
    [-0.28, 0.28].forEach((x) => {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.16, 20), mkBody("Act", 0x2a2f3d, 0.88, 0.2));
      drum.rotation.x = Math.PI / 2;
      drum.position.set(x, 0.02, 0.92);
      drum.userData.category = "Act";
      act.add(drum);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 8, 24), mkGlow("Act", categoryMeta.Act.color, 1.8));
      ring.position.set(x, 0.02, 1.01);
      act.add(ring);
    });

    // ==================== Vertical Exploded Alignment Guide Rails ====================
    const guideMat = new THREE.LineBasicMaterial({ color: gridMatColor, transparent: true, opacity: 0.28 });
    const guideCorners: Array<[number, number]> = [
      [-0.85, -0.55],
      [0.85, -0.55],
      [-0.85, 0.55],
      [0.85, 0.55],
    ];
    const guides = guideCorners.map(([x, z]) => {
      const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, -2.5, z), new THREE.Vector3(x, 2.5, z)]);
      const line = new THREE.Line(geo, guideMat);
      robot.add(line);
      return line;
    });

    // ==================== Raycaster Click Selection ====================
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const onDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const onUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (dist > 6) return; // user was orbiting, not clicking
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(robot.children, true);
      for (const hit of hits) {
        const cat = hit.object.userData?.category as HwCategory | undefined;
        if (cat) {
          onSelectCategory(cat);
          break;
        }
      }
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);

    // Theme listener
    const onTheme = (e: Event) => {
      const id = (e as CustomEvent<HubTheme>).detail ?? getTheme();
      const tm = THEME_MAP[id] ?? THEME_MAP.plasma;
      const p = new THREE.Color(tm.primary);
      const s = new THREE.Color(tm.secondary);
      accentLight1.color.copy(p);
      accentLight2.color.copy(s);
      pedestalRingMat.color.copy(p);
      guideMat.color.copy(p);
    };
    window.addEventListener("hub:theme", onTheme);

    const onResize = () => {
      renderer.setSize(w(), h());
      camera.aspect = w() / h();
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    // Animation Loop
    const clock = new THREE.Clock();
    const curY: Record<HwCategory, number> = { ...BASE_Y };
    let raf = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();
      const st = stateRef.current;

      // Exploded view spring/lerp
      (["Sense", "Brain", "Power", "Act"] as HwCategory[]).forEach((cat, idx) => {
        const floatY = Math.sin(t * 1.4 + idx * 0.9) * 0.035;
        const targetY = BASE_Y[cat] + EXPLODE_OFFSET[cat] * st.explode + floatY;
        curY[cat] += (targetY - curY[cat]) * 0.08;
        groups[cat].position.y = curY[cat];

        const focused = st.focus === "All" || st.focus === cat;
        const isSelected = st.activeCategory === cat;

        bodyMats[cat].forEach((m) => {
          m.wireframe = st.xray;
          const targetOp = st.xray ? (focused ? 0.45 : 0.14) : focused ? 0.96 : 0.28;
          m.opacity += (targetOp - m.opacity) * 0.1;
        });

        glowMats[cat].forEach((m) => {
          const baseInt = isSelected ? 2.6 + Math.sin(t * 4) * 0.5 : focused ? 1.8 : 0.35;
          m.emissiveIntensity += (baseInt - m.emissiveIntensity) * 0.1;
        });

        edgeMats[cat].forEach((m) => {
          const targetOp = st.xray ? (focused ? 0.85 : 0.25) : isSelected ? 0.82 : focused ? 0.34 : 0.1;
          m.opacity += (targetOp - m.opacity) * 0.1;
        });
      });

      // Guide rails fade in with explode factor
      guideMat.opacity = st.explode * 0.34;
      guides.forEach((g) => (g.visible = st.explode > 0.04));

      // Micro-animations on robot components
      scanBar.position.y = -0.16 + Math.sin(t * 2.5) * 0.16;
      wheels.forEach((wg) => {
        wg.rotation.x += st.focus === "Act" || st.activeCategory === "Act" ? 0.035 : 0.008;
      });
      pedestalRing.rotation.z = t * 0.2;

      // Smooth camera preset glide
      if (st.flyTo) {
        camera.position.lerp(st.flyTo.pos, 0.075);
        controls.target.lerp(st.flyTo.target, 0.075);
        if (camera.position.distanceTo(st.flyTo.pos) < 0.04) {
          st.flyTo = null;
        }
      }

      controls.autoRotate = st.autoRotate && !st.flyTo;
      controls.autoRotateSpeed = 0.9;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      controls.removeEventListener("start", onControlStart);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      window.removeEventListener("hub:theme", onTheme);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeColor = categoryMeta[activeCategory].color;

  return (
    <div className="panel scanline relative flex aspect-[4/3] min-h-[420px] w-full select-none flex-col justify-between overflow-hidden p-4 sm:p-5">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />

      {/* 3D Canvas */}
      {webglFailed ? (
        <div className="relative z-10 grid flex-1 place-items-center text-center font-mono text-xs text-mute">
          <div>
            <div className="text-cyan">3D CAD VIEWPORT UNAVAILABLE</div>
            <div className="mt-1 text-dim">WebGL context could not be initialized on this device.</div>
          </div>
        </div>
      ) : (
        <div ref={mountRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
      )}

      {/* Top CAD HUD Bar */}
      <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-line-2 bg-ink/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] backdrop-blur">
          <span className="h-2 w-2 rounded-full" style={{ background: activeColor, boxShadow: `0 0 8px ${activeColor}` }} />
          <span className="text-dim">CAD 3D</span>
          <span className="text-line-2">|</span>
          <span className="text-fg">{activeName}</span>
        </div>

        {/* Subsystem quick-focus pills */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1 rounded-full border border-line-2 bg-ink/85 p-1 backdrop-blur">
          {(["All", "Sense", "Brain", "Power", "Act"] as FocusMode[]).map((f) => {
            const on = focus === f;
            const dot = f === "All" ? "var(--color-cyan)" : categoryMeta[f].color;
            return (
              <button
                key={f}
                type="button"
                onClick={() => {
                  onFocusChange(f);
                  if (f !== "All") onSelectCategory(f);
                }}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] transition",
                  on ? "bg-fg text-ink font-medium" : "text-mute hover:text-fg"
                )}
              >
                {!on && <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />}
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Interactive Dock */}
      <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-3">
        {/* Exploded slider */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-line-2 bg-ink/88 px-3.5 py-2 backdrop-blur">
          <button
            type="button"
            onClick={() => setExplode((v) => (v > 0.2 ? 0 : 0.85))}
            className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-cyan transition hover:text-fg"
          >
            <Layers size={13} />
            <span>{explode > 0.15 ? "EXPLODED" : "ASSEMBLED"}</span>
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={explode}
            onChange={(e) => setExplode(parseFloat(e.target.value))}
            aria-label="Exploded view separation"
            className="hub-range w-24 sm:w-28"
          />
          <span className="w-8 text-right font-mono text-[10px] text-dim">{Math.round(explode * 100)}%</span>
        </div>

        {/* Viewport toolbar */}
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-2xl border border-line-2 bg-ink/88 p-1.5 backdrop-blur">
          <button
            type="button"
            onClick={() => setXray((x) => !x)}
            title="Toggle X-Ray wireframe"
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 font-mono text-[10px] transition",
              xray ? "bg-cyan/15 text-cyan ring-1 ring-cyan/40" : "text-mute hover:text-fg"
            )}
          >
            <Box size={13} />
            <span className="hidden sm:inline">X-RAY</span>
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((a) => !a)}
            title="Toggle auto-orbit"
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 font-mono text-[10px] transition",
              autoRotate ? "bg-white/[0.06] text-fg" : "text-mute hover:text-fg"
            )}
          >
            {autoRotate ? <Pause size={12} /> : <Play size={12} />}
            <span className="hidden sm:inline">ORBIT</span>
          </button>
          <button
            type="button"
            onClick={resetCamera}
            title="Reset camera view"
            className="flex items-center gap-1 rounded-xl px-2.5 py-1.5 font-mono text-[10px] text-mute transition hover:bg-white/[0.06] hover:text-fg"
          >
            <RotateCcw size={12} />
            <span className="hidden sm:inline">RESET</span>
          </button>
          <span className="hidden xl:flex items-center gap-1 px-2 font-mono text-[9px] text-dim">
            <Maximize2 size={11} /> DRAG · ZOOM · CLICK
          </span>
        </div>
      </div>
    </div>
  );
}
