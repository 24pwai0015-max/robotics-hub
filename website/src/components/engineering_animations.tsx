'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';

const motionQuery = '(prefers-reduced-motion: reduce)';
function subscribeMotion(listener: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}
function getMotionPreference() {
  return window.matchMedia(motionQuery).matches;
}
function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, getMotionPreference, () => true);
}

function CircuitAnimation() {
  const reduced = useReducedMotion();
  const [closed, setClosed] = useState(true);
  const [playing, setPlaying] = useState(false);
  const moving = playing && closed && !reduced;
  const current = closed ? '1.82' : '0.00';
  return (
    <section id="current" className="visual-lab" aria-labelledby="current-heading">
      <div className="visual-controls">
        <p className="eyebrow">Electronics</p>
        <h2 id="current-heading">Follow the current</h2>
        <p>Opening the switch breaks the series path. Closing it allows conventional current from the positive terminal through the resistor and LED.</p>
        <div className="visual-readout">
          <span className="visual-label">{closed ? 'Closed circuit' : 'Open circuit'}</span>
          <output aria-live="polite" data-testid="current-value">{current} <span>mA</span></output>
          <span className="small">Calculated · 2.4 V source, 2.0 V LED assumption, 220 Ω</span>
        </div>
        <div className="visual-actions">
          <button type="button" className="button primary" onClick={() => { setClosed(!closed); setPlaying(false); }}>{closed ? 'Open switch' : 'Close switch'}</button>
          <button type="button" className="button" disabled={!closed || reduced} onClick={() => setPlaying(!playing)}>{moving ? 'Pause current' : 'Animate current'}</button>
        </div>
        <p className="small">The moving dashes show direction, not electron speed. This idealized LED result is not a measurement.</p>
      </div>
      <figure className="visual-figure">
        <svg viewBox="0 0 540 302" role="img" aria-labelledby="current-title current-desc">
          <title id="current-title">Interactive series circuit</title>
          <desc id="current-desc">2.4 volt battery, switch, 220 ohm resistor and red LED. The switch is {closed ? 'closed and the LED is modeled as on' : 'open and the LED is modeled as off'}.</desc>
          <rect x="8" y="8" width="524" height="286" rx="15" fill="#091e20" stroke="#547470"/>
          <g className="lab-svg-wire">
            <path d="M74 137V69H141M183 69H230M350 69H452V126M452 171V237H74V173"/>
            <path d="M54 137h40M63 149h22M54 161h40M63 173h22"/>
            <circle cx="145" cy="69" r="4" fill="#102c2c"/><circle cx="179" cy="69" r="4" fill="#102c2c"/>
            <path d={closed ? 'M149 69H175' : 'M149 69L175 45'}/>
            <rect x="230" y="53" width="120" height="32" rx="4" fill="#102c2c"/>
            <path d="M431 126h42l-21 37zM431 163h42M452 163v8" fill={closed ? '#f2d4cf' : '#fff'} stroke={closed ? '#a6473d' : '#202821'}/>
          </g>
          <g stroke={closed ? '#a6473d' : '#93a098'} fill="none" strokeWidth="2.5" strokeLinecap="round">
            <path d="M474 127l19-19m-8 0h8v8M481 142l19-19m-8 0h8v8"/>
          </g>
          {closed && <g>
            <path data-testid="current-path" className={moving ? 'flow-path flow-playing' : 'flow-path'} d="M85 69H137M187 69H225M355 69H452V120M452 180V237H85" />
            <path d="M104 62l11 7-11 7M445 99l7 11 7-11M182 230l-11 7 11 7" stroke="#73fbd0" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </g>}
          <g className="lab-svg-text">
            <text x="39" y="132">+</text><text x="39" y="178">−</text><text x="36" y="204">2.4 V</text>
            <text x="162" y="102" textAnchor="middle">{closed ? 'Closed' : 'Open'}</text>
            <text x="290" y="75" textAnchor="middle" fontWeight="700">220 Ω</text>
            <text x="416" y="193" textAnchor="middle">{closed ? 'LED on' : 'LED off'}</text>
            <text x="270" y="263" textAnchor="middle" className="lab-svg-muted">Return path</text>
          </g>
        </svg>
        <figcaption>Series circuit schematic. Switch state and current are calculated, not sensed from hardware.</figcaption>
      </figure>
    </section>
  );
}

