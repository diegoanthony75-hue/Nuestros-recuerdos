"use strict";
// Los ajustes se guardan solo en el navegador del visitante.
let datos={nombres:"",inicio:"",clave:"",fecha:"",favoritos:[],deseos:[],razon:0,flores:[],vistas:[]};
try{Object.assign(datos,JSON.parse(localStorage.getItem("galaxia4")||"{}"))}catch{}
function guardar(){
 datos.vistas=[...visitados];
 try{localStorage.setItem("galaxia4",JSON.stringify(datos))}catch{$("resultado").hidden=false;$("resultado").textContent="Los cambios durarán esta sesión."}
}
datos.vistas.filter(n=>rutas.includes(n)).forEach(n=>visitados.add(n));
const atlas=$("atlas"),contenido=$("contenido");
const escapar=v=>String(v).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const dia=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
const accion=(id,fn)=>$(id).onclick=fn;
const sinMovimiento=()=>movimiento.matches;
let reloj,pendiente=false,retomar=false;
function panel(titulo,html,volver=true){
 clearInterval(reloj);
 if(!atlas.open){
   retomar=presentando;
   clearTimeout(temporizador);
   atlas.showModal();sincronizarAnimacion();
 }
 $("menu").hidden=!volver||numeroAbierto!==null;
 contenido.innerHTML='<h2>'+titulo+'</h2>'+html;
 atlas.scrollTop=0;
}
atlas.onclose=()=>{clearInterval(reloj);sincronizarAnimacion();if(retomar&&presentando)programarPresentacion();retomar=false};
function efectos(el,num=16){
 if(sinMovimiento())return;
 for(let i=0;i<num;i++){
  const p=document.createElement("i");p.className="petalo";p.style.left=Math.random()*100+"%";el.append(p);
  const anim=p.animate([{transform:"translateY(-5vh) rotate(0deg)"},{transform:"translate(35px,95vh) rotate(540deg)",opacity:0}],{duration:2400+Math.random()*1800,delay:Math.random()*750,fill:"both"});
  anim.onfinish=()=>p.remove();
 }
}
function viaje(){
 if(sinMovimiento())return;
 const el=$("viaje");el.hidden=false;
 el.getAnimations().forEach(a=>a.cancel());
 const anim=el.animate([{opacity:0,transform:"scale(.45)"},{opacity:.85,offset:.38},{opacity:0,transform:"scale(2.6)"}],{duration:720});
 anim.onfinish=()=>el.hidden=true;
}
const verso=$("poema").textContent;
if(!sinMovimiento()){
 let i=0;$("poema").textContent="";
 const escribir=setInterval(()=>{$("poema").textContent=verso.slice(0,++i);if(i>=verso.length||$("intro").hidden)clearInterval(escribir)},32);
}
const fondoInerte=[...document.querySelectorAll(".titulo,main,aside,footer,#explorar,#secreto,#meta")];
fondoInerte.forEach(e=>e.inert=true);
accion("entrar",()=>{
 $("intro").hidden=true;fondoInerte.forEach(e=>e.inert=false);viaje();sincronizarAnimacion();
 if($("conMusica").checked)tocar();
 $("explorar").focus({preventScroll:true});
});
function menuPrincipal(){
 const items=[["◉","Planetas",planetas],["♡","Favoritos",()=>linea(true)],["◷","Todos los recuerdos",()=>linea(false)],["▤","Libro de recuerdos",()=>libro(0)],["✿","Jardín",jardin],["♥","100 razones",razones],["✧","Deseos",deseos],["✉","Cartas secretas",secretos],["✦","Constelación",constelacion],["◇","Regalo",regalo],["⚙","Personalizar",configurar],["⛶","Pantalla completa",pantalla]];
 panel("Explora tu universo",'<p>'+visitados.size+' de 104 recuerdos abiertos</p><div class="rejilla">'+items.map(([i,n],k)=>'<button id="ruta'+k+'"><b>'+i+'</b>'+n+'</button>').join("")+'</div><div id="contadorTiempo"></div><p id="mensajePantalla"></p>',false);
 items.forEach((a,k)=>accion("ruta"+k,a[2]));
 const actualizar=()=>{
 const d=Math.max(0,Math.floor((Date.now()-new Date(datos.inicio+"T00:00:00"))/1000));
 $("contadorTiempo").textContent=datos.inicio?Math.floor(d/86400)+" días · "+[d/3600,d/60,d].map((v,i)=>String(Math.floor(v)%(i?60:24)).padStart(2,"0")).join(":")+" juntos":"Elige una fecha en Personalizar para iniciar el contador.";
 };actualizar();reloj=setInterval(actualizar,1000);
}
accion("explorar",menuPrincipal);accion("menu",menuPrincipal);
async function pantalla(){
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();atlas.close()}
 catch{$("mensajePantalla").textContent="Este navegador no permite pantalla completa."}
}
function configurar(){
 panel("Personalizar",'<p>Estos cambios solo se ven en este navegador. Evita usar contraseñas reales.</p><form id="ajustes"><label>Nombres o iniciales<input id="nombres" maxlength="38" placeholder="A y B"></label><label>Fecha de inicio<input id="inicio" type="date" max="'+dia()+'"></label><label>Clave de juego para la carta<input id="clave" maxlength="18" placeholder="Por defecto 104"></label><label>Fecha para abrir la segunda carta<input id="fecha" type="date"></label><label>Mensaje de tu carta<textarea id="textoPersonal" rows="5" maxlength="4000"></textarea></label><button class="principal">Guardar en este dispositivo</button></form>');
 for(const k of ["nombres","inicio","clave","fecha"])$(k).value=datos[k];
 $("textoPersonal").value=datos.carta||$("mensajeCarta").innerText;
 $("ajustes").onsubmit=e=>{e.preventDefault();for(const k of ["nombres","inicio","clave","fecha"])datos[k]=$(k).value.trim();datos.carta=$("textoPersonal").value.trim();guardar();personalizar();menuPrincipal()};
}
const originalCarta=$("mensajeCarta").innerHTML;
function personalizar(){
 $("mensajeCarta").innerHTML=datos.carta?datos.carta.split(/\n+/).map(t=>'<p>'+escapar(t)+'</p>').join(""):originalCarta;
 $("tituloCarta").textContent=datos.nombres||"Para ti";
 $("meta").hidden=visitados.size<104;
}
personalizar();
function abrirDesde(n){atlas.close();abrirFoto(n)}
function planetas(){
 const nombres=["Primeros destellos","Días de aventura","Pequeñas alegrías","Historias compartidas"];
 panel("Cuatro planetas",'<div class="rejilla mundos">'+nombres.map((t,i)=>'<button id="m'+i+'"><i style="filter:hue-rotate('+i*72+'deg)"></i>'+t+'</button>').join("")+'</div>');
 nombres.forEach((t,i)=>accion("m"+i,()=>linea(false,i,t)));
}
function linea(fav,mundo,titulo){
 let ids=rutas.filter((n,i)=>fav?datos.favoritos.includes(n):mundo==null||Math.floor(i/26)===mundo);
 panel(titulo||(fav?"Favoritos":"Todos los recuerdos"),ids.length?'<div class="linea">'+ids.map(n=>'<button data-n="'+n+'">Recuerdo '+n+'</button>').join("")+'</div>':'<p>Abre una foto y toca el corazón para guardarla aquí.</p>');
 contenido.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>abrirDesde(+b.dataset.n));
}
function libro(i){
 const n=rutas[i];
 panel("Libro de recuerdos",'<article class="pagina"><div id="ilustra"></div><p>'+escapar(notas[n])+'</p><small>'+(i+1)+' / 104</small></article><div class="fila"><button id="atras">Anterior</button><button id="ver">Abrir</button><button id="adelante">Siguiente</button></div>');
 const figura=$("ilustra");figura.style.backgroundImage=paisaje(n);
 probarImagen(miniatura(n)).then(r=>r||probarImagen(original(n))).then(r=>{if(r)figura.style.backgroundImage='url("'+r+'")'});
 accion("ver",()=>abrirDesde(n));accion("atras",()=>libro((i+103)%104));accion("adelante",()=>libro((i+1)%104));
}
function jardin(){
 panel("Jardín de estrellas",'<p>Toca cada brote para descubrir un lirio o un tulipán.</p><div class="jardin4">'+Array.from({length:9},(_,i)=>'<button aria-label="Flor '+(i+1)+'" id="flor'+i+'"><svg viewBox="-60 -65 120 140"><path d="M0 0Q10 20 0 72" stroke="#87bc97" stroke-width="4" fill="none"/><use href="#'+(i%2?"lirio":"tulipan")+'"/></svg></button>').join("")+'</div><p id="florece"></p>');
 for(let i=0;i<9;i++){
  const b=$("flor"+i);b.classList.toggle("abierta",datos.flores.includes(i));
  b.onclick=()=>{if(!datos.flores.includes(i))datos.flores.push(i);b.classList.add("abierta");$("florece").textContent=notas[i+1];guardar();efectos(atlas,6)};
 }
}
const motivos=["Tu manera de escuchar","Tu risa contagiosa","Tu curiosidad","Tu paciencia","Tu forma de contar historias","Tu sentido del humor","Tu creatividad","Tu valentía","Tu cariño por los detalles","Tu manera de celebrar lo sencillo"];
const momentos=["en los días de lluvia","cuando todo sale al revés","en nuestras conversaciones largas","al empezar una aventura","en los planes improvisados","al descubrir un lugar nuevo","cuando aprendemos algo juntos","en las tardes tranquilas","en los momentos de nervios","cuando recordamos nuestras anécdotas"];
let toques=0;
function razones(){
 const n=datos.razon;
 panel("100 razones",'<button class="granCorazon" id="latido" aria-label="Siguiente razón">♥</button><p>'+(n+1)+' / 100</p><p class="cita">'+motivos[n%10]+' '+momentos[(Math.floor(n/10)+n)%10]+'.</p><p>Toca el corazón cinco veces para descubrir una sorpresa.</p>');
 accion("latido",()=>{datos.razon=(n+1)%100;guardar();if(++toques%5===0)regalo();else razones()});
}
function regalo(){
 panel("Un regalo para ti",'<button id="caja" aria-label="Abrir regalo">🎁</button><p id="regaloTexto">Toca la caja para abrirla.</p>');
 accion("caja",()=>{$("caja").textContent="💐";$("regaloTexto").textContent="Un ramo de todas las pequeñas alegrías que todavía nos quedan por descubrir.";efectos(atlas)});
}
function deseos(){
 panel("Estrella de los deseos",'<form id="crear"><input id="deseo" maxlength="140" aria-label="Tu deseo" placeholder="Escribe un deseo" required><button>Crear estrella</button></form><div class="estrellas">'+datos.deseos.map((_,i)=>'<button aria-label="Leer deseo '+(i+1)+'" data-d="'+i+'">✦</button>').join("")+'</div><p class="cita" id="leer"></p>');
 $("crear").onsubmit=e=>{e.preventDefault();const t=$("deseo").value.trim();if(t){datos.deseos.push(t);guardar();deseos();$("leer").textContent=t}};
 contenido.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{$("leer").textContent=datos.deseos[b.dataset.d]});
}
function secretos(){
 panel("Cartas secretas",'<p>La clave es un juego. Por defecto es el número de recuerdos disponibles.</p><form id="candado"><input required aria-label="Clave" placeholder="Clave" maxlength="18"><button>Abrir con clave</button></form><button id="calendario">Carta con fecha</button><p id="respuesta" class="cita"></p>');
 $("candado").onsubmit=e=>{e.preventDefault();$("respuesta").textContent=e.target.elements[0].value.trim()===(datos.clave||"104")?"Hay encuentros que cambian el mapa entero. El nuestro es mi favorito.":"Intenta otra vez."};
 accion("calendario",()=>{$("respuesta").textContent=!datos.fecha?"Elige el día en Personalizar.":dia()<datos.fecha?"Se abrirá el "+datos.fecha:"Llegó el día. Hoy quiero celebrar todo lo que hemos recorrido."});
}
accion("secreto",()=>{panel("Encontraste una estrella",'<p class="cita">Hasta en la parte más pequeña del cielo cabe un recuerdo enorme.</p>');efectos(atlas)});
function constelacion(){
 panel("Nuestra constelación",'<canvas id="iniciales" width="600" height="290"></canvas><p>'+escapar(datos.nombres||"Añade tus iniciales en Personalizar")+'</p>');
 const c=$("iniciales").getContext("2d"),letras=datos.nombres.split(/[ &+,]+/).filter(s=>s&&!/^(y|e)$/i.test(s));
 const siglas=letras.length?[letras[0][0],letras.length>1?letras.at(-1)[0]:letras[0][1]||""].join("  ").toUpperCase():"♥";
 c.fillStyle="white";c.font="bold 208px Georgia";c.textAlign="center";c.fillText(siglas,300,212);
 const pixels=c.getImageData(0,0,600,290).data;c.clearRect(0,0,600,290);
 c.strokeStyle="#ffdaa499";c.fillStyle="#ffedbf";c.shadowColor="#ffc878";c.shadowBlur=7;
 for(let y=10;y<280;y+=12)for(let x=12;x<590;x+=12){
 const k=(y*600+x)*4+3;if(pixels[k]<100)continue;
 c.beginPath();c.arc(x,y,1.5+Math.random()*1.5,0,7);c.fill();
 for(const [dx,dy] of [[12,0],[0,12]])if(pixels[k+4*(dx+dy*600)]>100){c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.stroke()}
 }
}
let pista={nombre:"Katy Perry · The One That Got Away",url:"Katy Perry - The One That Got Away (Official Music Video).mp3"};
let ctxAudio,analizador,cuadro,fade;
$("pista").textContent=pista.nombre;
function elegirPista(e){
 const f=e.target.files[0];
 if(!f)return;
 audio.pause();
 if(pista.url.startsWith("blob:"))URL.revokeObjectURL(pista.url);
 pista={nombre:f.name,url:URL.createObjectURL(f)};
 $("pista").textContent=f.name;
 $("aviso").hidden=true;
 $("conMusica").checked=true;
 $("seleccionInicial").textContent="Audio listo · Cambiar";
 e.target.value="";
 if($("intro").hidden)tocar();
}
accion("seleccionInicial",()=>$("entradaMP3").click());
$("entradaMP3").onchange=elegirPista;
audio.addEventListener("error",()=>{
 if($("intro").hidden && !reproductor.open && !document.querySelector("dialog[open]")){
  reproductor.showModal();sincronizarAnimacion();
 }
 aviso("Pulsa Elegir audio y selecciona tu MP3.");
});
function visualizar(){
 if(!analizador||audio.paused)return;
 const c=$("ondas").getContext("2d"),datosOnda=new Uint8Array(analizador.frequencyBinCount);
 analizador.getByteTimeDomainData(datosOnda);c.clearRect(0,0,320,40);c.strokeStyle="#ffe2ae";c.lineWidth=2;c.beginPath();
 datosOnda.forEach((v,i)=>c.lineTo(i*320/datosOnda.length,20+(v-128)*.48));c.stroke();
 cuadro=requestAnimationFrame(visualizar);
}
function prepararAudio(){
 if(location.protocol==="file:"||!window.AudioContext)return;
 try{
 if(!ctxAudio){
 ctxAudio=new AudioContext();analizador=ctxAudio.createAnalyser();analizador.fftSize=512;
 ctxAudio.createMediaElementSource(audio).connect(analizador);analizador.connect(ctxAudio.destination);
 }
 ctxAudio.resume();
 }catch{}
}
function tocar(){
 prepararAudio();clearInterval(fade);
 $("pista").textContent=pista.nombre;
 audio.src=pista.url;audio.volume=0;reproducirMusica();
 let t=0;fade=setInterval(()=>{audio.volume=(++t/16)*Number($("volumen").value)/100;if(t===16)clearInterval(fade)},45);
}
audio.loop=true;

