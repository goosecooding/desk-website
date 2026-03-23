/* ─── PARTICLES ─── */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W,H,particles=[];
function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; }
resize(); window.addEventListener('resize',resize);
for(let i=0;i<90;i++) particles.push({
  x:Math.random()*window.innerWidth, y:Math.random()*window.innerHeight,
  r:Math.random()*1.5+.3, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
  a:Math.random()*.6+.1, hue: Math.random()<.5 ? 265 : 200
});
(function drawP(){
  ctx.clearRect(0,0,W,H);
  particles.forEach(p=>{
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=`hsla(${p.hue},80%,70%,${p.a})`;
    ctx.fill();
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0)p.x=W; if(p.x>W)p.x=0;
    if(p.y<0)p.y=H; if(p.y>H)p.y=0;
  });
  requestAnimationFrame(drawP);
})();

/* ─── SCROLL REVEAL ─── */
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      // stagger children
      e.target.querySelectorAll('.feat-card,.prod-card').forEach((c,i)=>{
        c.style.animationDelay = (i*.1)+'s';
        c.classList.add('visible');
      });
    }
  });
},{ threshold:.12 });
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
document.querySelectorAll('.feat-card,.prod-card').forEach(el=>obs.observe(el));

/* ─── BEFORE/AFTER SLIDER ─── */
const baWrap = document.getElementById('ba-wrap');
const baAfter = document.getElementById('ba-after');
const baHandle = document.getElementById('ba-handle');
let dragging = false;
function setSlider(pct){
  pct = Math.max(0, Math.min(100, pct));
  baHandle.style.left = pct+'%';
  baAfter.style.clipPath = `inset(0 ${100-pct}% 0 0)`;
}
baHandle.addEventListener('mousedown', e=>{ dragging=true; e.preventDefault(); });
window.addEventListener('mouseup', ()=>dragging=false);
window.addEventListener('mousemove', e=>{
  if(!dragging) return;
  const rect = baWrap.getBoundingClientRect();
  setSlider(((e.clientX - rect.left)/rect.width)*100);
});
baHandle.addEventListener('touchstart', e=>{ dragging=true; e.preventDefault(); });
window.addEventListener('touchend', ()=>dragging=false);
window.addEventListener('touchmove', e=>{
  if(!dragging) return;
  const rect = baWrap.getBoundingClientRect();
  setSlider(((e.touches[0].clientX - rect.left)/rect.width)*100);
});
baWrap.addEventListener('click', e=>{
  const rect = baWrap.getBoundingClientRect();
  setSlider(((e.clientX - rect.left)/rect.width)*100);
});

/* ─── GLOW PULSE on feat cards ─── */
document.querySelectorAll('.feat-card').forEach(card=>{
  card.addEventListener('mousemove', e=>{
    const r=card.getBoundingClientRect();
    const x=e.clientX-r.left, y=e.clientY-r.top;
    card.style.background=`radial-gradient(circle at ${x}px ${y}px, rgba(123,92,245,0.12), rgba(255,255,255,0.03) 60%)`;
  });
  card.addEventListener('mouseleave',()=>{ card.style.background=''; });
});