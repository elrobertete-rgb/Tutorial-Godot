# Animación, movimiento, partículas y audio

## Animación y esqueletos

### AnimationPlayer

`AnimationPlayer` sirve para crear y reproducir animaciones dentro de una escena.

![Una caja animada con keyframes de posición, escala y color, con su línea de tiempo](../images/Imagenes-SistemaNodos/animation-player.gif)

Este nodo es muy útil para animar personajes, objetos, interfaces, cámaras o cualquier propiedad de otros nodos, como posición, rotación, escala, color o visibilidad.

Las animaciones creadas se guardan en bibliotecas de animaciones (**Animation Libraries**) dentro del nodo, y se crean mediante keyframes, facilitando cambios visuales o de comportamiento a lo largo del tiempo. Algunas propiedades fundamentales de este nodo son `autoplay`, que elige la animación que arranca sola al empezar la escena, `current_animation`, que indica cuál se está reproduciendo, y `speed_scale`, que cambia la velocidad. También posee funciones como `play()`, `stop()` y `pause()`, utilizadas para controlar la reproducción.

### AnimationTree

`AnimationTree` sirve para controlar y combinar animaciones de forma más avanzada dentro de una escena.

Este nodo es muy útil para crear personajes con varios estados de animación, como caminar, correr, saltar, atacar o estar quieto, permitiendo cambiar entre animaciones de manera más fluida.

Algunas propiedades fundamentales de este nodo son `tree_root`, donde se define la estructura del árbol de animaciones, y `active`, utilizada para activar o desactivar su funcionamiento. También suele trabajar junto con `AnimationPlayer` para reutilizar animaciones ya creadas y mezclarlas mediante estados, transiciones o BlendSpaces.

### Skeleton2D / Skeleton3D

`Skeleton` sirve para crear y controlar estructuras de huesos, ya sea en 2D con `Skeleton2D` o en 3D con `Skeleton3D`.

Este nodo es muy útil para animar personajes, criaturas u objetos articulados, permitiendo mover distintas partes del modelo sin tener que animar cada imagen o malla por separado.

Algunas propiedades fundamentales de este nodo están relacionadas con los huesos y su jerarquía, permitiendo organizar partes como brazos, piernas, cabeza o torso. También suele utilizarse junto con `AnimationPlayer` o `AnimationTree` para crear animaciones más complejas y reutilizables.

### Bone2D

`Bone2D` sirve para crear huesos dentro de una estructura de animación 2D.

![Un brazo de tres Bone2D dentro de un Skeleton2D que se mueve hueso por hueso](../images/Imagenes-SistemaNodos/bone-2d.gif)

Este nodo es muy útil para animar personajes, criaturas u objetos articulados, permitiendo mover partes específicas como brazos, piernas, cabeza o cola sin tener que cambiar cada sprite manualmente.

Algunas propiedades fundamentales de este nodo están relacionadas con su posición, rotación y jerarquía dentro del esqueleto. También suele utilizarse junto con `Skeleton2D`, `AnimationPlayer` o `Polygon2D` para crear animaciones más fluidas y reutilizables.

**Para practicarlo:** [Animación en Godot](../clase-15-animacion/introduccion.md) y [Skeletons, Kinematics y Ragdolls](../clase-22-skeletons-kinematics/skeletons-kinematics-ragdolls.md).

## Paths y movimiento

### Path2D / Path3D

`Path` sirve para definir una trayectoria o recorrido dentro de una escena, ya sea en 2D con `Path2D` o en 3D con `Path3D`.

Este nodo es muy útil para crear movimientos guiados, rutas de enemigos, plataformas móviles, cámaras sobre rieles o recorridos automáticos dentro del juego.

Algunas propiedades fundamentales de este nodo están relacionadas con la curva del recorrido, que permite definir los puntos y la forma del camino. También suele utilizarse junto con `PathFollow2D` o `PathFollow3D`, que permiten mover objetos siguiendo la trayectoria creada.

### PathFollow2D / PathFollow3D

`PathFollow` sirve para mover o ubicar objetos siguiendo una trayectoria definida por un `Path`, ya sea en 2D con `PathFollow2D` o en 3D con `PathFollow3D`.

