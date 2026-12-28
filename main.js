document.getElementById('y').textContent = new Date().getFullYear();
const ES = {
  nav_craft:'Nuestro oficio', nav_projects:'Proyectos', nav_lore:'Leyenda', nav_contact:'Contacto',
  motto:'Donde nace el cuento',
  sub:'Donde el código se une a los mundos de cuento', btn:'Explora nuestro oficio',
  craft_h:'Nuestro oficio', craft_sub:'Herramientas, mundos y magia forjados para creadores',
  c1_h:'Mundos de juego', c1_p:'Reinos vibrantes y vivos, llenos de asombro, aventura y historias curiosas.',
  c2_h:'Artefactos para devs', c2_p:'Sistemas robustos, plugins y herramientas pensados para dar vida a tu visión.',
  c3_h:'Arquitectura viva', c3_p:'Construcción dinámica de mundos, ecosistemas procedurales y diseño rústico y acogedor.',
  proj_sub:'Artefactos de nuestra forja',
  mf_tag:'Plugin de Unity · IA de enemigos · en desarrollo',
  mf_desc:'IA táctica de enemigos para Unity: enemigos que siempre tienen un plan. Flanquean, emboscan, se acercan con sigilo, te rodean en manada, piden ayuda a gritos y te buscan cuando te pierden de vista.',
  mf_li1:'El comportamiento se arma con módulos y cartas de habilidades, desde un novato torpe hasta un jefe que apunta por delante del blanco.',
  mf_li2:'Los escuadrones dan órdenes de voz y se oyen entre sí; los compañeros siguen, protegen, curan y reaniman.',
  mf_li3:'Coberturas, vista y oído, irrupción por puertas, saltos y escalada.',
  mf_li4:'Funciona con NavMesh o sin él sobre una cuadrícula, en 3D y en 2D plano.',
  mf_li5:'Escenas de demostración de mecánicas sueltas y de pequeños juegos de distintos géneros.',
  mf_note:'Próximamente: aún no está a la venta. Hecho con Unity 2022.3.',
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
  alt1:'Menú', alt2:'Partida con superposición de red', alt3:'Resumen de red', alt4:'Compensación de lag',
  lore_h:'La filosofía de JTI',
  lore_p:'Creemos que los juegos deben sentirse como una historia muy querida: llena de encanto, maravillas inesperadas y magia de relojería. Desde las raíces del código técnico hasta las ramas florecientes de la fantasía, forjamos herramientas y mundos donde cada píxel tiene alma.',
  lore_sig:'El Gremio de JTI',
  post_h:'Envía un cuervo', post_p:'¿Tienes una misión, un proyecto o quieres colaborar? Escribe al maestro del gremio.', post_btn:'Escribe al gremio',
  rights:'Todos los derechos reservados'
};
const EN = {};
const els = document.querySelectorAll('[data-i18n],[data-i18n-alt]');
els.forEach(e => {
  if (e.dataset.i18n) EN[e.dataset.i18n] = e.textContent;
  if (e.dataset.i18nAlt) EN[e.dataset.i18nAlt] = e.alt;
});
function setLang(l){
  const d = l === 'es' ? ES : EN;
  els.forEach(e => {
    if (e.dataset.i18n) e.textContent = d[e.dataset.i18n];
    if (e.dataset.i18nAlt) e.alt = d[e.dataset.i18nAlt];
  });
  document.documentElement.lang = l;
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
  try { localStorage.setItem('lang', l); } catch(_){}
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
let s = null; try { s = localStorage.getItem('lang'); } catch(_){}
if (s === 'es') setLang('es');
