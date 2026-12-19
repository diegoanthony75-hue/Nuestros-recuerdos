
"use strict";

// GALAXIA DE RECUERDOS
// 105 notas, visor animado y controles móviles.

const ULTIMA_FOTO = 105;
const OMITIR = new Set([14]);

const rutas = Array.from(
  { length: ULTIMA_FOTO },
  (_, i) => i + 1
).filter(n => !OMITIR.has(n));

// Una nota para cada número de fotografía.
const notas = {
  1: "Hay momentos que pasan rápido, pero se quedan para siempre. 💜",
  2: "Esta foto guarda una historia que nunca quisiera olvidar.",
  3: "Ojalá pudiera regresar a este instante una vez más. ✨",
  4: "Los recuerdos más bonitos llegan sin avisar.",
  5: "Una fotografía, mil emociones y una sonrisa sincera.",
  6: "Qué bonito fue vivir algo que hoy recuerdo con tanto cariño.",
  7: "Hay días que merecen quedarse guardados para siempre.",
  8: "No sabía que este momento sería tan especial para mí.",
  9: "A veces una imagen dice todo lo que el corazón siente.",
  10: "Si pudiera repetir un instante, este estaría entre mis favoritos. ❤️",
  11: "Las cosas más sencillas suelen convertirse en grandes recuerdos.",
  12: "El tiempo pasa, pero lo bonito que vivimos permanece.",
  13: "Esta foto me recuerda lo feliz que fui en aquel momento.",
  14: "Un pequeño recuerdo que ocupa un lugar enorme en mi corazón.",
  15: "Hay sonrisas que nunca pierden su significado.",
  16: "Me gustaría volver a ese día, aunque fuera por unos segundos.",
  17: "Cada fotografía es una parte de mi historia.",
  18: "Algunos momentos no necesitan ser perfectos para ser inolvidables.",
  19: "Qué bonito es mirar atrás y encontrar razones para sonreír.",
  20: "Un instante que el tiempo no podrá borrar. 💫",
  21: "Esta imagen tiene un pedacito de mi felicidad.",
  22: "Hay recuerdos que abrazan el corazón sin decir una palabra.",
  23: "Nunca imaginé que algo tan sencillo significaría tanto.",
  24: "Los mejores momentos son aquellos que vivimos de verdad.",
  25: "Una historia bonita que siempre llevaré conmigo.",
  26: "Me quedo con las risas, las aventuras y todo lo vivido.",
  27: "Hay días que terminan, pero nunca se olvidan.",
  28: "Esta foto es una pequeña ventana hacia un momento feliz.",
  29: "El verdadero valor de un recuerdo está en lo que nos hizo sentir.",
  30: "Aunque pasen los años, este momento seguirá siendo especial. 💜",
  31: "A veces quisiera detener el tiempo justo aquí.",
  32: "Qué suerte haber vivido momentos que hoy puedo recordar.",
  33: "Esta imagen guarda emociones que no caben en palabras.",
  34: "Las mejores historias comienzan con momentos inesperados.",
  35: "Un recuerdo sencillo, pero lleno de significado.",
  36: "Hay instantes que se convierten en nuestros pequeños tesoros.",
  37: "Si esta foto pudiera hablar, contaría una historia hermosa.",
  38: "Nunca olvidaré lo especial que fue vivir este momento.",
  39: "Cada sonrisa tiene una historia detrás.",
  40: "Algunas cosas cambian, pero los buenos recuerdos permanecen. ✨",
  41: "Me gusta pensar que una parte de mí sigue viviendo este instante.",
  42: "La felicidad también se encuentra en los pequeños detalles.",
  43: "Un día cualquiera que terminó convirtiéndose en algo inolvidable.",
  44: "Esta fotografía tiene más sentimientos de los que parece.",
  45: "Hay momentos que siempre merecerán una segunda mirada.",
  46: "Me llevo lo bonito de aquel día y lo guardo con cariño.",
  47: "No todas las estrellas están en el cielo; algunas viven en nuestros recuerdos.",
  48: "Qué bonito es tener historias que valga la pena recordar.",
  49: "Esta foto representa un momento que siempre tendrá su lugar.",
  50: "La vida está hecha de instantes como este. ❤️",
  51: "Hay recuerdos que llegan acompañados de una sonrisa.",
  52: "Tal vez fue un momento pequeño, pero para mí significó mucho.",
  53: "Me gustaría guardar para siempre la emoción de aquel día.",
  54: "Cada vez que veo esta foto, recuerdo algo bonito.",
  55: "Los momentos felices nunca desaparecen del todo.",
  56: "Esta imagen me recuerda que la vida también está llena de magia.",
  57: "Hay personas, lugares e instantes que dejan huellas especiales.",
  58: "Lo mejor de este recuerdo fue haberlo vivido.",
  59: "A veces el corazón recuerda cosas que la memoria casi olvida.",
  60: "Un pedacito de pasado que todavía me hace feliz. 💜",
  61: "Qué bonito fue coincidir con este momento de la vida.",
  62: "No necesito regresar al pasado para agradecer lo que viví.",
  63: "Esta fotografía es una razón más para valorar cada instante.",
  64: "Hay recuerdos que brillan incluso en los días difíciles.",
  65: "Un momento especial que siempre recordaré con una sonrisa.",
  66: "Si pudiera guardar una emoción en una botella, sería esta.",
  67: "A veces las mejores aventuras comienzan sin ningún plan.",
  68: "Esta foto me recuerda una versión de mí que también fue feliz.",
  69: "Lo vivido se convierte en recuerdo, pero nunca pierde su valor.",
  70: "Un instante lleno de cosas que no quisiera olvidar. ✨",
  71: "Hay fotografías que parecen pequeños abrazos del pasado.",
  72: "Qué hermoso es encontrar felicidad en lo que ya vivimos.",
  73: "Esta imagen guarda algo que siempre será importante para mí.",
  74: "No fue un día perfecto, pero tuvo momentos maravillosos.",
  75: "Hay recuerdos que hacen que el corazón sonría en silencio.",
  76: "Me quedo con lo bueno, con las risas y con lo aprendido.",
  77: "Un recuerdo que demuestra que los pequeños momentos importan.",
  78: "Ojalá todos los días dejaran recuerdos tan bonitos como este.",
  79: "El tiempo sigue avanzando, pero esta historia siempre será parte de mí.",
  80: "Hay momentos que merecen vivir eternamente en nuestra memoria. 💫",
  81: "Esta foto me recuerda que fui feliz sin darme cuenta.",
  82: "A veces extraño el momento, pero agradezco haberlo vivido.",
  83: "Las mejores fotografías son las que nos hacen sentir algo.",
  84: "Un recuerdo que vale mucho más de lo que una imagen puede mostrar.",
  85: "Hay días que quisiera volver a vivir exactamente igual.",
  86: "Esta pequeña imagen guarda una gran parte de mi historia.",
  87: "Qué bonito es tener recuerdos que nunca pierden su magia.",
  88: "La vida pasa rápido; por eso vale la pena guardar estos instantes.",
  89: "Hay emociones que vuelven cada vez que miramos una fotografía.",
  90: "Un momento que siempre tendrá un espacio en mi corazón. ❤️",
  91: "Quizás algún día mire esta foto y sonría todavía más.",
  92: "Esta imagen me recuerda que cada etapa tiene algo especial.",
  93: "Hay recuerdos que son imposibles de reemplazar.",
  94: "No importa cuánto tiempo pase, siempre recordaré este instante.",
  95: "Un pedacito de felicidad que se quedó conmigo.",
  96: "Las historias más bonitas no siempre necesitan palabras.",
  97: "Qué bonito fue vivir algo que hoy puedo guardar como un tesoro.",
  98: "Esta fotografía conserva una emoción que nunca quisiera perder.",
  99: "Hay momentos que merecen convertirse en eternidad.",
  100: "Cien recuerdos podrían pasar, pero cada uno tendría su propia magia. 💜",
  101: "Todavía quedan muchas historias bonitas por vivir y recordar.",
  102: "Esta foto es una prueba de que los buenos momentos existen.",
  103: "La nostalgia también puede ser una forma bonita de agradecer.",
  104: "Un instante que seguirá brillando en mi pequeña galaxia.",
  105: "Y si algún día todo cambia, estos recuerdos seguirán siendo parte de mi universo. 🌌❤️"
};

