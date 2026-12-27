/* Neural connections over an original, 3D-rendered brain illustration.
 * Canvas 2D is intentionally lightweight and optional: the underlying brain
 * stays visible if scripting is blocked, on reduced-motion devices, or offline.
 */
(() => {
  'use strict';
  const canvas = document.getElementById('brainNetwork');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  const container = canvas.closest('.hero-visual');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 420px)');
  const saveData = navigator.connection?.saveData === true;
  const palette = [[104, 225, 255], [195, 154, 255], [123, 137, 255]];
  let seed = 14319;
  function rand() { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; }
  // Place nodes only on the cortex silhouette, rather than the background.
  const nodes = [];
  let attempts = 0;
  while (nodes.length < 64 && attempts++ < 600) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * 0.95;
    const x = 0.514 + 0.365 * r * Math.cos(a);
    const y = 0.486 + 0.365 * r * Math.sin(a);
    if (x > 0.85 && y > 0.76) continue;
    if (x < 0.23 && y > 0.70) continue;
    if (nodes.every(n => Math.hypot((n.x-x)*1.0, (n.y-y)*1.5) > 0.048)) {
      nodes.push({x,y,phase:rand()*6.283,color:Math.floor(rand()*palette.length)});
    }
  }
  const edges = [];
  const known = new Set();
  for (let i=0; i<nodes.length; i++) {
    const near = nodes.map((n,j)=>({j,d:Math.hypot((n.x-nodes[i].x), (n.y-nodes[i].y)*1.25)}))
      .filter(n=>n.j!==i && n.d<0.21).sort((a,b)=>a.d-b.d).slice(0,3);
    for (const nb of near) {
      const k = [i,nb.j].sort((a,b)=>a-b).join('-');
      if (known.has(k)) continue;
      known.add(k);
      edges.push({a:i,b:nb.j,seed:rand(),color:Math.floor(rand()*2),phase:rand()*5,
        bend:(rand()-.5)*0.035});
    }
  }
  let width=0,height=0,frame=0,visible=true,last=0,lastActivity=0;
  const still=() => reduced.matches || small.matches || saveData;
  function fit() {
    const rect=canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr=Math.min(devicePixelRatio || 1, 1.5);
    canvas.width=Math.max(1,Math.round(rect.width*dpr));
    canvas.height=Math.max(1,Math.round(rect.height*dpr));
    width=canvas.width;height=canvas.height;
    draw(lastActivity || 0, true);
  }
  const curve=(edge,t)=>{
    const p=nodes[edge.a],q=nodes[edge.b];
    const cx=(p.x+q.x)/2 + (q.y-p.y)*edge.bend;
    const cy=(p.y+q.y)/2 - (q.x-p.x)*edge.bend;
    const m=1-t;
    return {x:(m*m*p.x + 2*m*t*cx + t*t*q.x)*width,
      y:(m*m*p.y + 2*m*t*cy + t*t*q.y)*height,
      cx:cx*width,cy:cy*height};
  };
  function draw(time,staticOnly=false) {
    if (!width || !height) return;
    ctx.clearRect(0,0,width,height);
    ctx.save();
    // Dim paths flicker as new connections are established across the cortex.
    const timeS=time*0.001;
    const count=still()?55:edges.length;
    for (let i=0;i<count;i++) {
      const edge=edges[i%edges.length],a=nodes[edge.a],b=nodes[edge.b];
      const pulse=staticOnly?0.25:Math.max(0,Math.sin(timeS*1.13+edge.phase));
      const color=palette[edge.color];
      ctx.strokeStyle=`rgba(${color[0]},${color[1]},${color[2]},${0.11+pulse*0.13})`;
      ctx.lineWidth=Math.max(.65,width/720*.75);
      ctx.beginPath();ctx.moveTo(a.x*width,a.y*height);
      const c=curve(edge,0.5);
      ctx.quadraticCurveTo(c.cx,c.cy,b.x*width,b.y*height);ctx.stroke();
    }
    // Signals travel from neuron to neuron. The bright tips are moving, not decorative stars.
    if (!staticOnly && !still()) {
      ctx.globalCompositeOperation='lighter';
      for (let j=0; j<24; j++) {
        const edge=edges[(j*7+3)%edges.length];
        const progress=(timeS*(0.14 + j*.003)+j*.183+edge.seed)%1;
        const rgba=palette[edge.color];
        for(let k=5;k>=0;k--) {
          const t=Math.max(0,progress-k*.012);
          const pt=curve(edge,t);
          const opacity=(1-k/7)*(.32+.5*Math.sin(Math.PI*progress));
          ctx.fillStyle=`rgba(${rgba[0]},${rgba[1]},${rgba[2]},${opacity})`;
          ctx.beginPath();ctx.arc(pt.x,pt.y,Math.max(1.0,(2.25-k*.20)*width/830),0,Math.PI*2);ctx.fill();
        }
      }
      ctx.globalCompositeOperation='source-over';
    }
    for(let i=0;i<nodes.length;i++) {
      const n=nodes[i];const color=palette[n.color];
      const twinkle=staticOnly?.35:(Math.sin(timeS*2.6+n.phase)*.5+.5);
      const x=n.x*width,y=n.y*height,r=Math.max(1.2,width/780*(1.25+twinkle*1.9));
      ctx.beginPath();ctx.fillStyle=`rgba(${color[0]},${color[1]},${color[2]},${.38+twinkle*.49})`;
      ctx.shadowColor=`rgb(${color.join(',')})`;ctx.shadowBlur=8+twinkle*11;
      ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
  function tick(now) {
    frame=0;
    if (document.hidden || !visible) return;
    if (now-last>=32) {last=now;lastActivity=now;draw(now);}
    if (!still()) frame=requestAnimationFrame(tick);
  }
  function stop(){if(frame){cancelAnimationFrame(frame);frame=0}}
  function start(){stop();if(document.hidden || !visible)return;if(still())draw(0,true);else frame=requestAnimationFrame(tick)}
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting; visible?start():stop()}, {threshold:.03}).observe(container);
  }
  const update=()=>{fit();start()};
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(canvas);
  else window.addEventListener('resize',update,{passive:true});
  document.addEventListener('visibilitychange',start);
  reduced.addEventListener?.('change',start);
  small.addEventListener?.('change',start);
  window.addEventListener('pagehide',stop,{once:true});
  fit();start();
})();
