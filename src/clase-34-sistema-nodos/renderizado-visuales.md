# Visuales: renderizado, mapas, cámaras e iluminación

## Renderizado y visuales

### Sprite2D / Sprite3D

`Sprite2D` es el nodo más simple para mostrar una imagen, ya sea en 2D con `Sprite2D` o dentro de un mundo 3D con `Sprite3D`.

![Sprite2D con texture, con flip_h y con un cuadro elegido de una hoja de sprites](../images/Imagenes-SistemaNodos/sprite-2d.png)

Este nodo es muy útil para personajes, objetos, fondos, monedas o cualquier elemento que se represente con una sola imagen.

Algunas propiedades fundamentales de este nodo son `texture`, que permite asignar la imagen a mostrar, y `flip_h`, que la da vuelta horizontalmente, por ejemplo para que el personaje mire hacia el otro lado. También posee `hframes` y `vframes`, que dividen la imagen en cuadros cuando es una hoja de sprites, y `frame`, que elige cuál de esos cuadros se muestra.

### AnimatedSprite

`AnimatedSprite` sirve para reproducir animaciones mediante múltiples imágenes o sprites, ya sea en 2D con `AnimatedSprite2D` o en 3D con `AnimatedSprite3D`.

![Cuatro personajes con AnimatedSprite2D reproduciendo la animación de caminar](../images/Imagenes-SistemaNodos/animated-sprite.gif)

Este nodo es muy útil para crear personajes animados, enemigos, efectos visuales y objetos interactivos que necesiten mostrar distintos movimientos o estados dentro del juego.

Algunas propiedades fundamentales de este nodo son `animation`, que permite seleccionar la animación a reproducir, y `sprite_frames`, donde se almacenan todas las imágenes y animaciones del objeto. También posee funciones como `play()` y `stop()` para iniciar o detener las animaciones.

### MeshInstance3D

`MeshInstance3D` sirve para mostrar modelos y objetos visuales en 3D mediante el uso de meshes o mallas.

![Las mallas primitivas de Godot mostradas con MeshInstance3D](../images/Imagenes-SistemaNodos/mesh-instance-3d.png)

Este nodo es muy útil para crear escenarios, personajes, estructuras y distintos objetos visibles dentro de un entorno 3D.

Algunas propiedades fundamentales de este nodo son `mesh`, que permite asignar el modelo 3D que se mostrará en la escena, y `material_override`, utilizada para cambiar el material o apariencia visual del objeto. También puede trabajar junto con nodos de colisión y físicas para generar objetos interactivos dentro del juego.

### MeshInstance2D

`MeshInstance2D` sirve para mostrar meshes o mallas dentro de una escena 2D.

Este nodo es muy útil para representar figuras geométricas, objetos personalizados o elementos visuales complejos que necesiten renderizarse mediante meshes en lugar de sprites tradicionales.

Algunas propiedades fundamentales de este nodo son `mesh`, que permite asignar la malla que se mostrará, y las propiedades de transformación como posición, escala y rotación. También puede combinarse con materiales y texturas para modificar la apariencia visual del objeto.

### Polygon2D

`Polygon2D` sirve para dibujar formas personalizadas dentro de una escena 2D.

![Tres Polygon2D: una estrella con sus puntos marcados, una forma de color y un hexágono con textura](../images/Imagenes-SistemaNodos/polygon-2d.png)

Este nodo es muy útil para crear figuras, terrenos, sombras, zonas visuales, decoraciones u objetos con formas irregulares sin depender únicamente de sprites.

Algunas propiedades fundamentales de este nodo son `polygon`, que permite definir los puntos que forman la figura, y `color`, utilizada para modificar el color del polígono. También puede utilizar texturas para darle una apariencia visual más detallada.

### Line2D

`Line2D` sirve para dibujar líneas dentro de una escena 2D.

