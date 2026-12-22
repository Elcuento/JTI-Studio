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

// Language switcher (EN default, ES)
const I18N = {
  en: {}, // English text lives in the HTML
  es: {
    nav_about:'Acerca de', nav_projects:'Proyectos', nav_contact:'Contacto',
    contact_text:'¿Quieres trabajar con nosotros o simplemente saludar? Escríbenos:',
    tag:'La singularidad está cerca', btn:'Ver proyectos',
    about1:'Somos JTI, un pequeño estudio que hace software, juegos y otras cosas útiles. Nos gusta la tecnología que simplemente funciona, sin diez ajustes que descifrar primero.',
    about2:'Hacemos juegos y también herramientas para desarrolladores como nosotros. Lo que creamos para nuestros propios proyectos suele resultar útil para otros, así que lo compartimos.',
    about3:'El árbol de circuitos de nuestro logo no es casualidad: el buen código crece como algo vivo, con raíces y ramas, y con el tiempo solo se fortalece. Y la singularidad, como dicen, está cerca. Mejor recibirla con buenas herramientas.',
    ptag:'Plugin de Unity · multijugador',
    pdesc:'Multijugador multiplataforma para Mirror: jugadores en PC, móvil, navegador (WebGL) y consolas entran a la misma sala de Unity Relay con un código corto. Sin abrir puertos, sin VPN y sin servidor propio.',
    li1:'Crear y unirse por código, lista de salas públicas, partida rápida y contraseña opcional.',
    li2:'Sala de espera con indicadores de listo, inicio del anfitrión, expulsar, chat y enlaces de invitación.',
    li3:'Reconexión automática y verificación de versión de la compilación.',
    li4:'Transporte híbrido: LAN (KCP), Relay y Steam (experimental) en un solo NetworkManager.',
    li5:'HUD de red: ping, jitter, pérdida de paquetes, tráfico, FPS y gráfico de ping.',
    li6:'Compensación de lag: el servidor rebobina a los jugadores a lo que vio el tirador.',
    li7:'Una ventana de configuración instala Mirror y los paquetes de Unity necesarios. Incluye una demo de arena de tanques.',
    note:'Unity 2022.3 LTS o superior. Mirror no está incluido.',
    alt1:'Menú', alt2:'Partida con superposición de red', alt3:'Resumen de red', alt4:'Compensación de lag'
  }
};
const els = document.querySelectorAll('[data-i18n],[data-i18n-alt]');
els.forEach(e => {
  if (e.dataset.i18n) I18N.en[e.dataset.i18n] = e.textContent;
  if (e.dataset.i18nAlt) I18N.en[e.dataset.i18nAlt] = e.alt;
});
function setLang(l){
  const d = I18N[l];
  els.forEach(e => {
    if (e.dataset.i18n) e.textContent = d[e.dataset.i18n];
    if (e.dataset.i18nAlt) e.alt = d[e.dataset.i18nAlt];
  });
  document.documentElement.lang = l;
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
  try { localStorage.setItem('lang', l); } catch(_){}
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
let saved = null; try { saved = localStorage.getItem('lang'); } catch(_){}
if (saved === 'es') setLang('es');