// GALAXIA 2.0 — sin dependencias externas.
const $ = id => document.getElementById(id);
const reproductor = $("reproductor");
const universo = $("universo"), galaxia = $("galaxia"), visor = $("visor");
const canvas = $("espacio"), ctx = canvas.getContext("2d");
const fotoGrande = $("fotoGrande"), sinFoto = $("sinFoto");
const movimiento = matchMedia("(prefers-reduced-motion: reduce)");
const movil = matchMedia("(max-width: 760px)");
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const locales = new Map();
$("importar").addEventListener("click", () => $("fotosLocales").click());
let avisoFotos;
$("fotosLocales").addEventListener("change", ev => {
  const archivos = Array.from(ev.target.files || []);
  if (!archivos.length) return;
  const asignadas = new Map();
  const libres = [];
  for (const archivo of archivos) {
    const id = archivo.name.match(/^foto(\d+)\.[^.]+$/i);
    if (!id) libres.push(archivo);
    else if (rutas.includes(Number(id[1]))) asignadas.set(Number(id[1]), archivo);
  }
  for (const n of rutas) {
    if (!libres.length) break;
    if (!asignadas.has(n)) asignadas.set(n, libres.shift());
  }
  if (asignadas.size) {
    for (const url of locales.values()) URL.revokeObjectURL(url);
    locales.clear();
    for (const [n,archivo] of asignadas) locales.set(n, URL.createObjectURL(archivo));
    grupo = Math.floor(rutas.findIndex(n => locales.has(n))/cantidad);
    restablecer();
    asignarFotos();
  }
  const resultado=$("resultado");
  resultado.textContent=asignadas.size ? "Fotos seleccionadas para esta sesión: "+asignadas.size : "No hay fotos compatibles. Se omite la número 14.";
  resultado.hidden=false;
  clearTimeout(avisoFotos);
  avisoFotos=setTimeout(()=>{resultado.hidden=true;},3500);
  ev.target.value="";
});
const original = n => locales.get(n) || `fotos/foto${n}.jpg`;
const miniatura = n => locales.get(n) || `miniaturas/foto${n}.webp`;
let grupo = 0, cantidad = movil.matches ? 8 : 16;
let elementos = [], generacion = 0, pendientes = [], cargas = 0;
let rx = -39, ry = 0, zoom = 1, radio = 250;
let detenido = movimiento.matches, raf = 0, ultimo = 0;
let numeroAbierto = null, focoAnterior = null, versionVisor = 0;
let presentando = false, temporizador = 0, animacionNota = 0;
let urlAudio = null, avisoTimer = 0;
const audio = $("audio"), gestos = new Map(), visitados = new Set();
let arrastre = false, bloquearHasta = 0, distanciaPrevia = 0;

