# Nodos base y estructura

## Node

`Node` es el nodo más básico de Godot: todos los demás nodos se construyen a partir de él. No tiene posición, rotación ni escala, así que no se puede ubicar en la pantalla.

Este nodo es muy útil para nodos que solo tienen lógica, como un administrador del juego, un contador de puntos o un nodo que agrupa a otros para mantener la escena ordenada.

## Node2D / Node3D

`Node2D` y `Node3D` son la versión de `Node` que sí tiene un lugar en el mundo, ya sea en 2D o en 3D. Son la raíz habitual de una escena 2D o 3D.

![Un Node2D padre gira y sus cuatro hijos giran con él](../images/Imagenes-SistemaNodos/node2d-hijos.gif)

Sin estos nodos, las escenas pierden propiedades fundamentales como `position`, `rotation` y `scale`, que son muy útiles para, entre otras cosas, realizar un personaje movible o ubicar un objeto, como una moneda, en algún punto del nivel. Los nodos hijos se mueven, rotan y escalan junto con su padre.

## CanvasLayer

`CanvasLayer` sirve para separar elementos visuales en distintas capas dentro de una escena.

![La cámara recorre el nivel y el HUD del CanvasLayer queda fijo en la pantalla](../images/Imagenes-SistemaNodos/canvas-layer.gif)

Este nodo es muy útil para crear interfaces, menús, barras de vida, puntuaciones o elementos que deben mostrarse por encima del juego sin verse afectados por la cámara principal.

Algunas propiedades fundamentales de este nodo son `layer`, que permite definir el orden de visualización de la capa, y `visible`, utilizada para mostrar u ocultar sus elementos. También permite mantener elementos de la interfaz fijos en pantalla aunque el jugador o la cámara se muevan.

## Control

`Control` es el nodo base de todos los elementos de interfaz.

Este nodo es muy útil para desarrollar menús, botones, barras de vida, paneles, textos, inventarios o cualquier elemento visual que forme parte de la interfaz del jugador.

Algunas propiedades fundamentales de este nodo son `position` y `size`, utilizadas para definir la ubicación y el tamaño del elemento en pantalla. También posee propiedades de anclaje y márgenes, que permiten adaptar la interfaz a distintas resoluciones de pantalla.

## SubViewport

`SubViewport` sirve para renderizar una escena o contenido visual dentro de una textura separada.

![Un minimapa hecho con un SubViewport en la esquina de la pantalla](../images/Imagenes-SistemaNodos/subviewport.png)

Este nodo es muy útil para crear minimapas, cámaras secundarias, pantallas dentro del juego, interfaces avanzadas o efectos visuales que necesitan mostrar otra vista de la escena.

Algunas propiedades fundamentales de este nodo son `size`, que permite definir el tamaño del viewport, y `render_target_update_mode`, utilizada para controlar cuándo se actualiza el contenido renderizado. También puede combinarse con cámaras y texturas para mostrar una escena dentro de otra.

## CanvasGroup

`CanvasGroup` sirve para agrupar varios elementos visuales 2D y tratarlos como una sola unidad de dibujo.

![Tres círculos semitransparentes, sin CanvasGroup y con CanvasGroup](../images/Imagenes-SistemaNodos/canvas-group.png)

Este nodo es muy útil para aplicar efectos visuales, transparencias, materiales o modificaciones generales a varios sprites, textos u objetos 2D al mismo tiempo.

Algunas propiedades fundamentales de este nodo están relacionadas con el material, la visibilidad y el color del grupo. También permite que todos los elementos hijos se rendericen juntos, facilitando la creación de efectos visuales más uniformes dentro de una escena 2D.

## ResourcePreloader

`ResourcePreloader` sirve para cargar y guardar recursos dentro de una escena antes de que sean utilizados.

Este nodo es muy útil para tener preparados elementos como sonidos, imágenes, escenas, materiales o efectos, evitando tener que cargarlos en el momento exacto en que se necesitan.

Algunas propiedades fundamentales de este nodo están relacionadas con la lista de recursos precargados, donde se pueden agregar y nombrar distintos archivos para acceder a ellos fácilmente. También permite obtener esos recursos desde código cuando se necesitan, ayudando a organizar mejor los elementos usados por una escena.
