# El libro de las piedras

Registro fotográfico de piedras. Cada página reúne la foto real, un título y un breve texto. «Yo la llamaría…» permite escribir una nota opcional en el navegador. Esa nota permanece en el dispositivo y puede perderse si se borran sus datos. El mapa y las lecturas están en el apéndice.

Descargá el ZIP del repositorio, descomprimilo y abrí index.html en el navegador. El mapa, el cuaderno y las fichas se leen sin conexión. La foto de la amatista está incluida. Las fuentes, los museos y las indicaciones de viaje se consultan con internet.

## Sumar una pieza

Copiá la estructura de la ficha de piezas/, con un identificador único. Para incorporar una foto pública, guardá una copia recortada sin datos personales ni metadatos en su carpeta y completá el campo foto con la ruta relativa al inicio del proyecto. Conservá en privado la toma original. Usá observaciones visibles, una identificación probable y el nivel de confianza. Guardá las revisiones en historial. El nombre elegido puede quedar vacío.

## Actualizar el gabinete

Editá las fichas en piezas/, las lecturas en cuaderno.json y los destinos en visitas.json. Cada destino lleva una ubicación aproximada para el mapa regional y un enlace institucional para preparar la visita. Revisá la fuente cuando cambie la sede. Para reconstruir el HTML desde estos archivos ejecutá `node construir.mjs` con Node instalado. Publicá también el index.html actualizado. La lectura cotidiana no requiere instalar herramientas.

Cartografía regional simplificada: [world.geo.json, Argentina](https://github.com/johan/world.geo.json/blob/master/countries/ARG.geo.json). Los puntos representan el área de cada destino.

Los títulos usan Almendra, de Ana Sanfelippo, incluida bajo la licencia SIL OFL en fuentes/OFL.txt. Para nuevas piezas, completá titulo y resumen en la ficha.