audio.onplay=()=>{$("disco").classList.add("gira");cancelAnimationFrame(cuadro);visualizar()};
audio.onpause=()=>{$("disco").classList.remove("gira");cancelAnimationFrame(cuadro)};

accion("musica",()=>{if(!audio.paused)audio.pause();else if(!audio.getAttribute("src"))tocar();else{prepararAudio();reproducirMusica()}});
audio.ontimeupdate=()=>{if(audio.duration)$("tiempo").value=1000*audio.currentTime/audio.duration};
$("tiempo").oninput=e=>{if(audio.duration)audio.currentTime=audio.duration*e.target.value/1000};
accion("archivoMusica",()=>$("elegirMusica").click());
$("elegirMusica").onchange=elegirPista;
accion("portada",()=>$("caratula").click());
$("caratula").onchange=e=>{const f=e.target.files[0];if(f)$("disco").style.backgroundImage='url("'+URL.createObjectURL(f)+'")'};
function marcar(){
 const si=datos.favoritos.includes(numeroAbierto);
 $("fav").textContent=si?"♥ Guardado":"♡ Favorito";$("fav").setAttribute("aria-pressed",si);
}
accion("fav",()=>{
 const n=numeroAbierto;
 if(datos.favoritos.includes(n))datos.favoritos=datos.favoritos.filter(v=>v!==n);
 else{datos.favoritos.push(n);efectos(visor)}
 guardar();marcar();
});
function nuevaVisita(n){
 guardar();marcar();viaje();
 if(datos.favoritos.includes(n)||n===105)efectos(visor);
 if(visitados.size===104){
 $("meta").hidden=false;
 if(!datos.terminado){datos.terminado=true;guardar();pendiente=true;setTimeout(()=>{if(pendiente&&numeroAbierto!==null&&!atlas.open){cerrarVisor();finalGalaxia()}},3600)}
 }
}
function finalGalaxia(){
 pendiente=false;
 panel("Un universo en común",'<div id="corazonFinal"></div><p class="cita">'+escapar(datos.nombres||"Para ti")+'</p><button id="ultima">Leer la última carta</button>');
 const corazon=$("corazonFinal");
 rutas.forEach((n,i)=>{
 const t=i*2*Math.PI/104,x=50+43*Math.sin(t)**3,y=44-2.8*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
 const el=document.createElement("span");el.style.left=x+"%";el.style.top=y+"%";el.style.backgroundImage=paisaje(n);corazon.append(el);
 probarImagen(miniatura(n)).then(r=>r||probarImagen(original(n))).then(r=>{if(r)el.style.backgroundImage='url("'+r+'")'});
 if(!sinMovimiento())el.animate([{transform:'translate('+Math.cos(t)*310+'px,'+Math.sin(t)*310+'px)',opacity:0},{transform:'translate(-50%,-50%)',opacity:1}],{duration:1600,delay:i*9,fill:"both",easing:"ease-out"});
 });
 accion("ultima",()=>{panel("La última carta",'<p class="cita">Llegaste hasta la última estrella. Si algo me enseñaron estos 104 momentos es que los días más sencillos también merecen un lugar en el cielo. Gracias por recorrerlos conmigo. Dejé un espacio para todos los que todavía nos faltan.</p>');efectos(atlas)});
}
accion("meta",finalGalaxia);
