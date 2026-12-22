document.getElementById('y').textContent = new Date().getFullYear();

// Фон: растущие дорожки платы, как ветви
const c = document.getElementById('bg'), ctx = c.getContext('2d');
let W, H, paths = [];
function resize(){ W = c.width = innerWidth; H = c.height = innerHeight; paths = []; ctx.clearRect(0,0,W,H); }
addEventListener('resize', resize); resize();

function spawn(){
  paths.push({x: Math.random()*W, y: H+5, dir: -Math.PI/2, life: 120+Math.random()*200});
}
function step(){
  ctx.fillStyle = 'rgba(7,17,12,0.04)';
  ctx.fillRect(0,0,W,H);
  if (paths.length < 25 && Math.random() < 0.15) spawn();
  for (const p of paths){
    const ox = p.x, oy = p.y;
    if (Math.random() < 0.08) p.dir += (Math.random() < .5 ? -1 : 1) * Math.PI/4; // изгиб под 45°
    p.dir = Math.max(-Math.PI*0.9, Math.min(-Math.PI*0.1, p.dir));
    p.x += Math.cos(p.dir)*3; p.y += Math.sin(p.dir)*3; p.life--;
    ctx.strokeStyle = 'rgba(77,255,154,0.35)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ox,oy); ctx.lineTo(p.x,p.y); ctx.stroke();
    if (p.life <= 0){
      ctx.fillStyle = 'rgba(182,255,92,0.7)';
      ctx.beginPath(); ctx.arc(p.x,p.y,2.5,0,7); ctx.fill();
    }
  }
  paths = paths.filter(p => p.life > 0);
  requestAnimationFrame(step);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) step();
