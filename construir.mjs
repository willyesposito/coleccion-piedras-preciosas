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

function titulo(p) { return esc(p.nombre || p.titulo || p.identificacion); }
function imagen(p) {
  return p.foto ? '<img src="'+esc(p.foto)+'" alt="'+esc(p.alt || p.identificacion)+'">' : '';
}
function entrada(p) {
  return '<a class="entrada" href="#pieza-'+esc(p.id)+'">'+imagen(p)+'<span>'+titulo(p)+'</span></a>';
}
function galeria(p) {
  const fotos=p.fotos?.length ? p.fotos : [p.foto].filter(Boolean);
  const vistas=fotos.map((url,i)=>'<button type="button" class="vista" aria-pressed="'+(i===0)+'" aria-label="Ver toma '+(i+1)+'"><img loading="lazy" src="'+esc(url)+'" alt=""><span>'+(i+1)+'</span></button>').join('');
  const ref=p.referencia;
  return '<div class="galeria"><figure><img class="principal" src="'+esc(fotos[0]||'')+'" alt="'+esc(p.alt)+'"><figcaption>Fotos de la colección</figcaption></figure><div class="vistas">'+vistas+'</div>'+
    (ref?'<details class="referencia"><summary>Comparar con otro ejemplar</summary><figure><img loading="lazy" src="'+esc(ref.foto)+'" alt="'+esc(ref.titulo)+'"><figcaption>'+esc(ref.titulo)+'</figcaption></figure><small>'+link(ref.fuente,ref.autor)+' · '+link(ref.licencia,ref.licencia.includes("publicdomain")?"CC0":ref.licencia.split("/").slice(-2).join(" ").toUpperCase().replace("BY","CC BY"))+' · Foto adaptada de tamaño</small></details>':'')+'</div>';
}
function ficha(p) {
  const id=esc(p.id);
  return '<article class="pagina" id="pieza-'+id+'"><a href="#indice">‹ Volver al índice</a><div class="pliego">'+galeria(p)+'<section><h2>'+titulo(p)+'</h2><p>'+esc(p.resumen || p.pistas)+'</p><small>Identificación probable · '+esc(p.identificacion)+' · '+esc(p.confianza)+'/10</small><div class="escritura"><label for="nota-'+id+'">Yo la llamaría…</label><textarea id="nota-'+id+'" data-nota="'+id+'" rows="2" aria-describedby="estado-'+id+'"></textarea><small id="estado-'+id+'" role="status">Tu texto se guarda en este navegador.</small></div></section></div></article>';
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
let html=leer('plantilla.html');
const bloques={INDICE:piezas.map(entrada).join('\n'),PIEZAS:piezas.map(ficha).join('\n'),NOTES:notas.map(lectura).join('\n'),VISITS:lugares.map(visita).join('\n'),MAP:mapa()};
for (const [marca,contenido] of Object.entries(bloques)) html=html.replace('__'+marca+'__',()=>contenido);
fs.writeFileSync('index.html',html);

