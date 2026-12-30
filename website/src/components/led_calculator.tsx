'use client';
import { useState } from 'react';

const options = [
  { name: 'One 220 Ω resistor', resistance: 220 },
  { name: 'One 100 Ω resistor', resistance: 100 },
  { name: 'Two 220 Ω in series', resistance: 440 },
  { name: 'Two 220 Ω in parallel', resistance: 110 },
];

export default function LedCalculator() {
  const [index, setIndex] = useState(0);
  const resistance = options[index].resistance;
  const current = 0.4 / resistance * 1000;
  return (
    <section className="lab" aria-labelledby="calculator-heading">
      <div>
        <h2 id="calculator-heading">Current limiting</h2>
        <p>Compare resistor networks using the fixed theoretical assumptions from the December 30 session.</p>
        <label htmlFor="network">Resistor configuration</label>
        <select id="network" value={index} onChange={event => setIndex(Number(event.target.value))}>
          {options.map((option, i) => <option key={option.name} value={i}>{option.name}</option>)}
        </select>
        <dl className="measurement">
          <div><dt>Supply</dt><dd>2.4 V</dd></div>
          <div><dt>LED forward voltage</dt><dd>2.0 V</dd></div>
          <div><dt>Equivalent resistance</dt><dd>{resistance} Ω</dd></div>
          <div><dt>Calculated current</dt><dd aria-live="polite">{current.toFixed(2)} mA</dd></div>
        </dl>
        <p className="small">I = (2.4 − 2.0) / R. This constant-forward-voltage model is not a measurement or a device rating.</p>
      </div>
      <figure>
        <svg viewBox="0 0 440 260" role="img" aria-labelledby="circuit-title circuit-desc">
          <title id="circuit-title">Series circuit with a current-limiting resistor network and LED</title>
          <desc id="circuit-desc">Positive 2.4 volt supply at left, resistor network at top, diode at right and negative return along the bottom. Anode above the cathode.</desc>
          <g stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M65 112V52H155M285 52H375V110M375 150V208H65V148"/>
            <path d="M45 112h40M54 124h22M45 136h40M54 148h22"/>
            <rect x="155" y="36" width="130" height="32" rx="3"/>
            <path d="M357 110h36l-18 35zM357 145h36M375 145v5"/>
            <path d="M393 109l20 -20m-7 1 7 -1 -1 7M400 123l20 -20m-7 1 7 -1 -1 7" stroke="var(--accent)"/>
            <path d="M96 52h35m-8 -6 8 6 -8 6" stroke="var(--accent)"/>
          </g>
          <g fontSize="15" fill="currentColor" fontFamily="system-ui,sans-serif"><text x="220" y="57" textAnchor="middle">{resistance} Ω</text><text x="25" y="102">+</text><text x="25" y="155">−</text><text x="17" y="182">2.4 V</text><text x="321" y="100">Anode</text><text x="310" y="177">Cathode</text><text x="220" y="233" textAnchor="middle">Common return</text></g>
        </svg>
        <figcaption>Intended electrical schematic. The resistor symbol represents the equivalent network.</figcaption>
      </figure>
    </section>
  );
}