type Direction = 'forward' | 'reverse' | 'stop';
function PwmAnimation() {
  const reduced = useReducedMotion();
  const [duty, setDuty] = useState(50);
  const [direction, setDirection] = useState<Direction>('forward');
  const [playing, setPlaying] = useState(false);
  const effective = direction === 'stop' ? 0 : duty;
  const period = 190;
  const start = 87;
  const firstEdge = start + period * effective / 100;
  const secondEdge = firstEdge + period;
  const voltagePath = effective === 0 ? `M${start} 207H${start + 2 * period}` :
    effective === 100 ? `M${start} 145H${start + 2 * period}` :
      `M${start} 207V145H${firstEdge}V207H${start + period}V145H${secondEdge}V207H${start + 2 * period}`;
  const motion = playing && !reduced;
  const signed = direction === 'stop' || effective === 0 ? 0 : direction === 'reverse' ? -effective : effective;
  return (
    <section id="pwm" className="visual-lab" aria-labelledby="pwm-heading">
      <div className="visual-controls">
        <p className="eyebrow">Motor control</p>
        <h2 id="pwm-heading">Control a motor command</h2>
        <p>Changing PWM duty cycle changes the portion of a period spent high. Direction is a separate command to a suitable motor driver.</p>
        <label htmlFor="animation-duty">Requested duty cycle <strong>{duty}%</strong></label>
        <input className="visual-range" id="animation-duty" type="range" min="0" max="100" step="5" value={duty} onChange={e => setDuty(Number(e.target.value))}/>
        <label htmlFor="animation-direction">Direction request</label>
        <select id="animation-direction" value={direction} onChange={e => setDirection(e.target.value as Direction)}>
          <option value="forward">Forward</option><option value="reverse">Reverse</option><option value="stop">Stop</option>
        </select>
        <div className="visual-readout compact">
          <span className="visual-label">Illustrative signed command</span>
          <output data-testid="pwm-command" aria-live="polite">{signed > 0 ? '+' : ''}{signed}<span>%</span></output>
          <span className="small">Effective duty: {effective}% · on-time = {(effective / 100).toFixed(2)}T</span>
        </div>
        <div className="visual-actions">
          <button type="button" className="button primary" disabled={reduced} onClick={() => setPlaying(!playing)}>{motion ? 'Pause PWM' : 'Animate PWM'}</button>
          <button type="button" className="button" onClick={() => { setDirection('stop'); setPlaying(false); }}>Stop command</button>
        </div>
        <p className="small">The shaft marker illustrates direction only, not RPM. There is no reversal interlock in this teaching diagram; use the <Link href="/projects">tested motor-control simulation</Link> to study command safety.</p>
      </div>
      <figure className="visual-figure">
        <svg viewBox="0 0 540 310" role="img" aria-labelledby="pwm-title pwm-desc">
          <title id="pwm-title">Motor command and PWM waveform</title>
          <desc id="pwm-desc">A conceptual motor showing a {direction} command and a digital waveform with {effective} percent duty cycle across two equal periods.</desc>
          <rect x="8" y="8" width="524" height="294" rx="15" fill="#091e20" stroke="#547470"/>
          <g className="lab-svg-wire">
            <rect x="77" y="31" width="126" height="76" rx="8" fill="#102c2c"/>
            <path d="M203 51h35m-35 35h35"/>
            <rect x="238" y="37" width="133" height="65" rx="9" fill="#163f39"/>
            <path d="M371 69h43" strokeWidth="8"/>
            <circle cx="430" cy="69" r="29" fill="#102c2c"/>
            <g data-testid="motor-marker" className={motion && effective > 0 ? `shaft-moving ${direction === 'reverse' ? 'shaft-reverse' : ''}` : ''}>
              <path d="M430 69V47" stroke="#73fbd0" strokeWidth="5"/>
              <circle cx="430" cy="69" r="4" fill="#73fbd0"/>
            </g>
          </g>
          <g className="lab-svg-text"><text x="140" y="73" textAnchor="middle">Driver</text><text x="304" y="73" textAnchor="middle" fontWeight="700">DC motor</text><text x="430" y="117" textAnchor="middle" fontSize="13">{effective === 0 ? 'No drive' : direction}</text></g>
          <rect x="74" y="132" width="407" height="90" rx="5" fill="#102c2c" stroke="#547470"/>
          <path d="M87 136V220M277 136V220M467 136V220" stroke="#628781" strokeDasharray="4 4" strokeWidth="1.5"/>
          <path d="M87 145H467M87 207H467" stroke="#547470" fill="none"/>
          <path data-testid="pwm-wave" d={voltagePath} stroke="#73fbd0" strokeWidth="3.5" fill="none" strokeLinejoin="round"/>
          <g data-testid="pwm-cursor" className={motion ? 'pwm-cursor-moving' : ''}>
            <path d="M87 134V218" stroke="#ffc273" strokeWidth="2.5"/><circle cx="87" cy="134" r="4" fill="#ffc273"/>
          </g>
          <g className="lab-svg-text"><text x="24" y="150" fontSize="14">HIGH</text><text x="28" y="211" fontSize="14">LOW</text><text x="87" y="244" textAnchor="middle">0</text><text x="277" y="244" textAnchor="middle">T</text><text x="467" y="244" textAnchor="middle">2T</text><text x="270" y="274" textAnchor="middle" className="lab-svg-muted">Equal period, variable on-time</text></g>
        </svg>
        <figcaption>Idealized PWM request. No actual voltage, driver state or motor motion is measured.</figcaption>
      </figure>
    </section>
  );
}