$("totalFotos").textContent = rutas.length;

function aviso(mensaje) {
  clearTimeout(avisoTimer);
  $("aviso").textContent = mensaje;
  $("aviso").hidden = false;
  avisoTimer = setTimeout(() => { $("aviso").hidden = true; }, 5500);
}

// Preload limitado a cuatro imágenes; si faltan ambos archivos, la nota sigue accesible.
function probarImagen(ruta) {
  return new Promise(resolve => {
    const img = new Image();
    let listo = false;
    const timeout = setTimeout(() => terminar(null), 10000);
    function terminar(resultado) {
      if (listo) return;
      listo = true;
      clearTimeout(timeout);
      img.onload = img.onerror = null;
      resolve(resultado);
    }
    img.decoding = "async";
    img.onload = () => terminar(ruta);
    img.onerror = () => terminar(null);
    img.src = ruta;
  });
}
async function cargar(e, numero, version) {
  let ruta = await probarImagen(miniatura(numero));
  if (!ruta && version === generacion) ruta = await probarImagen(original(numero));
  if (version !== generacion || e.n !== numero) return;
  if (ruta) {
    e.img.src = ruta;
    e.img.hidden = false;
    e.placeholder.hidden = true;
  } else {
    e.leyenda.textContent = String(numero).padStart(2,"0");
  }
}
function procesarCola() {
  while (cargas < 4 && pendientes.length) {
    const { e, numero, version } = pendientes.shift();
    if (version !== generacion) continue;
    cargas++;
    cargar(e, numero, version).finally(() => { cargas--; procesarCola(); });
  }
}
function crearFotos() {
  elementos.forEach(e => e.boton.remove());
  elementos = [];
  for (let i = 0; i < cantidad; i++) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "foto";
    const img = document.createElement("img");
    img.alt = "";
    img.draggable = false;
    img.decoding = "async";
    img.hidden = true;
    const placeholder = document.createElement("div");
    placeholder.className = "placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    const numeroPlaceholder = document.createTextNode("✦");
    const leyenda = document.createElement("span");
    placeholder.append(numeroPlaceholder, leyenda);
    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.setAttribute("aria-hidden", "true");
    boton.append(img, placeholder, etiqueta);
    const e = { boton, img, placeholder, leyenda, numeroPlaceholder, etiqueta, n: 0, x: 0, y: 0, z: 0 };
    boton.addEventListener("click", ev => {
      if (ev.detail === 0 || performance.now() >= bloquearHasta) abrirFoto(e.n);
    });
    img.addEventListener("error", () => {
      img.hidden = true;
      placeholder.hidden = false;
      leyenda.textContent = String(e.n);
    });
    galaxia.append(boton);
    elementos.push(e);
  }
  asignarFotos();
}
function asignarFotos() {
  const version = ++generacion;
  pendientes = [];
  const inicio = grupo * cantidad;
  const lista = rutas.slice(inicio, inicio + cantidad);
  elementos.forEach((e, i) => {
    e.n = lista[i] ?? 0;
    e.boton.hidden = !e.n;
    e.img.hidden = true;
    e.img.removeAttribute("src");
    e.placeholder.hidden = false;
    if (!e.n) return;
    e.boton.setAttribute("aria-label", `Abrir recuerdo ${e.n}`);
    e.numeroPlaceholder.nodeValue = "";
    e.boton.style.backgroundImage = paisaje(e.n);
    e.leyenda.textContent = String(e.n);
    e.etiqueta.textContent = String(e.n);
    pendientes.push({ e, numero: e.n, version });
  });
  distribuir();
  const fin = inicio + lista.length;
  $("contador").textContent = `${inicio + 1}–${fin} de ${rutas.length}`;
  $("pagina").textContent = `Grupo ${grupo + 1}/${Math.ceil(rutas.length / cantidad)}`;
  $("avance").style.width = `${fin / rutas.length * 100}%`;
  document.querySelector(".progreso").setAttribute("aria-valuenow", String(fin));
  procesarCola();
  actualizarFotos();
}
// Dos órbitas separadas. Los paisajes solo aparecen cuando falta la foto.
const fondos = new Map();
function paisaje(n) {
  const clave = rutas.indexOf(n) % 16;
  if (fondos.has(clave)) return fondos.get(clave);
  const lienzo = document.createElement("canvas");
  lienzo.width = 360; lienzo.height = 440;
  const c = lienzo.getContext("2d");
  if (!c) return "none";
  let semilla = clave + 71;
  const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647;
  const matiz = [228,260,192,312,212,242,200,280][clave % 8];
  const cielo = c.createLinearGradient(0,0,0,440);
  cielo.addColorStop(0, 'hsl('+matiz+' 54% 17%)');
  cielo.addColorStop(.43, 'hsl('+matiz+' 48% 56%)');
  cielo.addColorStop(.7, ['#ffc7a3','#fac3de','#a5ece2','#ffe0ad'][clave%4]);
  cielo.addColorStop(1,'#24203d');
  c.fillStyle=cielo;c.fillRect(0,0,360,440);
  for(let i=0;i<110;i++){
    c.fillStyle='rgba(255,249,231,'+azar()+')';
    c.fillRect(azar()*360,azar()*212,2,2);
  }
  const x=75+azar()*210, y=86+azar()*80;
  c.fillStyle='#fff1cf'; c.shadowBlur=36; c.shadowColor='#ffe2aa';
  c.beginPath(); c.arc(x,y,20+azar()*26,0,Math.PI*2); c.fill(); c.shadowBlur=0;
  for(let j=0;j<4;j++){
    c.beginPath(); c.moveTo(0,440);
    const fase=azar()*6;
    for(let i=0;i<=360;i+=2){
      c.lineTo(i,245+j*43+40*Math.sin(i*.014+fase)+16*Math.sin(i*.038+fase)+azar()*8);
    }
    c.lineTo(360,440); c.fillStyle='hsl('+matiz+' 39% '+(35-j*9)+'%)'; c.fill();
  }
  const fondo='url("'+lienzo.toDataURL("image/jpeg",.86)+'")';
  fondos.set(clave,fondo);
  return fondo;
}
function distribuir() {
  const activos=elementos.filter(e=>e.n);
  const interior=activos.length===16?6:3;
  activos.forEach((e,i)=>{
    const dentro=i<interior;
    e.radio=dentro?.51:1;
    e.fase=dentro?i*2*Math.PI/interior+.28:(i-interior)*2*Math.PI/(activos.length-interior)-Math.PI/2;
  });
}
function actualizarFotos() {
  const w=universo.clientWidth,h=universo.clientHeight;
  const ancho=Math.max(34,Math.min(112,w*(movil.matches?.166:.092),h*(movil.matches?.183:.164)));
  const horizontal=Math.min(w*.5-ancho*.69-(w>760||w>h*1.7?45:0),590);
  const vertical=(h*.5-ancho*.78)*clamp(1+(rx+39)*.006,.63,1);
  const giro=ry*Math.PI/180;
  for(const e of elementos){
    if(!e.n)continue;
    const ang=e.fase+giro;
    const pulso=1+.045*Math.sin(giro*5+e.fase); const px=Math.cos(ang)*horizontal*e.radio*zoom*pulso;
    const py=Math.sin(ang)*vertical*e.radio*zoom*pulso;
    const escala=(.86+.1*Math.sin(ang))*zoom;
    e.boton.style.width=ancho+'px';
    e.boton.style.transform='translate3d('+px.toFixed(1)+'px,'+py.toFixed(1)+'px,0) translate(-50%,-50%) rotate('+(4*Math.cos(ang)).toFixed(2)+'deg) scale('+escala.toFixed(3)+')';
    e.boton.style.zIndex=String(Math.round(500+py));
    e.boton.style.visibility=Math.abs(px)<w/2+ancho && Math.abs(py)<h/2+ancho?'visible':'hidden';
  }
}

