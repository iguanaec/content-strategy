# PPT de contenido mensual (automatizado)

1. Edita `deck-data.json`: piezas (nombre, fecha, hora, formato, caption, hashtags, pauta, pantallas de la simulación), etapas del embudo y pendientes.
2. Corre `node build-deck.js` (necesita `pptxgenjs`; opcional `PPTXGEN_PATH`). Salida: `Iguana-Contenido-<mes>.pptx`.
3. La tabla de calendario, el calendario visual, el embudo y una lámina por pieza se regeneran solos: si cambias una fecha o agregas una pieza, todo se actualiza.

Marca: fondo `#F8F8F6`, texto `#383838`, lima `#A7FF6B`, verde `#39713E`, tipografía Montserrat, logo en `assets/`.
