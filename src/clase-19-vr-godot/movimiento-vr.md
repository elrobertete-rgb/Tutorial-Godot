# Movimiento en VR

Para agregar movimiento o locomoción, vamos a seguir usando Godot XR Tools. Tenemos tres principales formas de movernos.

El primero es el **movimiento directo**, que nos permite desplazarnos continuamente a través del mundo virtual utilizando el joystick del control físico, simulando el movimiento clásico de los videojuegos tradicionales.

El segundo es **giro o turn** y complementa al movimiento directo permitiendo rotar la orientación de la cámara con el joystick. Por defecto utiliza un sistema de giro por intervalos (snap turn) para reducir el mareo, aunque también puede configurarse en modo fluido.

En tercer lugar, la **teletransportación**, siendo una alternativa más cómoda para evitar el mareo por movimiento. Presionás el input correspondiente, apuntás con el mando hacia el lugar de destino en el suelo y, al soltarlo, te movés instantáneamente a ese lugar, pudiendo ajustar además la dirección final con el joystick.

Todas estas mecánicas se agregan igual: en `player.tscn` seleccionás el nodo indicado, apretás **Ctrl + Shift + A** (instanciar escena hija) y elegís la escena de XR Tools.

## Movimiento Directo

Seleccioná `LeftPhysicsHand` y agregá `movement_direct.tscn`.

![Instanciar movement_direct en la mano](../images/img-claseVR/67-movement-direct-instanciar-mano.png)

Vas a ver que aparece solo el nodo **PlayerBody**.

![Nodo PlayerBody](../images/img-claseVR/68-player-body-nodo.png)

El **Player Body** en Godot XR Tools es un nodo que proporciona al jugador una forma física (una cápsula de colisión) en el entorno de realidad virtual.

Este componente sigue la posición de la cabeza del usuario (cámara), detecta si el personaje está en el aire o en el suelo y maneja las colisiones con el mundo virtual.

Es el motor central que interactúa con los módulos de movimiento. Si el usuario camina físicamente o usa joysticks para teletransportarse o moverse, este nodo procesa esas acciones y actualiza el origen del espacio XR para evitar que el jugador atraviese objetos sólidos como paredes o caiga por el escenario.

Si seleccionás el nodo de movimiento, dos propiedades importantes son **"Max Speed"** para regular la velocidad máxima, y **"Strafe"**.

"Strafe" es para que puedas moverte también de izquierda a derecha, y no solamente hacia donde estés mirando. En este ejemplo queda activada, pero es opcional.

![Max Speed y Strafe](../images/img-claseVR/69-max-speed-strafe-propiedades.png)

**En el simulador:** WASD.

![Movimiento Directo Simulador](../images/img-claseVR/mov-directo-wasd.gif)

## Giro o Turn

Seleccioná `RightPhysicsHand` y agregá `movement_turn.tscn`.

![Instanciar movement_turn en la mano derecha](../images/img-claseVR/70-movement-turn-mano-derecha.png)

Podés ajustar parámetros como el ángulo de rotación por cada giro, así como el tiempo mínimo o retraso entre giros.

También podés cambiar el modo de giro, pero es **altamente recomendado** dejarlo por defecto, donde se generan giros "bruscos" en vez de giros suaves porque es una técnica comprobada para reducir el mareo o "motion sickness".

![Turn Mode y parámetros](../images/img-claseVR/71-turn-mode-parametros.png)

**En el simulador:** flechas izquierda y derecha.

![Movimiento Giro Simulador](../images/img-claseVR/mov-giro-flechas.gif)

## Teletransportación

Seleccioná `LeftPhysicsHand` y agregá `function_teleport.tscn`.

![Agregar function_teleport a cualquier mano](../images/img-claseVR/72-function-teleport-cualquier-mano.png)

Cada vez que apretemos el trigger, aparecerá esta cápsula azul.

Soltá el trigger para teletransportarte hacia donde apuntes.

![Cápsula azul de teletransportación](../images/img-claseVR/73-teletransportacion-capsula-azul.png)

**En el simulador:** apretá **Q** (control izquierdo), mantené el clic izquierdo (gatillo), apuntá con el mouse y soltá.

![Movimiento Teletransportacion Simulador](../images/img-claseVR/mov-teletransportacion.gif)

## Funciones de movimiento adicionales

Godot XR Tools viene con varias mecánicas de movimiento más, además de las ya vistas, aunque las anteriores se consideran las indispensables que deben estar presentes en cualquier videojuego VR.

Tenemos más opciones como saltar, agacharse, trepar, volar, deslizarse, entre otras.

Vamos a ver cómo saltar, cómo agacharse y cómo trepar.

### Saltar

Seleccioná `RightPhysicsHand` y agregá `movement_jump.tscn`.

![Instanciar movement_jump](../images/img-claseVR/74-movement-jump-agregar-mano.png)

Entre sus propiedades, vas a ver el botón que acciona el salto (**Jump Button Action**). Por defecto, es el trigger (`trigger_click`), pero esto resulta incómodo para la mayoría de jugadores.

Andá al Action Map que vimos anteriormente, y elegí alguna acción del action set por defecto que nos creó Godot. Tenés que usar el nombre interno de la acción que elijas.

En este caso usamos `ax_button`, y como el salto está en el control derecho, eso sería el botón "A" del controlador derecho del Meta Quest.

Como era antes:
![Jump Button Antes](../images/img-claseVR/146-jump-button-antes.png)

Como es ahora:
![Jump Button Despues](../images/img-claseVR/145-jump-button-despues.png)