// Nebulosa y estrellas procedurales: se dibuja solo al iniciar o redimensionar.
function fondo() {
  if (!ctx) return;
  const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#080818"; ctx.fillRect(0, 0, w, h);
  let seed = 2137;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const cx = w * .5, cy = universo.offsetTop + universo.clientHeight * .5;
  const R = Math.min(w * .72, h * .85);
  const glow = (x,y,r,c) => {
    const g = ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c); g.addColorStop(1,"transparent");
    ctx.fillStyle = g; ctx.fillRect(x-r,y-r,2*r,2*r);
  };
  glow(cx,cy,R,"rgba(71,48,148,.32)");
  glow(w*.23,h*.32,R*.63,"rgba(107,43,125,.13)");
  glow(w*.77,h*.63,R*.53,"rgba(39,71,147,.18)");
  ctx.save();
  ctx.translate(cx,cy);
  ctx.rotate(-.23);
  ctx.scale(1,.48);
  for (let i=0;i<260;i++) {
    const f = rand(), r = R*f, a = f*6.7 + (i%3)*Math.PI*2/3 + (rand()-.5)*.75;
    const x = Math.cos(a)*r, y = Math.sin(a)*r;
    const rr = 11+rand()*R*.095;
    glow(x,y,rr,i%3===0?"rgba(193,121,231,.045)":"rgba(110,103,238,.045)");
  }
  for(let i=0;i<5800;i++) {
    const f=Math.sqrt(rand()), a=f*6.7+(i%3)*Math.PI*2/3+(rand()-.5)*1.3;
    const r=R*f, x=Math.cos(a)*r, y=Math.sin(a)*r;
    ctx.fillStyle = `rgba(${i%3===0?"245,188,247":"180,176,255"},${.035+rand()*.53})`;
    ctx.beginPath(); ctx.arc(x,y,.3+rand()*1.2,0,Math.PI*2); ctx.fill();
  }
  ctx.restore();
  for(let i=0;i<(movil.matches?310:800);i++) {
    const x=rand()*w,y=rand()*h,r=.3+rand()*1.15;
    ctx.fillStyle=`rgba(222,213,255,${.12+rand()*.65})`;
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    if(i%29===0) glow(x,y,6,"rgba(194,167,255,.36)");
  }
  glow(cx,cy,Math.min(120,R*.23),"rgba(187,138,255,.23)");
}
function ajustar() {
  const nuevaCantidad = movil.matches ? 8 : 16;
  if (nuevaCantidad !== cantidad) {
    grupo = Math.floor(grupo * cantidad / nuevaCantidad);
    cantidad = nuevaCantidad;
    crearFotos();
  } else {
    distribuir();
    actualizarFotos();
  }
  fondo();
}
function animar(t) {
  raf = 0;
  if (detenido || document.hidden || numeroAbierto !== null) { ultimo = 0; return; }
  if (!ultimo) ultimo = t;
  const intervalo = movil.matches ? 1000/24 : 1000/30;
  if (t - ultimo >= intervalo) {
    const dt = Math.min((t-ultimo)/1000,.1);
    ultimo = t;
    if (!gestos.size) { ry = (ry + dt*2.7) % 360; actualizarFotos(); }
  }
  raf = requestAnimationFrame(animar);
}
function sincronizarAnimacion() {
  if (raf) cancelAnimationFrame(raf);
  raf = 0; ultimo = 0;
  if ($("intro").hidden && !$("atlas").open && !detenido && !document.hidden && !carta.open && !reproductor.open && numeroAbierto === null) raf = requestAnimationFrame(animar);
}
function estadoPausa() {
  $("pausa").textContent = detenido ? "Girar" : "Pausar";
  $("pausa").setAttribute("aria-pressed", String(detenido));
  sincronizarAnimacion();
}
function restablecer() { rx = -39; ry = 0; zoom = 1; actualizarFotos(); }
function cambiarGrupo(dir) {
  const total = Math.ceil(rutas.length/cantidad);
  grupo = (grupo + dir + total) % total;
  restablecer(); asignarFotos();
}
function ajustarZoom(factor) { zoom = clamp(zoom*factor,.55,2); actualizarFotos(); }
function distancia() {
  const p = [...gestos.values()];
  return p.length < 2 ? 0 : Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
}
universo.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  if (!gestos.size) { arrastre = false; bloquearHasta = 0; }
  gestos.set(e.pointerId,{ x:e.clientX,y:e.clientY,ix:e.clientX,iy:e.clientY });
  if (gestos.size === 2) { arrastre = true; distanciaPrevia = distancia(); }
});
window.addEventListener("pointermove", e => {
  const p=gestos.get(e.pointerId); if(!p) return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y;
  p.x=e.clientX;p.y=e.clientY;
  if (gestos.size>=2) {
    const d=distancia();
    if(distanciaPrevia && d) ajustarZoom(d/distanciaPrevia);
    distanciaPrevia=d;arrastre=true;
  } else {
    if(Math.hypot(p.x-p.ix,p.y-p.iy)>7) arrastre=true;
    if(arrastre) {
      ry=(ry+dx*.35)%360;
      rx=clamp(rx-dy*.22,-75,75);
      actualizarFotos();
    }
  }
}, {passive:true});
function terminar(e) {
  if (!gestos.has(e.pointerId)) return;
  gestos.delete(e.pointerId);
  distanciaPrevia=distancia();
  if(arrastre) bloquearHasta=performance.now()+250;
  if(!gestos.size) arrastre=false;
}
window.addEventListener("pointerup",terminar);
window.addEventListener("pointercancel",terminar);
window.addEventListener("blur",()=>{gestos.clear();distanciaPrevia=0;arrastre=false;bloquearHasta=performance.now()+250;});
universo.addEventListener("wheel",e=>{e.preventDefault();ajustarZoom(e.deltaY>0?.9:1.1);},{passive:false});

