# Mapa de El Niño en Ecuador

Mapa 3D con las provincias más afectadas por las lluvias. Las cifras salen de los informes de la [Secretaría Nacional de Gestión de Riesgos](https://www.gestionderiesgos.gob.ec/sitrep-eventos-de-lluvias-por-alerta-roja/). No es una página oficial.

- Varias veces al día, `.github/workflows/mapa.yml` busca un informe nuevo, lo lee y publica la página.
- Si el informe no se puede leer o las provincias no suman el total, se quedan las cifras anteriores.
- `datos.js` se escribe solo. `lugares.js` (lugares, videos) y el pronóstico de `index.html` se cambian a mano.
- Mapa: relieve de [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), provincias de Natural Earth y [three.js](https://threejs.org) (MIT).
