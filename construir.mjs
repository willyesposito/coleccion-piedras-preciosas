import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(path.dirname(fileURLToPath(import.meta.url)));
const leer = archivo => fs.readFileSync(archivo, 'utf8');
const json = archivo => JSON.parse(leer(archivo));
const esc = valor => String(valor).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url, titulo) => '<a href="'+esc(url)+'">'+esc(titulo)+'</a>';
const piezas = fs.readdirSync('piezas',{withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>json('piezas/'+e.name+'/ficha.json'));
const notas = json('cuaderno.json');
const lugares = json('visitas.json');
function foto(pieza,conPista=false) {
  const pista=conPista && pieza.pista;
  const marca=pista?'<span class="marca" hidden style="left:'+Number(pista.x)+'%;top:'+Number(pista.y)+'%"></span>':'';
  return '<figure class="muestra"><div class="toma"><img src="'+esc(pieza.foto)+'" alt="'+esc(pieza.alt)+'">'+marca+'</div><figcaption>'+esc(pieza.identificacion)+'</figcaption><button type="button" data-zoom>Ampliar foto</button> '+(pista?'<button type="button" data-pista aria-expanded="false">Ver la pista</button><p class="explicacion" hidden>'+esc(pista.texto)+'</p>':'')+'</figure>';
}
function ficha(p) {
  return '<article class="piece"><small>'+esc(p.tipo)+'</small><h3>'+esc(p.nombre||p.identificacion)+'</h3><p>Identificación probable · '+esc(p.identificacion)+' · Confianza <strong>'+esc(p.confianza)+'/10</strong></p>'+
  (p.foto?foto(p,true):'<p><i>Foto original pendiente de incorporación.</i></p>')+
  '<details open><summary>Qué estoy viendo</summary><p>'+esc(p.pistas)+'</p><p>'+esc(p.limite)+'</p></details>'+
  '<details><summary>Seguir explorando</summary><p>'+esc(p.pregunta)+'</p>'+notas.filter(n=>p.lecturas?.includes(n.id)).map(n=>'<p>'+link('#lectura-'+n.id,n.titulo)+'</p>').join('')+'</details>'+
  '<details><summary>Notas de campo</summary><p>Incorporación: '+esc(p.fechaIncorporacion)+'.</p>'+p.historial.map(n=>'<p>'+esc(n)+'</p>').join('')+'</details></article>';
}
function lectura(n) {
  return '<details id="lectura-'+esc(n.id)+'"><summary><small>'+esc(n.tema)+'</small>'+esc(n.titulo)+'</summary><p>'+esc(n.texto)+'</p><p>'+esc(n.explorar)+'</p><p class="source">'+link(n.url,n.fuente)+'</p></details>';
}
function visita(v) {
  const buscar='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.nombre+' '+v.ciudad+' Argentina');
  return '<details class="site" id="'+esc(v.id)+'"><summary><span>'+esc(v.provincia)+'</span>'+esc(v.nombre)+'</summary><small>'+esc(v.ciudad)+' · '+esc(v.tipo)+'</small><p>'+esc(v.coleccion)+'</p><p>'+esc(v.visita)+'</p><p>'+link(v.url,'Información oficial')+' · '+link(buscar,'Buscar en el mapa')+(v.id==='plata'?' · '+link('https://entradas.museo.fcnym.unlp.edu.ar/','Entradas'):'')+'</p></details>';
}
// El mismo cálculo ubica la costa y los marcadores sobre el mapa regional.
const proyectar = ([lon,lat]) => [(lon+75)*10+17,(-21-lat)*13+18].map(v=>Number(v.toFixed(2)));
function mapa() {
  const silueta=json('argentina.json').flatMap(poligono=>poligono.map(anillo=>'M'+anillo.map(p=>proyectar(p).join(',')).join('L')+'Z')).join(' ');
  const puntos=lugares.map(v=>{
    const [x,y]=proyectar([v.lon,v.lat]);
    return '<a href="#'+esc(v.id)+'" aria-label="'+esc(v.nombre)+'"><title>'+esc(v.nombre)+'</title><circle cx="'+x+'" cy="'+y+'" r="6"/><text x="'+(x+9)+'" y="'+(y+3)+'">'+esc(v.provincia)+'</text></a>';
  });
  return '<svg class="map" viewBox="0 0 292 482" aria-label="Mapa regional de los destinos en Argentina"><path d="'+silueta+'" fill="#f4f0df" stroke="#91a59a" stroke-width="1.1"/>'+puntos.join('')+'</svg>';
}
const portada=piezas.find(p=>p.foto);
const hero=portada?foto(portada):'<figure><a href="https://www.metmuseum.org/art/collection/search/545049"><img src="https://collectionapi.metmuseum.org/api/collection/v1/iiif/545049/2035042/main-image" alt="Escarabajo egipcio tallado en amatista" width="380" height="240"></a><figcaption>Amatista tallada en Egipto · The Met, 22.1.242 · Dominio público</figcaption></figure>';
let html=leer('plantilla.html');
for(const [marca,contenido] of Object.entries({HERO:hero,PIECES:piezas.map(ficha).join('\n'),NOTES:notas.map(lectura).join('\n'),VISITS:lugares.map(visita).join('\n'),MAP:mapa()})) html=html.replace('__'+marca+'__',()=>contenido);
fs.writeFileSync('index.html',html);
