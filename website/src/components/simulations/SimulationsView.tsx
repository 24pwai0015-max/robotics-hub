"use client";

import { AnimatePresence, motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Activity, Cpu, Play, Pause, Radar, RotateCcw, ShieldCheck, ShieldAlert, Sliders, Sparkles, Zap } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { Corner, Reveal, Spotlight, StatusDot } from "@/components/ui/motion";
import { getTheme, HubTheme, THEME_MAP } from "@/lib/theme";
import { cn } from "@/lib/utils";

type SimTab = "power" | "pwm" | "radar";

const TABS: Array<{ id: SimTab; code: string; label: string; sub: string; icon: typeof Zap }> = [
  { id: "power", code: "SIM-01", label: "Power & Stall Scope", sub: "Voltage drop & flyback kickback", icon: Zap },
  { id: "pwm", code: "SIM-02", label: "PWM & Servo Rig", sub: "Duty cycle, pulse width & torque", icon: Sliders },
  { id: "radar", code: "SIM-03", label: "Ultrasonic Arena", sub: "Click to place obstacles · live avoidance", icon: Radar },
];

/* =====================================================================
   SIM 01 — Dual-Channel Power Domain & Motor Stall Oscilloscope
   ===================================================================== */
function PowerSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [supplyV, setSupplyV] = useState(11.1);
  const [loadA, setLoadA] = useState(3.2);
  const [isolated, setIsolated] = useState(false);
  const [flyback, setFlyback] = useState(false);
  const [stats, setStats] = useState({ logicV: 4.82, spikeV: -0.4, brownout: false, spikeAlert: false });

  const simRef = useRef({
    supplyV: 11.1,
    loadA: 3.2,
    isolated: false,
    flyback: false,
    stallTimer: 0,
    kickTimer: 0,
    logicBuf: new Array<number>(240).fill(5.0),
    spikeBuf: new Array<number>(240).fill(0),
    theme: THEME_MAP[getTheme()],
  });

  useEffect(() => {
    simRef.current.supplyV = supplyV;
    simRef.current.loadA = loadA;
    simRef.current.isolated = isolated;
    simRef.current.flyback = flyback;
  }, [supplyV, loadA, isolated, flyback]);

  const triggerStall = () => {
    simRef.current.stallTimer = 58; // ~1s stall burst followed by inductive cutoff
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const onTheme = (e: Event) => {
      const id = (e as CustomEvent<HubTheme>).detail ?? getTheme();
      simRef.current.theme = THEME_MAP[id] ?? THEME_MAP.plasma;
    };
    window.addEventListener("hub:theme", onTheme);

    let raf = 0;
    let tick = 0;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      tick++;
      const s = simRef.current;

      // Resize canvas cleanly to crisp DPR
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(300, canvas.clientWidth);
      const ch = Math.max(220, canvas.clientHeight);
      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Step physics
      let stallFactor = 0;
      if (s.stallTimer > 0) {
        s.stallTimer--;
        stallFactor = 1;
        if (s.stallTimer === 0) {
          // Motor shuts off -> inductive kickback pulse!
          s.kickTimer = 20;
        }
      }

      const effCurrent = s.loadA + stallFactor * 4.8;
      // Shared rail exhibits voltage sag proportional to current * internal resistance (0.22 ohm)
      const noise = (Math.random() - 0.5) * (s.isolated ? 0.03 : 0.12 + stallFactor * 0.18);
      const rawSag = s.isolated ? 0.04 * (effCurrent / 8) : effCurrent * 0.21 * (11.1 / Math.max(7, s.supplyV));
      const logicV = Math.max(2.6, Math.min(5.15, 5.0 - rawSag + noise));

      let spikeV = (Math.random() - 0.5) * 0.35;
      if (s.kickTimer > 0) {
        const decay = s.kickTimer / 20;
        const peak = s.flyback ? -0.75 : -(18 + s.loadA * 4.2);
        spikeV = peak * Math.pow(decay, 1.4) + Math.sin(s.kickTimer * 1.9) * (s.flyback ? 0.15 : 4.5 * decay);
        s.kickTimer--;
      }

      s.logicBuf.push(logicV);
      if (s.logicBuf.length > 240) s.logicBuf.shift();
      s.spikeBuf.push(spikeV);
      if (s.spikeBuf.length > 240) s.spikeBuf.shift();

      if (tick % 6 === 0) {
        const minLogic = Math.min(...s.logicBuf.slice(-45));
        const minSpike = Math.min(...s.spikeBuf.slice(-45));
        setStats({
          logicV: Number(logicV.toFixed(2)),
          spikeV: Number(minSpike.toFixed(1)),
          brownout: minLogic < 4.2,
          spikeAlert: minSpike < -10,
        });
      }

      // Render oscilloscope
      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = "rgba(4, 6, 12, 0.92)";
      ctx.fillRect(0, 0, cw, ch);

      // Graticule grid
      ctx.strokeStyle = "rgba(255,255,255,0.055)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= cw; x += cw / 10) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ch);
        ctx.stroke();
      }
      for (let y = 0; y <= ch; y += ch / 6) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(cw, y);
        ctx.stroke();
      }

      const midY = ch * 0.52;
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(cw, midY);
      ctx.stroke();

      // Brownout threshold line (4.2V)
      const mapLogicY = (v: number) => midY - 12 - ((v - 2.5) / 2.8) * (midY - 34);
      const brownY = mapLogicY(4.2);
      ctx.save();
      ctx.setLineDash([5, 6]);
      ctx.strokeStyle = "rgba(255, 92, 138, 0.55)";
      ctx.beginPath();
      ctx.moveTo(0, brownY);
      ctx.lineTo(cw, brownY);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "rgba(255, 92, 138, 0.85)";
      ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.fillText("4.2V MCU BROWNOUT THRESHOLD", 10, brownY - 5);

      // CH1: Logic 5V Rail
      ctx.save();
      ctx.strokeStyle = s.theme.primary;
      ctx.lineWidth = 2.2;
      ctx.shadowColor = s.theme.primary;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      s.logicBuf.forEach((v, i) => {
        const x = (i / (s.logicBuf.length - 1)) * cw;
        const y = mapLogicY(v);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();

      // CH2: Inductive Kickback Spike (lower half)
      const mapSpikeY = (v: number) => midY + 26 + (Math.min(0, v) / -52) * (ch - midY - 40);
      ctx.save();
      const spikeColor = s.flyback ? "#4dffb0" : "#ff5c8a";
      ctx.strokeStyle = spikeColor;
      ctx.lineWidth = 2;
      ctx.shadowColor = spikeColor;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      s.spikeBuf.forEach((v, i) => {
        const x = (i / (s.spikeBuf.length - 1)) * cw;
        const y = mapSpikeY(v);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();

      // Channel labels
      ctx.fillStyle = s.theme.primary;
      ctx.fillText(`CH1 · 5V LOGIC RAIL (${logicV.toFixed(2)}V)`, 10, 18);
      ctx.fillStyle = spikeColor;
      ctx.fillText(`CH2 · COIL BACK-EMF (-L di/dt)`, 10, midY + 16);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hub:theme", onTheme);
    };
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Scope viewport */}
      <div className="panel relative overflow-hidden p-5 lg:col-span-8">
        <Corner />
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
          <span className="flex items-center gap-2 text-cyan">
            <StatusDot color={stats.brownout || stats.spikeAlert ? "#ff5c8a" : "#4dffb0"} />
            LIVE 60HZ DUAL-TRACE OSCILLOSCOPE
          </span>
          <span className={cn("rounded-full border px-2.5 py-0.5", stats.brownout ? "border-rose/50 bg-rose/15 text-rose" : "border-mint/40 bg-mint/10 text-mint")}>
            {stats.brownout ? "⚠ MCU BROWNOUT RESET" : "✓ MCU NOMINAL"}
          </span>
        </div>

        <div className="relative h-[300px] w-full overflow-hidden rounded-xl border border-line sm:h-[340px]">
          <canvas ref={canvasRef} className="h-full w-full block" />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono text-xs">
          <div className="rounded-xl border border-line bg-ink/60 p-3">
            <div className="text-[9px] text-dim">LOGIC RAIL</div>
            <div className={cn("mt-1 text-lg", stats.brownout ? "text-rose" : "text-fg")}>{stats.logicV.toFixed(2)} V</div>
          </div>
          <div className="rounded-xl border border-line bg-ink/60 p-3">
            <div className="text-[9px] text-dim">PEAK KICKBACK</div>
            <div className={cn("mt-1 text-lg", stats.spikeAlert ? "text-rose" : "text-mint")}>{stats.spikeV.toFixed(1)} V</div>
          </div>
          <div className="rounded-xl border border-line bg-ink/60 p-3">
            <div className="text-[9px] text-dim">MOTOR POWER</div>
            <div className="mt-1 text-lg text-fg">{(supplyV * loadA).toFixed(1)} W</div>
          </div>
          <div className="rounded-xl border border-line bg-ink/60 p-3">
            <div className="text-[9px] text-dim">PROTECTION</div>
            <div className={cn("mt-1 text-sm", isolated && flyback ? "text-mint" : "text-amber")}>
              {isolated && flyback ? "ROBONOVA SPEC" : "AT RISK"}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="panel flex flex-col justify-between gap-6 p-6 lg:col-span-4">
        <div>
          <div className="font-mono text-[10px] tracking-[0.2em] text-cyan">CIRCUIT BENCH CONTROLS</div>
          <h3 className="mt-2 font-display text-2xl tracking-tight">Break it, then protect it.</h3>
          <p className="mt-2 text-sm text-mute">
            Trigger a motor stall with protections off to watch the MCU brown out and back-EMF spike — then flip on RoboNova&apos;s isolated rail &amp; flyback diode.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-2 flex justify-between font-mono text-[11px]">
                <span className="text-mute">BATTERY (3S LiPo)</span>
                <span className="text-fg">{supplyV.toFixed(1)} V</span>
              </div>
              <input type="range" min={7.4} max={12.6} step={0.1} value={supplyV} onChange={(e) => setSupplyV(parseFloat(e.target.value))} className="hub-range" />
            </div>

            <div>
              <div className="mb-2 flex justify-between font-mono text-[11px]">
                <span className="text-mute">STEADY MOTOR LOAD</span>
                <span className="text-fg">{loadA.toFixed(1)} A</span>
              </div>
              <input type="range" min={0.5} max={7.5} step={0.1} value={loadA} onChange={(e) => setLoadA(parseFloat(e.target.value))} className="hub-range" />
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => setIsolated((v) => !v)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition",
                  isolated ? "border-mint/45 bg-mint/10 text-fg" : "border-line bg-ink/50 text-mute hover:border-line-2"
                )}
              >
                <span className="flex items-center gap-2.5 text-sm">
                  {isolated ? <ShieldCheck size={16} className="text-mint" /> : <ShieldAlert size={16} className="text-amber" />}
                  Isolated 5V Buck Rail
                </span>
                <span className={cn("font-mono text-[10px]", isolated ? "text-mint" : "text-dim")}>{isolated ? "ON" : "OFF"}</span>
              </button>

              <button
                type="button"
                onClick={() => setFlyback((v) => !v)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition",
                  flyback ? "border-mint/45 bg-mint/10 text-fg" : "border-line bg-ink/50 text-mute hover:border-line-2"
                )}
              >
                <span className="flex items-center gap-2.5 text-sm">
                  {flyback ? <ShieldCheck size={16} className="text-mint" /> : <ShieldAlert size={16} className="text-rose" />}
                  Flyback Diode (1N4007)
                </span>
                <span className={cn("font-mono text-[10px]", flyback ? "text-mint" : "text-dim")}>{flyback ? "ON" : "OFF"}</span>
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={triggerStall}
          className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-fg py-3.5 text-sm font-medium text-ink transition hover:shadow-[0_0_32px_color-mix(in_srgb,var(--color-cyan)_45%,transparent)]"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-cyan to-violet transition-transform duration-500 group-hover:translate-x-0" />
          <Zap size={15} className="relative" />
          <span className="relative">Trigger Motor Stall + Cutoff</span>
        </button>
      </div>
    </div>
  );
}