// Visor accesible: ampliación con respaldo de miniatura, foco y navegación.
async function cargarGrande(n, version) {
  let ruta = await probarImagen(original(n));
  if (!ruta && version === versionVisor) ruta = await probarImagen(miniatura(n));
  if (version !== versionVisor || numeroAbierto !== n) return;
  if (ruta) { fotoGrande.src=ruta;fotoGrande.hidden=false;sinFoto.hidden=true; }
  else { fotoGrande.hidden=true;sinFoto.hidden=false;sinFoto.querySelector("p").textContent="Ilustración · Foto pendiente"; }
}
function escribirNota(mensaje) {
  clearInterval(animacionNota);
  const texto = $("textoNota");
  if (movimiento.matches) { texto.textContent = mensaje; return; }
  const letras = Array.from(mensaje);
  let i = 0;
  texto.textContent = "";
  animacionNota = setInterval(() => {
    i = Math.min(i + 3, letras.length);
    texto.textContent = letras.slice(0, i).join("");
    if (i >= letras.length) clearInterval(animacionNota);
  }, 28);
}
function abrirFoto(n) {
  if(!rutas.includes(n)) return;
  const nuevo = numeroAbierto === null;
  if(nuevo) focoAnterior=document.activeElement;
  numeroAbierto=n;visitados.add(n); nuevaVisita(n);
  const version=++versionVisor;
  fotoGrande.hidden=true;fotoGrande.removeAttribute("src");
  sinFoto.hidden=false;sinFoto.querySelector("p").textContent="Cargando fotografía…";
  sinFoto.style.backgroundImage= paisaje(n);
  fotoGrande.alt=`Recuerdo ${n}`;
  $("tituloNota").textContent=`Recuerdo ${n}`;
  escribirNota(notas[n]);
  $("numeroFoto").textContent=`${rutas.indexOf(n)+1} de ${rutas.length}`;
  visor.hidden=false;visor.classList.add("activo");visor.setAttribute("aria-hidden","false");
  if(nuevo) {
    for(const el of document.querySelectorAll(".titulo,#universo,.zoom,.panel")) el.inert=true;
    $("cerrar").focus();
  }
  sincronizarAnimacion();cargarGrande(n,version);
  programarPresentacion();
}
fotoGrande.addEventListener("error",()=>{fotoGrande.hidden=true;sinFoto.hidden=false;sinFoto.querySelector("p").textContent="Ilustración · Foto pendiente";});
function cerrarVisor() {
  if(numeroAbierto===null) return;
   activarPresentacion(false);
  versionVisor++;numeroAbierto=null;clearInterval(animacionNota);
  visor.classList.remove("activo");visor.hidden=true;visor.setAttribute("aria-hidden","true");
  fotoGrande.hidden=true;fotoGrande.removeAttribute("src");
  for(const el of document.querySelectorAll(".titulo,#universo,.zoom,.panel")) el.inert=false;
  if(focoAnterior?.isConnected && !focoAnterior.hidden) focoAnterior.focus();
  else $("siguienteGrupo").focus();
  sincronizarAnimacion();
}
function cambiarFoto(dir) {
  if(numeroAbierto===null) return;
  abrirFoto(rutas[(rutas.indexOf(numeroAbierto)+dir+rutas.length)%rutas.length]);
}
function recuerdoAleatorio() {
  let candidatas=rutas.filter(n=>!visitados.has(n));
  if(!candidatas.length)candidatas=rutas;
  abrirFoto(candidatas[Math.floor(Math.random()*candidatas.length)]);
}
function programarPresentacion() {
  clearTimeout(temporizador);
  if(presentando && numeroAbierto!==null && !document.hidden)
    temporizador=setTimeout(()=>cambiarFoto(1),7000);
}
function activarPresentacion(activa) {
  presentando=activa;
  $("togglePresentacion").textContent=activa?"Pausar":"Reproducir";
  $("togglePresentacion").setAttribute("aria-pressed",String(activa));
  $("estadoPresentacion").hidden=!activa;
  $("estadoPresentacion").textContent=activa?"Presentación automática · 7 segundos por recuerdo":"";
  programarPresentacion();
}
$("cerrar").addEventListener("click",cerrarVisor);
visor.addEventListener("click",e=>{if(e.target===visor)cerrarVisor();});
$("anteriorFoto").addEventListener("click",()=>cambiarFoto(-1));
$("siguienteFoto").addEventListener("click",()=>cambiarFoto(1));
$("aleatorio").addEventListener("click",recuerdoAleatorio);
$("presentacion").addEventListener("click",()=>{
  abrirFoto(rutas[grupo*cantidad]);activarPresentacion(true);
});
$("togglePresentacion").addEventListener("click",()=>activarPresentacion(!presentando));
$("siguienteGrupo").addEventListener("click",()=>cambiarGrupo(1));
$("anteriorGrupo").addEventListener("click",()=>cambiarGrupo(-1));
$("pausa").addEventListener("click",()=>{detenido=!detenido;estadoPausa();});
$("reiniciar").addEventListener("click",restablecer);
$("acercar").addEventListener("click",()=>ajustarZoom(1.15));
$("alejar").addEventListener("click",()=>ajustarZoom(1/1.15));

