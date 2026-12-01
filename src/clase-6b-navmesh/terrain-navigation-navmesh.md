# Terrain3D, Navigation y Navmesh

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Usar la extensión Terrain3D para crear terrenos.
> - Configurar `NavigationRegion3D` y `NavigationMesh`.
> - Mover objetos y bots con `NavigationAgent3D` evitando obstáculos.
>
> **Requisitos previos:** haber visto [Geometría avanzada](../clase-6a-geometria-avanzada/geometria-avanzada-csg.md) y GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)).

## Terrain3D

Existe una extensión (addon) para Godot llamada **Terrain3D**. Esta extensión permite trabajar con terrenos dentro del motor, y es útil cuando queremos crear mapas con montañas, desniveles o zonas irregulares. Con ella podemos:

- Pintar el terreno.
- Modificar su elevación.
- Crear superficies más naturales.
- Construir escenarios con relieve.

![Editor de terreno de Terrain3D](../images/img-clase6/image24.png)

**Si Terrain3D no está actualizado para tu versión de Godot**

Al momento de escribir esta guía se toma como base Godot 4.8, y las compilaciones oficiales de Terrain3D (disponibles en la Asset Store) dan soporte a Godot 4.4, 4.5, 4.6. Godot 4.8, al ser una versión más nueva (con cambios internos frecuentes en su API y en el renderizado), suele tardar en tener soporte oficial del addon hasta que esa versión de Godot se estabiliza del todo. Si intentás activar Terrain3D en una versión de Godot que todavía no soporta, el motor va a bloquear la extensión o va a fallar al iniciar, porque la arquitectura interna no coincide.

Si tu versión de Godot no está soportada todavía, se puede usar una alternativa compatible, como **TerraBrush**.

![TerraBrush pintando terreno](../images/img-clase6/image28.gif)

## ¿Qué es un Navmesh y qué es un agente?

Antes de tocar los nodos de Godot, conviene entender los dos conceptos clave detrás de la navegación:

Un **Navmesh** ("malla de navegación") es una estructura de datos compuesta por polígonos, cuyo objetivo es ayudar a que los agentes encuentren caminos dentro de un espacio. Es, básicamente, el "mapa" de por dónde sí se puede caminar dentro del escenario.

Un **agente** es una entidad que percibe datos del entorno, los procesa y actúa en consecuencia, usando el Navmesh para calcular su camino. En videojuegos, un agente puede ser un enemigo, un NPC, un bot, o cualquier personaje controlado por inteligencia artificial.

El Navmesh se usa mucho en inteligencia artificial para videojuegos, aunque la conducta de un agente no siempre tiene que ser óptima: muchas veces alcanza con que el movimiento parezca natural y funcione bien dentro del juego, sin que sea matemáticamente el camino más corto.

En Godot, el Navmesh no se dibuja a mano: se genera automáticamente a partir de la geometría del escenario, usando dos nodos/recursos: `NavigationRegion3D` y `NavigationMesh`.

## Preparar el escenario para la navegación

Godot tiene buenas opciones para generar escenarios navegables, pero antes de crear el Navmesh necesitamos un escenario con elementos como pisos, paredes, puertas, obstáculos y caminos.

![Escenario navegable con pilares](../images/img-clase6/image29.png)
![Escenario visto desde otro ángulo](../images/img-clase6/image30.png)
_Ejemplo de escenario navegable: pilares y paredes bajas forman un pequeño laberinto sobre un piso, con esferas marcando puntos de referencia._

Una vez que el escenario está completo, podemos preparar la navegación. El jugador puede estar formado por:

- `CharacterBody3D`.
- `CollisionShape3D`.
- Cámara.
- Un script de movimiento e input (como el `ControlJugador` que armamos en el capítulo de mecánica en primera persona).

## NavigationRegion3D

Para crear el Navmesh, agregamos un nodo `NavigationRegion3D` a la escena. Este nodo define una región de navegación: dentro de ella, Godot puede generar automáticamente una superficie navegable a partir de la geometría que tenga adentro (piso, paredes, obstáculos, etc.).

![Nodos de navegación disponibles](../images/img-clase6/image31.png)
![NavigationRegion3D con Environment anidado](../images/img-clase6/image32.png)
_La geometría del escenario (piso, paredes, pilares) va anidada como hijos de un nodo `Environment`, y ese `Environment` a su vez es hijo del `NavigationRegion3D`. Godot usa todo lo que esté dentro de esa región para calcular el Navmesh._

## NavigationMesh

Una vez agregado el `NavigationRegion3D`, seleccionamos el nodo en el Inspector y creamos el recurso `NavigationMesh`. Este recurso es la configuración que le dice a Godot **cómo** calcular el Navmesh. Tiene algunas propiedades clave:

- **Radius:** define el tamaño (radio) del personaje que va a navegar. Es importante porque determina cuánto espacio necesita para moverse sin quedar atascado; si el personaje se traba en las paredes, conviene aumentar este valor.
- **Cell Size:** define la precisión de la navegación. Celdas más chicas dan mayor precisión pero cuestan más rendimiento; también se puede ajustar de forma global desde `Project Settings → navigation/3d/default_cell_size`. Hay que buscar un equilibrio entre precisión y rendimiento.
- **Geometry / Parsed Geometry Type:** define qué geometría se usa para generar el Navmesh. `Mesh Instances` (por defecto) usa la malla visible de los objetos; `Static Colliders` es más preciso y eficiente, y se recomienda para escenas grandes o cuando se necesita recalcular el Navmesh en tiempo real (rebake), porque da mejor rendimiento y más control usando las capas de colisión.

Con estas propiedades configuradas, presionamos **Bake Navmesh**. Esto le pide a Godot que recorra la geometría del escenario y genere el mallado navegable: una superficie resaltada sobre el piso y los obstáculos que indica por dónde pueden caminar los agentes.

![Resultado del Bake Navmesh](../images/img-clase6/image34.png)