![Tres Line2D con distinto grosor, extremos redondeados y degradado](../images/Imagenes-SistemaNodos/line-2d.png)

Este nodo es muy útil para crear trayectorias, rayos láser, caminos, efectos visuales, límites, conexiones entre puntos o indicadores dentro del juego.

Algunas propiedades fundamentales de este nodo son `points`, que permite definir los puntos por donde pasa la línea, y `width`, utilizada para controlar el grosor. También posee propiedades para modificar el color, la textura y la forma de los extremos de la línea.

### TextureRect

`TextureRect` sirve para mostrar imágenes dentro de una interfaz.

![La misma imagen en un TextureRect con los modos Scale, Tile, Keep Centered y Keep Aspect Centered](../images/Imagenes-SistemaNodos/texture-rect.png)

Este nodo es muy útil para agregar íconos, fondos, retratos de personajes, imágenes de inventario, logos o elementos visuales dentro de menús y pantallas del juego.

Algunas propiedades fundamentales de este nodo son `texture`, que permite asignar la imagen que se mostrará, y `stretch_mode`, utilizada para definir cómo se adapta la imagen al tamaño del recuadro. También puede combinarse con otros nodos de interfaz para crear menús más completos y visuales.

### ColorRect

`ColorRect` sirve para mostrar un rectángulo de color dentro de una interfaz o escena 2D.

![Un ColorRect negro que cubre la pantalla y vuelve a desaparecer](../images/Imagenes-SistemaNodos/color-rect.gif)

Este nodo es muy útil para crear fondos, transiciones, overlays, pantallas de daño, efectos visuales o separadores dentro de la interfaz del juego.

Algunas propiedades fundamentales de este nodo son `color`, que permite definir el color y transparencia del rectángulo, y las propiedades de tamaño y posición para ajustar el área que ocupa en pantalla. También puede combinarse con animaciones y efectos visuales para generar transiciones o cambios de pantalla.

### VideoStreamPlayer

`VideoStreamPlayer` sirve para reproducir videos dentro de una interfaz o escena.

Este nodo es muy útil para mostrar cinemáticas, introducciones, pantallas de carga animadas, tutoriales en video o contenido visual dentro del juego. Godot solo reproduce videos en formato `.ogv` (Ogg Theora), así que otros formatos, como `.mp4`, hay que convertirlos antes.

Algunas propiedades fundamentales de este nodo son `stream`, que permite asignar el archivo de video a reproducir, y `volume_db`, utilizada para controlar el sonido del video. También posee funciones como `play()` y `stop()`, y la propiedad `paused`, que permiten controlar la reproducción.

### CSGBox3D

`CSGBox3D` sirve para crear una caja o cubo 3D directamente dentro de una escena.

![Dos CSGBox3D unidos y una pared con una puerta recortada por resta](../images/Imagenes-SistemaNodos/csg-box.png)

Este nodo es muy útil para prototipar niveles, crear paredes, pisos, plataformas, bloques, habitaciones u objetos simples sin necesidad de importar modelos externos.

Algunas propiedades fundamentales de este nodo son `size`, que permite definir el tamaño de la caja, y `operation`, utilizada para combinar, unir o recortar formas con otros nodos CSG. También puede generar colisiones con `use_collision` para que los personajes y objetos físicos interactúen con la forma creada.

**Para practicarlo:** [Geometría avanzada](../clase-6a-geometria-avanzada/geometria-avanzada-csg.md).

## Escenarios y mapas

### TileMapLayer

`TileMapLayer` sirve para crear escenarios 2D pintando tiles, o bloques repetibles, sobre una grilla. Cada `TileMapLayer` es una capa del mapa: para tener suelo, paredes y decoración por separado, se agrega un `TileMapLayer` para cada una.

![Un nivel con un TileMapLayer para el suelo y otro para la decoración](../images/Imagenes-SistemaNodos/tilemap-layer.png)