const carta = $("carta");
$("abrirCarta").addEventListener("click", () => {
  if (numeroAbierto !== null || carta.open) return;
  carta.showModal();
  $("papelCarta").scrollTop = 0;
  sincronizarAnimacion();
});
carta.addEventListener("click", e => {
  if (e.target === carta) carta.close();
});
carta.addEventListener("close", () => {
  $("abrirCarta").focus();
  sincronizarAnimacion();
});

document.addEventListener("keydown",e=>{
  if (document.querySelector("dialog[open]") || !$("intro").hidden) return;
  if(numeroAbierto!==null) {
    if(e.key==="Escape"){e.preventDefault();cerrarVisor();}
    if(e.key==="ArrowRight"){e.preventDefault();cambiarFoto(1);}
    if(e.key==="ArrowLeft"){e.preventDefault();cambiarFoto(-1);}
    if(e.key==="Tab"){
      const botones=[...visor.querySelectorAll("button:not([disabled])")];
      const primero=botones[0],ultimo=botones[botones.length-1];
      if(e.shiftKey&&document.activeElement===primero){e.preventDefault();ultimo.focus();}
      else if(!e.shiftKey&&document.activeElement===ultimo){e.preventDefault();primero.focus();}
    }
  } else if(e.key==="ArrowRight"||e.key==="ArrowLeft") {
    e.preventDefault();cambiarGrupo(e.key==="ArrowRight"?1:-1);
  }
});