Seleccioná el PlayerBody, y en la sección de físicas, seleccioná el control de suelo (**Ground Control**) que quieras.

Se recomienda "Always", para que siempre puedas controlar el movimiento incluso en el aire.

![Jump Velocity y Ground Control](../images/img-claseVR/77-jump-velocity-ground-control.png)

En esa misma sección, en **Physics**, creá un **New XRToolsPhysicsSettings**, hacé clic sobre él y subí **Jump Velocity** para saltar más alto. En el ejemplo queda en 5.

![Physics settings del PlayerBody](../images/img-claseVR/76-playerbody-physics-settings.png)

**En el simulador:** apretá **E** (control derecho) y la tecla **2** (`ax_button`). Soltá primero el **2** y después la **E**: si soltás la E antes, el botón queda trabado y el personaje no para de saltar. Para destrabarlo, mantené E y volvé a apretar y soltar el 2.

![Movimiento Saltar Simulador](../images/img-claseVR/mov-saltar-e2.gif)

### Agacharse

Seleccioná `RightPhysicsHand` y agregá `movement_crouch.tscn`.

![Instanciar movement_crouch](../images/img-claseVR/78-movement-crouch-agregar-mano.png)

En sus propiedades, le asignamos `by_button`, por lo que nos agachamos con "B" del control derecho.

También podés modificar el tipo de agache, si mantener el botón o apretarlo una sola vez.

Acá lo dejamos por defecto, que es manteniendo el botón.

![Crouch Button Action y Crouch Type](../images/img-claseVR/79-crouch-button-action-propiedades.png)

**En el simulador:** apretá **E** y mantené la tecla **1** (`by_button`).

![Movimiento Agacharse Simulador](../images/img-claseVR/mov-agacharse.gif)

### Escalar o Trepar

Primero creamos el objeto del que nos vamos a agarrar:

1. **Scene → New Inherited Scene** y elegimos `res://addons/godot-xr-tools/objects/climbable.tscn`.

![Crear nueva escena heredada](../images/img-claseVR/80-crear-nueva-escena-heredada.png)

![Ruta de la carpeta climbable](../images/img-claseVR/81-carpeta-climbable-ruta.png)

2. Al `MeshInstance3D` le damos un **BoxMesh** de 0.2 × 0.1 × 0.1 (y una textura, si querés).

![Mesh del climbable](../images/img-claseVR/82-collisionshape-fuerzas-torque.png)

3. Al `CollisionShape3D` le damos un **BoxShape3D** del mismo tamaño, y guardamos la escena como `res://scenes/climbable.tscn`.

![BoxShape del CollisionShape](../images/img-claseVR/83-nueva-fuerza-torque-nivel.png)

Después, en `player.tscn`, seleccionamos **XROrigin3D** y agregamos `movement_climb.tscn`.

![Instanciar movement_climb](../images/img-claseVR/84-movement-climb-instanciar.png)

> **Error común:** si el nodo MovementClimb muestra una advertencia, es porque falta `function_pickup.tscn` en **cada** mano. Agregalo a `LeftPhysicsHand` y a `RightPhysicsHand`: es la función que nos permite agarrar cosas, y la vamos a usar también más adelante.

![Agregar function_pickup en ambas manos](../images/img-claseVR/85-function-pickup-ambas-manos.png)

**_Propiedades de MovementClimb_**

- **Forward Push:** La fuerza con la que el juego empuja al jugador hacia atrás (lejos del objeto) al soltarse.
- **Fling Multiplier:** El multiplicador de tu velocidad al soltarte. Sirve para impulsarte o salir volando con fuerza de una pared.
- **Velocity Averages:** El número de muestras de velocidad que toma el juego para calcular tu impulso final al soltarte. A mayor número, más suave y preciso es el lanzamiento.

![Propiedades de MovementClimb](../images/img-claseVR/86-movementclimb-propiedades.png)

**_Ejemplo de pared para escalar_**

En `main.tscn` vamos a armar una pared con agarres, igual que armamos el suelo:

1. Dentro de `Environment`, agregá un `StaticBody3D` llamado **Wall**, con un `CollisionShape3D` y un `MeshInstance3D` como hijos.
2. **Forma:** seleccioná el `MeshInstance3D`, en **Mesh** elegí **New BoxMesh**, hacé clic sobre él y en **Size** poné x = 2, y = 4, z = 0.2 (2 m de ancho, 4 m de alto y 20 cm de espesor).
3. **Colisión:** seleccioná el `CollisionShape3D`, en **Shape** elegí **New BoxShape3D** y dale el mismo **Size** (2, 4, 0.2).
4. **Posición:** seleccioná **Wall** y en **Transform → Position** poné x = 0, y = 2, z = -3. Así queda apoyada en el suelo (mide 4 m y Godot la ubica desde su centro) y 3 m delante del jugador.
5. **Agarres:** dentro de Wall, agregá un `Node3D` llamado **Climbables** y arrastrá ahí varias instancias de `climbable.tscn`. Con la herramienta de mover, acomodalos sobre la cara de la pared que mira al jugador, como en la imagen: en dos columnas y en zigzag, de abajo hacia arriba. Para no arrastrarlos uno por uno, seleccioná uno (o varios con **Shift + clic**) y apretá **Ctrl + D** para duplicarlo.

![CollisionShape climbable con Shift+Click](../images/img-claseVR/87-collisionshape-climbable-shift-click.png)

**En el simulador:** acercá una mano a un climbable y mantené el clic derecho (grip) para agarrarte.
