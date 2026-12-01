# Wave Function Collapse (WFC)

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Entender el algoritmo Wave Function Collapse para generación procedural.
> - Instalar el plugin y armar la estructura de nodos.
> - Configurar un TileSet y el `WFC2DGenerator`.
>
> **Requisitos previos:** manejo de TileMaps (ver [Tilemaps](../clase-29-tilemaps/tilemaps.md)) y GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)).

## ¿Qué es WFC?

Es un algoritmo de generación procedural que crea mapas, niveles o mallas, basándose en las reglas de compatibilidad derivadas de una imagen "Ejemplo".

![Ejemplo de generación procedural orgánica con WFC](../images/img-claseWFC/01-que-es-wfc-textura-organica.png)

![Ejemplo de generación procedural tipo camuflaje con WFC](../images/img-claseWFC/02-que-es-wfc-textura-camuflaje.png)

### ¿Cómo Funciona?

Se basa en 3 pasos o etapas: **Superposición**, **Colapso** y **Propagación**. Cada pieza empieza en superposición y se colapsa respetando las reglas aprendidas.

- **Superposición:** cada celda puede ser cualquier "Tile" al inicio, es decir, cada celda del mapa "destino" empieza con todas las opciones posibles.
- **Colapso:** se elige la celda con menos opciones y se fija a un tile respetando las reglas.
- **Propagación:** el colapso elimina opciones inválidas en celdas vecinas, reduciendo su entropía (es decir, cuántas opciones le quedan).