Este nodo es muy útil para desarrollar niveles de manera rápida y organizada, permitiendo construir pisos, paredes, plataformas y distintos elementos del entorno, y para modificar, ocultar o controlar partes específicas del mapa sin tocar el resto.

Algunas propiedades fundamentales de este nodo son `tile_set`, que permite asignar la colección de tiles a utilizar, y las herramientas de pintado, que permiten colocar tiles dentro de la grilla. También permite agregar colisiones a los tiles para que los personajes y objetos puedan interactuar correctamente con el entorno.

### TileMap (obsoleto)

`TileMap` era el nodo que se usaba antes para lo mismo, con todas las capas dentro de un único nodo. Desde Godot 4.3 está obsoleto: aparece tachado en el editor y se reemplaza por varios `TileMapLayer`. Todavía puede aparecer en proyectos viejos.

### GridMap

`GridMap` sirve para crear escenarios 3D mediante una grilla y bloques repetibles.

![Un escenario 3D armado con bloques de un GridMap](../images/Imagenes-SistemaNodos/gridmap.png)

Este nodo es muy útil para construir mapas, pisos, paredes, estructuras, mazmorras o niveles 3D de forma ordenada y modular, usando piezas previamente definidas.

Algunas propiedades fundamentales de este nodo son `mesh_library`, que permite asignar la colección de bloques o modelos 3D a utilizar, y las herramientas de pintado en grilla, que permiten colocar esos elementos dentro del escenario. También puede trabajar con colisiones para que los personajes y objetos interactúen correctamente con el mapa.

**Para practicarlo:** [Tilemaps](../clase-29-tilemaps/tilemaps.md).

## Cámaras y utilidades visuales

### Camera

`Camera` sirve para mostrar la visión del jugador dentro de una escena, ya sea en 2D con `Camera2D` o en 3D con `Camera3D`.

![Una Camera2D hija del personaje lo sigue mientras camina](../images/Imagenes-SistemaNodos/camera-2d.gif)

Este nodo es muy útil para seguir personajes, enfocar distintas partes del mapa o controlar la perspectiva desde la cual el jugador observa el juego.

Algunas propiedades fundamentales de este nodo son `zoom` en 2D, que permite acercar o alejar la vista, o `fov` en 3D, que define qué tan abierto es el ángulo de visión. Para que la cámara siga a un personaje, alcanza con ponerla como hija de él. En 2D, las propiedades `limit_left`, `limit_right`, `limit_top` y `limit_bottom` impiden que la cámara muestre más allá de los bordes del mapa.

### Marker2D / Marker3D

`Marker` sirve para marcar una posición específica dentro de una escena, ya sea en 2D con `Marker2D` o en 3D con `Marker3D`.

Este nodo es muy útil para definir puntos de aparición, posiciones de referencia, lugares donde instanciar objetos, ubicaciones de enemigos, proyectiles, cámaras o elementos del escenario.

Algunas propiedades fundamentales de este nodo son `position` o `global_position`, utilizadas para obtener o definir su ubicación dentro de la escena. También suele utilizarse como punto de referencia invisible durante la ejecución del juego.

### VisibleOnScreenNotifier2D / VisibleOnScreenNotifier3D

`VisibleOnScreenNotifier` sirve para detectar si un objeto está visible o no dentro de la pantalla, ya sea en 2D con `VisibleOnScreenNotifier2D` o en 3D con `VisibleOnScreenNotifier3D`.

Este nodo es muy útil para optimizar objetos, activar enemigos, eliminar proyectiles o pausar comportamientos cuando un elemento sale del área visible de la cámara.

Algunas propiedades fundamentales de este nodo son su área de detección, que define la zona que debe aparecer en pantalla para considerarse visible, y señales como `screen_entered` y `screen_exited`, utilizadas para detectar cuando el objeto entra o sale de la vista del jugador.

**Para practicarlo:** [Phantom Camera](../clase-20-camara/phantom-camera.md).