type Scenario = 'blocked' | 'clear' | 'stale';
const phaseNames = ['Sense', 'Plan', 'Validate', 'Act'] as const;
function DecisionAnimation() {
  const reduced = useReducedMotion();
  const [scenario, setScenario] = useState<Scenario>('blocked');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const approved = scenario === 'clear';
  const observed = scenario === 'blocked' ? 'Obstacle detected' : scenario === 'stale' ? 'Sensor data stale' : 'Path reported clear';
  const validation = approved ? 'Forward allowed in model' : 'Forward rejected';
  const output = approved ? 'BOUNDED FORWARD' : 'STOP';
  const details = [
    observed,
    'A planner proposes forward motion.',
    approved ? 'The model accepts a bounded request.' : 'The model rejects an unsafe or unknown request.',
    approved ? 'The illustrative controller issues bounded forward.' : 'The illustrative controller issues STOP.',
  ];
  useEffect(() => {
    if (!playing || reduced || step >= 3) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step === 2) setPlaying(false);
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [playing, reduced, step]);
  const moving = step === 3 && approved;
  const values = [observed, 'Forward requested', validation, output];
  return (
    <section id="decision" className="visual-lab" aria-labelledby="decision-heading">
      <div className="visual-controls">
        <p className="eyebrow">Perception & control</p>
        <h2 id="decision-heading">How a robot makes a decision</h2>
        <p>Walk through one simplified sensor-to-controller decision. A planner proposes movement; the validator constrains it.</p>
        <label htmlFor="animation-scenario">Sensor scenario</label>
        <select id="animation-scenario" value={scenario} onChange={e => { setScenario(e.target.value as Scenario); setStep(0); setPlaying(false); }}>
          <option value="blocked">Obstacle detected</option><option value="clear">Path reported clear</option><option value="stale">Sensor update missing</option>
        </select>
        <div className="visual-readout compact">
          <span className="visual-label" data-testid="decision-phase">{phaseNames[step]}</span>
          <strong className="visual-decision-text" data-testid="decision-command" aria-live="polite">{step === 3 ? output : values[step]}</strong>
          <span className="small">{details[step]}</span>
        </div>
        <div className="visual-actions">
          <button type="button" className="button primary" disabled={reduced} onClick={() => { if (playing) setPlaying(false); else { if (step === 3) setStep(0); setPlaying(true); } }}>{playing && !reduced ? 'Pause sequence' : 'Play sequence'}</button>
          <button type="button" className="button" disabled={step === 3} onClick={() => { setPlaying(false); setStep(step + 1); }}>Next step</button>
          <button type="button" className="button" onClick={() => { setPlaying(false); setStep(0); }}>Reset</button>
        </div>
        <p className="small">A teaching example only. No physical robot, safety certification or validated sensor geometry.</p>
      </div>
      <div className="visual-figure">
        <figure>
          <svg viewBox="0 0 540 214" role="img" aria-labelledby="decision-title decision-desc">
            <title id="decision-title">Simplified robot decision environment</title>
            <desc id="decision-desc">{observed}. The model robot {moving ? 'moves forward in the clear scenario' : 'remains stopped'}.</desc>
            <rect x="8" y="8" width="524" height="198" rx="15" fill="#091e20" stroke="#547470"/>
            <path d="M40 105H500" stroke="#628781" strokeWidth="2" strokeDasharray="8 8"/>
            {scenario !== 'stale' && <path d={moving ? 'M303 105L476 45V165Z' : 'M174 105L476 45V165Z'} fill="#17483e" fillOpacity=".75" stroke="#68dfba" strokeDasharray="6 6"/>}
            <g className="decision-rover" data-testid="decision-rover" style={{ transform: moving ? 'translateX(129px)' : 'translateX(0px)' }}>
              <rect x="61" y="63" width="116" height="84" rx="12" fill="#163f39" stroke="#73fbd0" strokeWidth="2.5"/>
              {[74, 132].map(x => <g key={x}><rect x={x} y="55" width="33" height="16" rx="5" fill="#b1c6c2"/><rect x={x} y="139" width="33" height="16" rx="5" fill="#b1c6c2"/></g>)}
              <rect x="84" y="86" width="54" height="38" rx="5" fill="#102c2c" stroke="#73fbd0"/>
              <text x="111" y="110" className="lab-svg-text" textAnchor="middle" fontSize="14" fontWeight="700">MCU</text><circle cx="168" cy="97" r="4" fill="#73fbd0"/><circle cx="168" cy="113" r="4" fill="#73fbd0"/>
            </g>
            {scenario === 'blocked' && <g><rect x="403" y="62" width="82" height="87" rx="6" fill="#502b2d" stroke="#ff9689" strokeWidth="2"/><text x="444" y="108" className="lab-svg-text" textAnchor="middle" fontSize="14" fontWeight="700">Obstacle</text></g>}
            {scenario === 'stale' && <text x="361" y="110" className="lab-svg-text" textAnchor="middle">No fresh input</text>}
            <text x="270" y="188" className="lab-svg-text" textAnchor="middle" fontWeight="700">{step === 3 ? output : observed}</text>
          </svg>
        </figure>
        <ol className="phase-list" aria-label="Decision sequence">
          {phaseNames.map((name, i) => <li key={name} aria-current={i === step ? 'step' : undefined} className={i === step ? 'phase-active' : ''}><strong>{name}</strong><span>{i <= step ? values[i] : 'Pending'}</span></li>)}
        </ol>
        <p className="small">Control output remains stopped until the model reaches the act step. An obstacle or missing sensor update results in STOP.</p>
      </div>
    </section>
  );
}
export default function EngineeringAnimations() {
  const reduced = useReducedMotion();
  return (
    <>
      {reduced && <p className="notice" role="status">Reduced motion is on. Use the switches, slider and Next step controls to explore without automatic movement.</p>}
      <CircuitAnimation/>
      <PwmAnimation/>
      <DecisionAnimation/>
    </>
  );
}
