# Geometría avanzada

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Trabajar con formas CSG, snapping y greyboxing.
> - Importar assets y generar escenarios.
>
> **Requisitos previos:** nociones de escenas/nodos 3D en Godot 4.8 (ver [Sistema de Nodos y TSCN](../clase-34-sistema-nodos/introduccion.md)).

## Geometría avanzada con CSG

En Godot 4.8 contamos con formas geométricas básicas integradas para añadir a nuestras escenas, como `CSGBox3D`, `CSGCylinder3D`, `CSGPlane3D`, `CSGSphere3D`, `CapsuleMesh`, entre otras. Sin embargo, durante el prototipado es frecuente necesitar geometrías más complejas que representen mejor una mecánica o estética específica. Para eso, Godot ofrece herramientas integradas:

- **CSG** (Constructive Solid Geometry, "geometría sólida constructiva"): permite crear formas complejas combinando formas simples. Cada nodo CSG tiene una propiedad **Operation** que define cómo se combina con los demás: **Union** suma los volúmenes, **Subtraction** resta una forma de otra (útil para huecos o ventanas), e **Intersection** deja solo la parte donde se superponen. Por ejemplo, se puede partir de una caja, un cilindro o un plano, y combinarlos para formar paredes, ventanas, pisos, puertas u otros elementos del escenario.
- **Snapping** integrado con grilla personalizable: hace que los objetos "encastren" en una grilla invisible al moverlos, para alinearlos sin ajustar la posición a mano. Se activa desde la barra superior del viewport 3D.
- **Importación directa** de geometrías desde programas externos como Blender.

Estos son algunos resultados posibles al combinar formas CSG:

![Geometría avanzada ejemplo 1](../images/img-clase6/image2.png)

También se puede crear una forma directamente desde el editor con `CSGPolygon3D`, sin depender de un modelo externo. Este nodo permite dibujar una forma poligonal a mano: en el Inspector, dentro de la propiedad **Polygon**, se van agregando puntos (vértices) que definen el contorno de la figura. Es útil para prototipar rápido o crear elementos simples del nivel.

![Formas en Godot](../images/img-clase6/image11.png)

## Combinando formas CSG: el CSGBox3D como base

Para empezar con combinaciones simples, se puede agregar un `CSGBox3D`. Este nodo puede funcionar como base para una pared, un bloque o una parte del escenario, ya que se puede modificar su forma desde el Inspector. También se puede ajustar:

- Tamaño.
- Posición.
- Rotación.
- Escala.
- Material.

![CSGBox3D recién agregado y ya agrandado como pared](../images/img-clase6/image13.png)
_Un CSGBox3D recién creado, visto en el árbol de nodos y en el viewport. Abajo: el mismo cubo agrandado hasta formar una pared, con sus puntos de edición visibles._
