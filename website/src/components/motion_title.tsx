'use client';

import { useEffect, useRef } from 'react';

const width = 1080, height = 240;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

function createPaper() {
  const sheet = document.createElement('canvas');
  sheet.width = width;
  sheet.height = height;
  const pen = sheet.getContext('2d')!;
  pen.fillStyle = '#f3e6ca';
  pen.fillRect(0, 0, width, height);
  pen.fillStyle = '#47686325';
  for (let x = 0; x < width; x += 24) pen.fillRect(x, 0, 1, height);
  for (let y = 0; y < height; y += 24) pen.fillRect(0, y, width, 1);
  pen.fillStyle = '#583d2620';
  for (let i = 0; i < 30000; i++) pen.fillRect(Math.random()*width, Math.random()*height, 1, 1);
  pen.font = 'bold 152px Arial, sans-serif';
  pen.textAlign = 'center';
  pen.strokeStyle = '#234942';
  pen.lineWidth = 2;
  pen.strokeText('Robotics Hub', 540, 172, 970);
  return sheet;
}

function createParticles(ctx: CanvasRenderingContext2D) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 152px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Robotics Hub', 540, 172, 970);
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const dots = [];
  for (let y = 0; y < height; y += 3) {
    for (let x = 0; x < width; x += 3) {
      if (pixels[(y*width+x)*4+3] > 100) {
        dots.push({x, y, seed: Math.random(), color: x > 700 ? '#68ffd2' : '#ecfffa'});
      }
    }
  }
  return dots;
}

// A fixed, uneven edge keeps the paper texture stable while the flame moves.
const edge = Array.from({length: height}, (_, y) =>
  23*Math.sin(y/35) + 9*Math.cos(y/9) + 5*Math.sin(y/3) + 3*Math.cos(y*7));

function burn(ctx: CanvasRenderingContext2D, sheet: HTMLCanvasElement, front: number) {
  for (let y = 0; y < height; y++) {
    const x = Math.floor(front + edge[y] + 7*Math.sin(front/31 + y/13));
    const start = Math.max(0, x);
    if (start >= width) continue;
    ctx.drawImage(sheet, start, y, width-start, 1, start, y, width-start, 1);
    ctx.fillStyle = '#301c18';
    ctx.fillRect(x-1, y, 10, 1);
    ctx.fillStyle = '#a34720';
    ctx.fillRect(x+8, y, 6, 1);
    ctx.fillStyle = '#ff611e';
    ctx.fillRect(x-5, y, 7, 1);
    ctx.fillStyle = '#fff4ad';
    ctx.fillRect(x-3, y, 3, 1);
    for (let i = 1; i <= 6; i++) {
      ctx.fillStyle = 'rgba(255,85,10,' + (0.3/i) + ')';
      ctx.fillRect(x-i*7, y, 7, 1);
    }
    if (y%5 === 0) {
      const drift = (front*0.35 + y*97)%95;
      ctx.fillStyle = '#ffac4b';
      ctx.fillRect(x-drift, y-drift/2, 2, 2);
    }
  }
}

export default function MotionTitle() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const replay = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const node = canvas.current!;
    const button = replay.current!;
    const ctx = node.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = matchMedia("(max-width: 700px)");
    const dots = createParticles(ctx);
    const sheet = createPaper();
    let frame = 0, start = 0, touch = -Infinity, px = 0, py = 0;
    function draw(time: number) {
      frame = 0;
      const elapsed = time-start;
      const front = -80 + elapsed*0.69;
      const force = clamp(1-(time-touch)/700);
      const size = narrow.matches ? 3.15 : 2.3;
      ctx!.fillStyle = '#09221f';
      ctx!.fillRect(0, 0, width, height);
      for (const {x,y,seed,color} of dots) {
        const scatter = clamp(1-(front-x)/270)**2;
        const dx = x-px, dy = y-py;
        const push = force*clamp(1-(dx*dx+dy*dy)/8500)**2*2;
        ctx!.fillStyle = color;
        ctx!.fillRect(x + dx*push - scatter*seed*140, y + dy*push + scatter*Math.sin(seed*90)*115, size, size);
      }
      if (front < width+60) burn(ctx!, sheet, front);
      if (front < width+270 || force > 0) frame = requestAnimationFrame(draw);
    }
    function play() {
      cancelAnimationFrame(frame);
      button.hidden = reduced.matches;
      touch = -Infinity;
      start = reduced.matches ? -Infinity : performance.now();
      draw(performance.now());
    }
    function disturb(event: PointerEvent) {
      if (reduced.matches) return;
      const box = node.getBoundingClientRect();
      px = (event.clientX-box.left)*width/box.width;
      py = (event.clientY-box.top)*height/box.height;
      touch = performance.now();
      if (!frame) frame = requestAnimationFrame(draw);
    }
    play();
    node.addEventListener('pointermove', disturb);
    node.addEventListener('pointerdown', disturb);
    button.addEventListener('click', play);
    narrow.addEventListener("change", play);
    reduced.addEventListener('change', play);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', disturb);
      node.removeEventListener('pointerdown', disturb);
      button.removeEventListener('click', play);
      narrow.removeEventListener("change", play);
      reduced.removeEventListener('change', play);
    };
  }, []);

  return (
    <div>
      <canvas aria-hidden="true" width={width} height={height} ref={canvas}
        style={{display: 'block', width: '100%', height: 'auto', borderRadius: 6}} />
      <button type="button" hidden ref={replay}
        style={{marginTop: 8, cursor: 'pointer', background: 'transparent', border: 0, color: 'var(--accent)', padding: '8px 0'}}>
        ↻ Replay paper burn
      </button>
    </div>
  );
}