/* =====================================================================
   SIM 02 — PWM Duty Cycle & Servo Control Rig
   ===================================================================== */
function PwmSim() {
  const [mode, setMode] = useState<"servo" | "motor">("servo");
  const [angle, setAngle] = useState(90);
  const [duty, setDuty] = useState(55);
  const [sweep, setSweep] = useState(false);

  const springAngle = useSpring(angle, { stiffness: 120, damping: 16 });
  const hornRotate = useTransform(springAngle, (a) => a - 90);

  useEffect(() => {
    springAngle.set(angle);
  }, [angle, springAngle]);

  useEffect(() => {
    if (!sweep) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const s = (now - t0) / 1000;
      if (mode === "servo") setAngle(Math.round(90 + Math.sin(s * 1.8) * 85));
      else setDuty(Math.round(50 + Math.sin(s * 1.4) * 45));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sweep, mode]);

  const pulseMs = 1.0 + (angle / 180) * 1.0; // 1.0ms -> 2.0ms out of 20ms period
  const effectiveDuty = mode === "servo" ? (pulseMs / 20) * 100 : duty;
  const vAvg = (5.0 * effectiveDuty) / 100;
  const visualRatio = mode === "servo" ? 0.14 + (angle / 180) * 0.42 : Math.max(0.05, Math.min(0.95, duty / 100));

  // Build 4-cycle SVG square wave path
  const cycles = 4;
  const cycW = 120;
  const hiY = 24;
  const loY = 92;
  let pathD = `M 0 ${loY}`;
  for (let i = 0; i < cycles; i++) {
    const x0 = i * cycW;
    const xHi = x0 + cycW * visualRatio;
    const xEnd = (i + 1) * cycW;
    pathD += ` L ${x0} ${hiY} L ${xHi} ${hiY} L ${xHi} ${loY} L ${xEnd} ${loY}`;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Waveform + Controls */}
      <div className="panel flex flex-col justify-between gap-6 p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-cyan">PULSE-WIDTH MODULATION</div>
            <h3 className="mt-1 font-display text-2xl">{mode === "servo" ? "SG90 Servo · 50 Hz (20ms)" : "DC Gear Motor · 1 kHz H-Bridge"}</h3>
          </div>
          <div className="flex rounded-full border border-line-2 bg-ink/80 p-1 font-mono text-[10px]">
            <button
              type="button"
              onClick={() => setMode("servo")}
              className={cn("rounded-full px-3 py-1 transition", mode === "servo" ? "bg-fg text-ink" : "text-mute hover:text-fg")}
            >
              SERVO
            </button>
            <button
              type="button"
              onClick={() => setMode("motor")}
              className={cn("rounded-full px-3 py-1 transition", mode === "motor" ? "bg-fg text-ink" : "text-mute hover:text-fg")}
            >
              DC MOTOR
            </button>
          </div>
        </div>

        {/* Animated Square Wave */}
        <div className="relative overflow-hidden rounded-xl border border-line bg-ink p-4">
          <Corner className="h-2! w-2! opacity-50" />
          <svg viewBox="0 0 480 116" className="h-36 w-full">
            <line x1="0" y1={hiY} x2="480" y2={hiY} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
            <line x1="0" y1={loY} x2="480" y2={loY} stroke="rgba(255,255,255,0.08)" />
            <motion.path d={pathD} fill="none" stroke="var(--color-cyan)" strokeWidth="2.4" strokeLinejoin="round" />
            <circle r="4" fill="#ffffff">
              <animateMotion dur="2.2s" repeatCount="indefinite" path={pathD} />
            </circle>
          </svg>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-dim">
            <span>HIGH: 5.0V</span>
            <span className="text-cyan">{mode === "servo" ? `PULSE WIDTH: ${pulseMs.toFixed(2)} ms` : `DUTY CYCLE: ${duty}%`}</span>
            <span>V_AVG: {vAvg.toFixed(2)} V</span>
          </div>
        </div>

        {/* Sliders & Sweep */}
        <div className="space-y-4">
          {mode === "servo" ? (
            <div>
              <div className="mb-2 flex justify-between font-mono text-xs">
                <span className="text-mute">TARGET ANGLE</span>
                <span className="text-cyan">{angle}°</span>
              </div>
              <input type="range" min={0} max={180} value={angle} onChange={(e) => { setSweep(false); setAngle(Number(e.target.value)); }} className="hub-range" />
            </div>
          ) : (
            <div>
              <div className="mb-2 flex justify-between font-mono text-xs">
                <span className="text-mute">PWM DUTY CYCLE</span>
                <span className="text-cyan">{duty}%</span>
              </div>
              <input type="range" min={0} max={100} value={duty} onChange={(e) => { setSweep(false); setDuty(Number(e.target.value)); }} className="hub-range" />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSweep((s) => !s)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition",
                sweep ? "border-cyan bg-cyan/15 text-cyan" : "border-line-2 text-mute hover:text-fg"
              )}
            >
              {sweep ? <Pause size={13} /> : <Play size={13} />}
              {sweep ? "STOP SWEEP" : "AUTO SWEEP"}
            </button>
            {mode === "servo" &&
              [0, 45, 90, 135, 180].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setSweep(false);
                    setAngle(preset);
                  }}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] text-mute transition hover:border-cyan/50 hover:text-fg"
                >
                  {preset}°
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Mechanical Actuator Visualizer */}
      <div className="panel flex flex-col items-center justify-between p-8 lg:col-span-5">
        <div className="flex w-full items-center justify-between font-mono text-[10px] text-dim">
          <span>ACTUATOR OUTPUT</span>
          <span className="text-cyan">{mode === "servo" ? "SG90 PAN HEAD" : `${Math.round(duty * 2)} RPM`}</span>
        </div>

        <div className="relative my-4 grid h-60 w-60 place-items-center">
          <svg viewBox="0 0 240 240" className="h-full w-full">
            {mode === "servo" ? (
              <>
                {/* Protractor arc */}
                <path d="M 30 155 A 90 90 0 0 1 210 155" fill="none" stroke="var(--color-line-2)" strokeWidth="2" />
                {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
                  const rad = ((180 - deg) * Math.PI) / 180;
                  const x1 = 120 + Math.cos(rad) * 82;
                  const y1 = 155 - Math.sin(rad) * 82;
                  const x2 = 120 + Math.cos(rad) * 95;
                  const y2 = 155 - Math.sin(rad) * 95;
                  return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-dim)" strokeWidth="1.5" />;
                })}
                <motion.g style={{ rotate: hornRotate, originX: "120px", originY: "155px" }}>
                  <rect x="110" y="71" width="20" height="92" rx="10" fill="var(--color-panel-2)" stroke="var(--color-cyan)" strokeWidth="2" />
                  <circle cx="120" cy="85" r="3.5" fill="var(--color-cyan)" />
                  <circle cx="120" cy="101" r="2.5" fill="var(--color-mute)" />
                  <circle cx="120" cy="155" r="18" fill="var(--color-ink)" stroke="var(--color-cyan)" strokeWidth="2" />
                  <circle cx="120" cy="155" r="5" fill="#ffffff" />
                </motion.g>
              </>
            ) : (
              <>
                {/* Stator housing */}
                <circle cx="120" cy="120" r="84" fill="none" stroke="var(--color-line-2)" strokeWidth="2" />
                <circle cx="120" cy="120" r="74" fill="none" stroke="var(--color-line)" strokeDasharray="4 6" strokeWidth="1.5" />
                <motion.g
                  animate={{ rotate: duty > 0 ? 360 : 0 }}
                  transition={{ duration: Math.max(0.22, 2.6 - (duty / 100) * 2.35), repeat: duty > 0 ? Infinity : 0, ease: "linear" }}
                  style={{ originX: "120px", originY: "120px" }}
                >
                  <circle cx="120" cy="120" r="58" fill="none" stroke="var(--color-cyan)" strokeWidth="2.2" strokeDasharray="16 10" />
                  <line x1="120" y1="68" x2="120" y2="172" stroke="var(--color-amber)" strokeWidth="4" strokeLinecap="round" />
                  <line x1="68" y1="120" x2="172" y2="120" stroke="var(--color-cyan)" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="120" cy="120" r="15" fill="var(--color-ink)" stroke="#fff" strokeWidth="2" />
                  <circle cx="120" cy="120" r="4" fill="var(--color-cyan)" />
                </motion.g>
              </>
            )}
          </svg>
        </div>

        <div className="grid w-full grid-cols-3 gap-2 font-mono text-center text-xs">
          <div className="rounded-xl border border-line bg-ink/60 py-2.5">
            <span className="block text-[9px] text-dim">FREQ</span>
            <span>{mode === "servo" ? "50 Hz" : "1 kHz"}</span>
          </div>
          <div className="rounded-xl border border-line bg-ink/60 py-2.5">
            <span className="block text-[9px] text-dim">{mode === "servo" ? "ANGLE" : "SPEED"}</span>
            <span className="text-cyan">{mode === "servo" ? `${angle}°` : `${duty}%`}</span>
          </div>
          <div className="rounded-xl border border-line bg-ink/60 py-2.5">
            <span className="block text-[9px] text-dim">SIGNAL</span>
            <span>{mode === "servo" ? `${pulseMs.toFixed(2)}ms` : `${vAvg.toFixed(1)}V`}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   SIM 03 — Ultrasonic Radar & Autonomous Obstacle Arena
   ===================================================================== */
