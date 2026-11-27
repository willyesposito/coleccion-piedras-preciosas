# Gabinete de piedras

Una colección de observaciones, un cuaderno de mineralogía y un mapa de lugares para visitar en Argentina.

Descargá el ZIP del repositorio, descomprimilo y abrí index.html en el navegador. El mapa, el cuaderno y las fichas se leen sin conexión. La foto de la amatista está incluida. Las fuentes, los museos y las indicaciones de viaje se consultan con internet.

## Sumar una pieza

Copiá la estructura de la ficha de piezas/, con un identificador único. Para incorporar una foto pública, guardá una copia recortada sin datos personales ni metadatos en su carpeta y completá el campo foto con la ruta relativa al inicio del proyecto. Conservá en privado la toma original. Usá observaciones visibles, una identificación probable y el nivel de confianza. Guardá las revisiones en historial. El nombre elegido puede quedar vacío.

## Actualizar el gabinete

Editá las fichas en piezas/, las lecturas en cuaderno.json y los destinos en visitas.json. Cada destino lleva una ubicación aproximada para el mapa regional y un enlace institucional para preparar la visita. Revisá la fuente cuando cambie la sede. Para reconstruir el HTML desde estos archivos ejecutá `node construir.mjs` con Node instalado. Publicá también el index.html actualizado. La lectura cotidiana no requiere instalar herramientas.

Cartografía regional simplificada: [world.geo.json, Argentina](https://github.com/johan/world.geo.json/blob/master/countries/ARG.geo.json). Los puntos representan el área de cada destino.