// Música opcional: no se reproduce automáticamente ni depende de servicios externos.
// Coloca musica/musica.mp3 o elige un archivo de audio local con Elegir audio.
audio.volume=.35;
$("sonido").addEventListener("click",()=>{
  reproductor.showModal();
  sincronizarAnimacion();
});
reproductor.addEventListener("close",sincronizarAnimacion);
$("volumen").addEventListener("input",e=>{audio.volume=Number(e.target.value)/100;});
let inicioToque = null;
const marco = document.querySelector(".marco-grande");
marco.addEventListener("touchstart", e=>{
  inicioToque=e.touches.length===1?e.touches[0]:null;
},{passive:true});
marco.addEventListener("touchend",e=>{
  if(!inicioToque)return;
  const dx=e.changedTouches[0].clientX-inicioToque.clientX;
  const dy=e.changedTouches[0].clientY-inicioToque.clientY;
  if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.5)cambiarFoto(dx<0?1:-1);
  inicioToque=null;
},{passive:true});
function estadoMusica() {
  $("musica").setAttribute("aria-pressed",String(!audio.paused));
  $("musica").textContent=audio.paused?"Reproducir":"Pausar";
  $("sonido").setAttribute("aria-pressed",String(!audio.paused));
}
async function reproducirMusica() {
  try { await audio.play(); }
  catch { estadoMusica();aviso("No se pudo reproducir música. Pulsa Elegir audio."); }
}
audio.addEventListener("play",estadoMusica);
audio.addEventListener("pause",estadoMusica);
audio.addEventListener("error",estadoMusica);
document.addEventListener("visibilitychange",()=>{
  sincronizarAnimacion();programarPresentacion();
  if(document.hidden){audio.pause();}
});
movimiento.addEventListener("change",e=>{if(e.matches){detenido=true;estadoPausa();if(numeroAbierto!==null) escribirNota(notas[numeroAbierto]);}});
let resizeTimer;
window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(ajustar,100);});
crearFotos();ajustar();estadoPausa();estadoMusica();