type Obstacle = { x: number; y: number; r: number };

const DEFAULT_OBSTACLES: Obstacle[] = [
  { x: 0.28, y: 0.34, r: 28 },
  { x: 0.68, y: 0.28, r: 34 },
  { x: 0.52, y: 0.68, r: 30 },
  { x: 0.8, y: 0.72, r: 24 },
];

function RadarSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [running, setRunning] = useState(true);
  const [obsCount, setObsCount] = useState(DEFAULT_OBSTACLES.length);
  const [hud, setHud] = useState({ state: "CRUISE", nearestCm: 240, heading: 0 });

  const arenaRef = useRef({
    running: true,
    bot: { x: 140, y: 180, angle: 0.25, turnDir: 1, state: "CRUISE" },
    trail: [] as Array<{ x: number; y: number }>,
    obstacles: DEFAULT_OBSTACLES.map((o) => ({ ...o })),
    theme: THEME_MAP[getTheme()],
  });

  useEffect(() => {
    arenaRef.current.running = running;
  }, [running]);

  const resetArena = () => {
    arenaRef.current.obstacles = DEFAULT_OBSTACLES.map((o) => ({ ...o }));
    arenaRef.current.bot = { x: 130, y: 180, angle: 0.2, turnDir: 1, state: "CRUISE" };
    arenaRef.current.trail = [];
    setObsCount(DEFAULT_OBSTACLES.length);
  };

  const onCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const obs = arenaRef.current.obstacles;
    // Remove if clicking near existing obstacle; otherwise spawn new one
    const hitIdx = obs.findIndex((o) => Math.hypot((o.x - nx) * rect.width, (o.y - ny) * rect.height) < o.r + 10);
    if (hitIdx >= 0) obs.splice(hitIdx, 1);
    else if (obs.length < 14) obs.push({ x: nx, y: ny, r: 22 + Math.random() * 14 });
    setObsCount(obs.length);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const onTheme = (e: Event) => {
      const id = (e as CustomEvent<HubTheme>).detail ?? getTheme();
      arenaRef.current.theme = THEME_MAP[id] ?? THEME_MAP.plasma;
    };
    window.addEventListener("hub:theme", onTheme);

    let raf = 0;
    let tick = 0;
    const MAX_RANGE = 165;

    const step = () => {
      raf = requestAnimationFrame(step);
      tick++;
      const a = arenaRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(300, canvas.clientWidth);
      const ch = Math.max(260, canvas.clientHeight);
      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const bot = a.bot;
      const rays = 15;
      const fov = Math.PI * 0.62;
      let minHit = MAX_RANGE;
      let leftClear = 0;
      let rightClear = 0;
      const rayHits: Array<{ x: number; y: number; hit: boolean }> = [];

      // Cast ultrasonic cone rays
      for (let i = 0; i < rays; i++) {
        const rel = -fov / 2 + (i / (rays - 1)) * fov;
        const ang = bot.angle + rel;
        const dx = Math.cos(ang);
        const dy = Math.sin(ang);
        let dist = MAX_RANGE;
        let hit = false;

        // Wall intersection
        if (dx > 0.001) dist = Math.min(dist, (cw - 14 - bot.x) / dx);
        if (dx < -0.001) dist = Math.min(dist, (14 - bot.x) / dx);
        if (dy > 0.001) dist = Math.min(dist, (ch - 14 - bot.y) / dy);
        if (dy < -0.001) dist = Math.min(dist, (14 - bot.y) / dy);
        if (dist < MAX_RANGE - 1) hit = true;

        // Obstacle circles
        for (const o of a.obstacles) {
          const ox = o.x * cw;
          const oy = o.y * ch;
          const fx = bot.x - ox;
          const fy = bot.y - oy;
          const b = 2 * (fx * dx + fy * dy);
          const c = fx * fx + fy * fy - (o.r + 8) * (o.r + 8);
          const disc = b * b - 4 * c;
          if (disc > 0) {
            const tHit = (-b - Math.sqrt(disc)) / 2;
            if (tHit > 0 && tHit < dist) {
              dist = tHit;
              hit = true;
            }
          }
        }

        if (dist < minHit) minHit = dist;
        if (rel < 0) leftClear += dist;
        else if (rel > 0) rightClear += dist;
        rayHits.push({ x: bot.x + dx * dist, y: bot.y + dy * dist, hit });
      }

      // Autonomous Sense -> Think -> Act movement
      if (a.running) {
        if (minHit < 76) {
          bot.state = "AVOIDING";
          bot.turnDir = leftClear > rightClear ? -1 : 1;
          bot.angle += bot.turnDir * 0.068;
          bot.x += Math.cos(bot.angle) * 0.55;
          bot.y += Math.sin(bot.angle) * 0.55;
        } else {
          bot.state = minHit < 125 ? "SCANNING" : "CRUISE";
          bot.angle += Math.sin(tick * 0.015) * 0.006;
          bot.x += Math.cos(bot.angle) * 1.95;
          bot.y += Math.sin(bot.angle) * 1.95;
        }
        bot.x = Math.max(24, Math.min(cw - 24, bot.x));
        bot.y = Math.max(24, Math.min(ch - 24, bot.y));
        if (tick % 3 === 0) {
          a.trail.push({ x: bot.x, y: bot.y });
          if (a.trail.length > 75) a.trail.shift();
        }
      }

      if (tick % 8 === 0) {
        setHud({
          state: bot.state,
          nearestCm: Math.round((minHit / MAX_RANGE) * 320),
          heading: Math.round((((bot.angle * 180) / Math.PI) % 360 + 360) % 360),
        });
      }

      // Draw Arena
      ctx.fillStyle = "rgba(4, 6, 12, 0.95)";
      ctx.fillRect(0, 0, cw, ch);

      // Grid
      ctx.strokeStyle = "rgba(255,255,255,0.045)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= cw; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ch);
        ctx.stroke();
      }
      for (let y = 0; y <= ch; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(cw, y);
        ctx.stroke();
      }

      // Breadcrumb path
      if (a.trail.length > 1) {
        ctx.strokeStyle = `${a.theme.primary}44`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        a.trail.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
      }

      // Sonar cone polygon
      ctx.beginPath();
      ctx.moveTo(bot.x, bot.y);
      rayHits.forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.fillStyle = bot.state === "AVOIDING" ? "rgba(255, 181, 71, 0.14)" : `${a.theme.primary}1a`;
      ctx.fill();

      // Sonar rays & echo blips
      rayHits.forEach((p) => {
        ctx.strokeStyle = p.hit ? "rgba(255, 181, 71, 0.45)" : `${a.theme.primary}30`;
        ctx.beginPath();
        ctx.moveTo(bot.x, bot.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        if (p.hit) {
          ctx.fillStyle = "#ffb547";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Obstacles
      a.obstacles.forEach((o) => {
        const ox = o.x * cw;
        const oy = o.y * ch;
        ctx.fillStyle = "rgba(24, 30, 48, 0.9)";
        ctx.strokeStyle = `${a.theme.secondary}aa`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ox, oy, o.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // RoboNova bot marker
      ctx.save();
      ctx.translate(bot.x, bot.y);
      ctx.rotate(bot.angle);
      ctx.fillStyle = "#0a0d17";
      ctx.strokeStyle = a.theme.primary;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Nose arrow
      ctx.fillStyle = a.theme.primary;
      ctx.beginPath();
      ctx.moveTo(11, 0);
      ctx.lineTo(2, -5);
      ctx.lineTo(2, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    step();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hub:theme", onTheme);
    };
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="panel relative overflow-hidden p-5 lg:col-span-8">
        <Corner />
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
          <span className="flex items-center gap-2 text-cyan">
            <StatusDot color={hud.state === "AVOIDING" ? "#ffb547" : "#4dffb0"} />
            HC-SR04 AUTONOMOUS NAVIGATION ARENA
          </span>
          <span className="text-dim">CLICK ANYWHERE TO PLACE / REMOVE OBSTACLES</span>
        </div>

        <div className="relative h-[340px] w-full overflow-hidden rounded-xl border border-line sm:h-[380px]">
          <canvas ref={canvasRef} onClick={onCanvasClick} className="block h-full w-full cursor-crosshair" />
        </div>
      </div>

      <div className="panel flex flex-col justify-between gap-6 p-6 lg:col-span-4">
        <div>
          <div className="font-mono text-[10px] tracking-[0.2em] text-cyan">AUTONOMY TELEMETRY</div>
          <h3 className="mt-2 font-display text-2xl tracking-tight">Sense → Think → Steer.</h3>
          <p className="mt-2 text-sm text-mute">
            RoboNova fires a 15-ray ultrasonic fan ahead, compares left vs. right clearance, and steers autonomously away from anything you place in its path.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 font-mono text-xs">
            <div className="rounded-xl border border-line bg-ink/60 p-3.5">
              <div className="text-[9px] text-dim">BEHAVIOR STATE</div>
              <div className={cn("mt-1 text-base", hud.state === "AVOIDING" ? "text-amber" : "text-mint")}>{hud.state}</div>
            </div>
            <div className="rounded-xl border border-line bg-ink/60 p-3.5">
              <div className="text-[9px] text-dim">NEAREST ECHO</div>
              <div className="mt-1 text-base text-fg">{hud.nearestCm} cm</div>
            </div>
            <div className="rounded-xl border border-line bg-ink/60 p-3.5">
              <div className="text-[9px] text-dim">HEADING</div>
              <div className="mt-1 text-base text-cyan">{hud.heading}°</div>
            </div>
            <div className="rounded-xl border border-line bg-ink/60 p-3.5">
              <div className="text-[9px] text-dim">OBSTACLES</div>
              <div className="mt-1 text-base text-fg">{obsCount}</div>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-fg py-3 text-xs font-medium text-ink transition hover:opacity-90"
          >
            {running ? <Pause size={14} /> : <Play size={14} />}
            {running ? "Pause Rover" : "Resume Rover"}
          </button>
          <button
            type="button"
            onClick={resetArena}
            className="inline-flex items-center gap-1.5 rounded-full border border-line-2 px-4 py-3 font-mono text-xs text-mute transition hover:border-cyan/50 hover:text-fg"
          >
            <RotateCcw size={13} /> RESET
          </button>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   MAIN SIMULATIONS VIEW
   ===================================================================== */
export default function SimulationsView() {
  const [tab, setTab] = useState<SimTab>("power");

  return (
    <>
      <PageHeader
        code="05"
        label="Simulations"
        title="Simulations."
        accent="Break it safely."
        desc="Interactive browser-native physics sandboxes mirroring our robotics curriculum — test voltage drops, tune PWM duty cycles, and challenge RoboNova's obstacle radar before wiring real hardware."
      >
        <div className="flex items-center gap-3 rounded-full border border-line-2 bg-panel px-5 py-3 font-mono text-xs text-fg">
          <Sparkles size={14} className="text-cyan" /> 3 LIVE INTERACTIVE SANDBOXES
        </div>
      </PageHeader>

      <section className="pb-28">
        <div className="shell">
          {/* Sandbox Selector */}
          <Reveal className="mb-10 grid gap-3 md:grid-cols-3">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "panel group relative flex items-start gap-4 p-5 text-left transition",
                    active ? "border-cyan/60! bg-white/[0.04]" : "hover:border-line-2"
                  )}
                >
                  <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition", active ? "border-cyan bg-cyan/15 text-cyan" : "border-line text-mute group-hover:text-fg")}>
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-dim">{t.code}</span>
                    <span className="mt-0.5 block font-display text-lg text-fg">{t.label}</span>
                    <span className="mt-0.5 block text-xs text-mute">{t.sub}</span>
                  </span>
                </button>
              );
            })}
          </Reveal>

          {/* Active Sandbox Stage */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {tab === "power" && <PowerSim />}
              {tab === "pwm" && <PwmSim />}
              {tab === "radar" && <RadarSim />}
            </motion.div>
          </AnimatePresence>

          {/* Footer Engineering Note */}
          <Reveal className="mt-10">
            <Spotlight className="panel flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan/10 text-cyan">
                  <Activity size={18} />
                </span>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-dim">NEXT IN SIMULATIONS</div>
                  <div className="text-sm text-mute">PID motor velocity tuning, inverse kinematics arm solver, and ROS2 node graph explorer.</div>
                </div>
              </div>
              <span className="flex items-center gap-2 font-mono text-[10px] text-cyan">
                <Cpu size={13} /> CLIENT-SIDE 60FPS PHYSICS
              </span>
            </Spotlight>
          </Reveal>
        </div>
      </section>
    </>
  );
}