## Iluminación y ambiente

### WorldEnvironment

`WorldEnvironment` sirve para configurar el ambiente visual y efectos globales de una escena en 3D.

![La misma escena 3D sin WorldEnvironment y con cielo, niebla y glow](../images/Imagenes-SistemaNodos/world-environment.png)

Este nodo es muy útil para controlar elementos como la iluminación ambiental, niebla, cielo, reflejos y efectos de postprocesado, ayudando a mejorar la apariencia visual del juego.

Algunas propiedades fundamentales de este nodo son `environment`, que permite asignar y configurar los efectos visuales globales, y las opciones de iluminación y cielo, utilizadas para modificar la atmósfera de la escena. También permite agregar efectos como bloom, niebla y ajuste de color para lograr escenarios más realistas o estilizados.

### DirectionalLight2D / DirectionalLight3D

`DirectionalLight` sirve para generar una luz direccional dentro de una escena, ya sea en 2D con `DirectionalLight2D` o en 3D con `DirectionalLight3D`.

![Columnas iluminadas por una DirectionalLight3D, con sombras paralelas](../images/Imagenes-SistemaNodos/directional-light.png)

Este nodo es muy útil para simular fuentes de luz lejanas, como el sol o la luna, iluminando la escena desde una dirección determinada.

Algunas propiedades fundamentales de este nodo son la intensidad y el color de la luz: `energy` y `color` en 2D, y `light_energy` y `light_color` en 3D. En el caso de `DirectionalLight3D`, también puede proyectar sombras y afectar la iluminación global del entorno.

### PointLight2D / OmniLight3D

`PointLight2D` y `OmniLight3D` sirven para generar luz desde un punto específico, ya sea en 2D con `PointLight2D` o en 3D con `OmniLight3D`.

![Una PointLight2D en una escena 2D de noche y una OmniLight3D en una habitación oscura](../images/Imagenes-SistemaNodos/point-light.png)

Este nodo es muy útil para simular fuentes de luz cercanas, como antorchas, lámparas, explosiones, velas o efectos mágicos.

Algunas propiedades fundamentales de este nodo son la intensidad y el color de la luz, igual que en `DirectionalLight`. `PointLight2D` necesita una imagen en `texture`, que define la forma de la luz: sin textura, no ilumina. Su alcance se ajusta con `texture_scale`, y en `OmniLight3D` con `omni_range`.

### SpotLight3D

`SpotLight3D` sirve para generar una luz con forma de cono dentro de una escena 3D.

![Una SpotLight3D ilumina una esfera con un cono de luz](../images/Imagenes-SistemaNodos/spot-light.png)

Este nodo es muy útil para simular linternas, focos, faroles, luces de seguridad o cualquier fuente de luz que ilumine hacia una dirección específica.

Algunas propiedades fundamentales de este nodo son `light_energy`, que permite controlar la intensidad de la luz, y `light_color`, utilizada para modificar el color de la iluminación. También posee propiedades como `spot_angle` y `spot_range`, que permiten definir la apertura del cono de luz y la distancia que alcanza.

### CanvasModulate

`CanvasModulate` sirve para modificar el color general de todos los elementos 2D dentro de una escena.

![La misma escena 2D sin CanvasModulate y con CanvasModulate azul oscuro](../images/Imagenes-SistemaNodos/canvas-modulate.png)

Este nodo es muy útil para crear efectos de iluminación global, cambios de ambiente, escenas nocturnas, transiciones de color o modificaciones visuales generales en un nivel 2D.

Algunas propiedades fundamentales de este nodo son `color`, que permite definir el tono que afectará a toda la escena 2D. También suele utilizarse junto con luces 2D para crear ambientes más oscuros, iluminados o con una estética específica.

**Para practicarlo:** [Iluminación y Posprocesado](../clase-31-iluminacion-postprocesing/iluminacion-posprocesado.md).
