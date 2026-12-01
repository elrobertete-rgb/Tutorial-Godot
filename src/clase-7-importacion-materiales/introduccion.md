# Importación de Blender a Godot y Configuración de Materiales Triplanar

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Exportar e importar geometría desde Blender a Godot 4.8 conservando proporciones.
> - Configurar materiales base y mapeo UV.
> - Automatizar colisiones y aplicar LOD.
> - Usar el mapeo Triplanar para texturas bien integradas.
>
> **Requisitos previos:** nociones básicas de Blender y del editor 3D de Godot (ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)). Se recomienda usar **Blender 4.x** (la interfaz cambia bastante entre versiones, y estas capturas corresponden a esa versión).

## Introducción

En esta sección vamos a exportar geometría desde Blender e importarla en Godot 4.8, asegurándonos de que las proporciones se mantengan correctas dentro del motor. El objetivo es dominar el flujo de trabajo entre ambos programas y aprender a usar el mapeo Triplanar para lograr texturas bien integradas en tu escenario, sin que se vean estiradas o repetidas de forma rara.

Para practicar, vamos a usar dos cosas:

- Un modelo 3D simple que vamos a crear desde cero en Blender.
- Imágenes de textura descargadas de sitios externos (más adelante en el capítulo se indican fuentes recomendadas).

**Contenidos:**

- **Pipeline Blender → Godot:** Formatos `.gltf` y `.glb`, y qué elementos incluir al exportar.
- **Control de Escalas y UVs:** Cómo evitar deformaciones y entender el comportamiento de las texturas.
- **Ajustes de Importación Avanzada:** Configuración de nodos, automatización de colisiones y generación de LODs.
- **Mapeo Triplanar:** Qué es, cómo aplicarlo en tus objetos y cómo utilizarlo para evitar estiramientos.

## ¿Qué es Blender?

Blender es un programa gratuito y de código abierto, y es una herramienta estándar en la industria para crear contenido 3D. Se usa para modelar objetos, pintar texturas y animar personajes.

Los motores de videojuegos como Godot permiten crear figuras geométricas básicas para probar niveles, como cubos o esferas, pero no están pensados para hacer elementos complejos. Para crear personajes detallados, edificios o accesorios más elaborados, se necesitan herramientas especializadas de modelado como Blender.

![Blender Logo](../images/img-clase6/image52.png)

## El Flujo de Trabajo (Pipeline)

El desarrollo de videojuegos en 3D requiere conectar el software de diseño (Blender) con el motor de ejecución (Godot 4.8) de forma ordenada. No alcanza con arrastrar cualquier archivo al motor y esperar que funcione: si el objeto sale de Blender con una escala rara, sin materiales asignados o sin las colisiones pensadas, esos problemas se arrastran adentro del juego.

En términos simples, el pipeline tiene tres pasos:

1. **Exportar** el modelo desde Blender en un formato compatible (`.gltf` o `.glb`).
2. **Importar** ese archivo en Godot, revisando la configuración (escala, materiales, colisiones, LOD).
3. **Ajustar** dentro de Godot lo que haga falta: texturas, materiales Triplanar, colisiones.
