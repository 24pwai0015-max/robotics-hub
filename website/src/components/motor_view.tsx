'use client';

import { useEffect, useRef, useState } from 'react';

// Project coaxial parts onto an oblique view of a brushed DC motor.
function render(c: CanvasRenderingContext2D, gap: number) {
  c.resetTransform();
  c.clearRect(0, 0, 1040, 520);
  c.translate(520, 260);
  c.scale(2, 2);
  c.rotate(-0.29);
  c.translate(-gap * 110, 0);

  const steel = ['#677879','#f5ffff','#a6b6ba','#485759','#172b30','#778689'];
  const brass = ['#804221','#ffdc9c','#e99151','#803114','#51220e','#c17345'];
  const resin = ['#243d42','#5d7375','#273e40','#0e1a1d','#060f11','#293b40'];
  function face(x: number, r: number, color: string) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, 0, r * 0.38, r, 0, 0, Math.PI * 2);
    c.fill();
  }
  function drum(x: number, length: number, r: number, palette: string[]) {
    const gradient = c.createLinearGradient(0, -r, 0, r);
    palette.forEach((color, i) => gradient.addColorStop(i / (palette.length-1), color));
    c.fillStyle = gradient;
    c.beginPath();
    c.ellipse(x, 0, r * 0.38, r, 0, Math.PI/2, 1.5*Math.PI);
    c.lineTo(x+length, -r);
    c.ellipse(x+length, 0, r * 0.38, r, 0, -Math.PI/2, Math.PI/2);
    c.fill();
    face(x+length, r, palette[2]);
    face(x+length, r-1, palette[3]);
  }
  c.strokeStyle = '#85c8b5';
  c.setLineDash([4, 5]);
  c.beginPath();
  c.moveTo(-120,0);
  c.lineTo(140+gap*230,0);
  c.stroke();
  c.setLineDash([]);
  for (const y of [-32,32]) {
    c.fillStyle = '#e39760';
    c.fillRect(-105,y,29,6);
  }
  drum(-86,17,57,resin);
  drum(-71,140,60,steel);
  drum(-66,3,60,resin);
  drum(60,5,60,steel);
  face(69,54,'#112022');
  face(69,45,'#44595a');
  face(69,39,'#071417');
  for (let i=0; i<4; i++) {
    c.fillStyle = '#142729';
    c.beginPath();
    c.roundRect(-42+i*13,-32,7,22,3);
    c.fill();
  }

  // Clip the rotor at the opening as it slides into the housing.
  c.save();
  c.beginPath();
  c.ellipse(69,0,15,39,0,Math.PI/2,1.5*Math.PI);
  c.lineTo(450,-39);
  c.lineTo(450,39);
  c.clip();
  const rotor = gap*183;
  drum(-48+rotor,178,7,steel);
  drum(-40+rotor,24,15,brass);
  drum(-17+rotor,76,32,resin);
  for (let i=0; i<26; i++) drum(-19+rotor+i*3,2.7,35,brass);
  drum(58+rotor,5,32,steel);
  face(63+rotor,23,'#263a3f');
  drum(63+rotor,67,7,steel);
  c.restore();

  const cap = gap*240;
  drum(69+cap,13,60,resin);
  face(82+cap,51,'#697d80');
  face(82+cap,48,'#32484c');
  for (let i=0; i<6; i++) {
    const a = i*Math.PI/3;
    c.beginPath();
    c.ellipse(82+cap+14*Math.cos(a),37*Math.sin(a),2.4,6,0,0,Math.PI*2);
    c.fillStyle = '#0a191c';
    c.fill();
  }
  drum(82+cap,9,16,brass);
  if (130+rotor > 91+cap) drum(91+cap,39+rotor-cap,7,steel);
}

export default function MotorView() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [gap, setGap] = useState(100);
  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (context) render(context, gap / 100);
  }, [gap]);

  return <figure>
    <canvas ref={canvas} width="1040" height="520" role="img"
      aria-label="Simplified DC motor with a steel housing, copper-wound rotor and end cap" />
    <figcaption>DC motor · Concept model</figcaption>
    <label>Assembled
      <input type="range" aria-label="Motor separation" min="0" max="100" value={gap}
        onChange={event => setGap(Number(event.target.value))} />
      Exploded
    </label>
  </figure>;
}