![Un personaje con PathFollow2D recorre la curva de un Path2D](../images/Imagenes-SistemaNodos/path-follow.gif)

Este nodo es muy útil para crear enemigos que siguen una ruta, plataformas móviles, cámaras sobre rieles, objetos decorativos en movimiento o recorridos automáticos dentro del juego.

Algunas propiedades fundamentales de este nodo son `progress`, que permite definir la posición actual dentro del recorrido, y `loop`, utilizada para decidir si el objeto vuelve al inicio al llegar al final del camino. También puede contener otros nodos como personajes, cámaras u objetos visuales para que se desplacen siguiendo la trayectoria.

## Partículas y efectos

### GPUParticles / CPUParticles

`GPUParticles` sirve para generar y controlar partículas mediante la utilización de la GPU, ya sea en 2D con `GPUParticles2D` o en 3D con `GPUParticles3D`.

![Fuego, chispas y lluvia hechos con GPUParticles2D](../images/Imagenes-SistemaNodos/particulas.gif)

Este nodo es muy útil para crear efectos visuales como fuego, humo, explosiones, lluvia, magia o chispas, permitiendo mostrar una gran cantidad de partículas con un buen rendimiento. También existe la versión `CPUParticles`, que realiza el procesamiento mediante el CPU en lugar de la GPU.

Algunas propiedades fundamentales de este nodo son `amount`, que define la cantidad de partículas generadas, y `lifetime`, utilizada para controlar cuánto tiempo permanece visible cada partícula. Para que `GPUParticles` muestre algo, necesita un `ParticleProcessMaterial` en `process_material`: ahí se configuran la velocidad, la dirección, la gravedad y el color de las partículas.

**Para practicarlo:** [Partículas en Godot](../clase-9-particulas-godot/introduccion.md).

## Audio

### AudioStreamPlayer

`AudioStreamPlayer` sirve para reproducir sonidos o música dentro de una escena.

Este nodo es muy útil para agregar efectos de sonido, música de fondo, sonidos de botones, pasos, disparos o cualquier audio que forme parte del juego.

Algunas propiedades fundamentales de este nodo son `stream`, que permite asignar el archivo de audio a reproducir, y `volume_db`, utilizada para controlar el volumen del sonido. También posee funciones como `play()` y `stop()`, que permiten iniciar o detener la reproducción del audio.

### AudioStreamPlayer2D / AudioStreamPlayer3D

`AudioStreamPlayer2D` y `AudioStreamPlayer3D` sirven para reproducir sonidos desde una posición específica de la escena, ya sea en 2D o en 3D.

Este nodo es muy útil para crear sonidos posicionales, como pasos, disparos, explosiones, vehículos o efectos ambientales, permitiendo que el volumen y la percepción del sonido cambien según la distancia del jugador.

Algunas propiedades fundamentales de este nodo son `stream`, que permite asignar el archivo de audio a reproducir, y `volume_db`, utilizada para controlar el volumen del sonido. También posee `max_distance`, la distancia a partir de la cual el sonido deja de escucharse, y otras propiedades de atenuación para generar un efecto más realista dentro de la escena.

### AudioListener2D / AudioListener3D

`AudioListener` sirve para definir desde qué posición se escucha el audio dentro de una escena, ya sea en 2D con `AudioListener2D` o en 3D con `AudioListener3D`.

Este nodo es muy útil para hacer que los sonidos posicionales se perciban según la ubicación del jugador o de algún objeto específico dentro del juego. Si la escena no tiene ninguno, el sonido se escucha desde la cámara activa.

Para que un `AudioListener` funcione, hay que activarlo con `make_current()`. A partir de ahí, determina cómo se escuchan los sonidos generados por nodos como `AudioStreamPlayer2D` o `AudioStreamPlayer3D` según la distancia y dirección respecto al oyente.

**Para practicarlo:** [Audio](../clase-23-audio/audio.md) y [Bus de audio, Efectos sonoros y Atenuación en Godot](../clase-24-bus-audio/bus-audio.md).
