# Framed Camera

El modo Framed usa una zona muerta o marco. Mientras el personaje se mueve dentro de ese marco, la cámara no se mueve. Cuando el personaje sale del marco, la cámara empieza a seguirlo. Esto hace que el movimiento sea más estable y menos molesto visualmente.

Para este ejemplo se parte de una cámara Simple ya creada y funcionando como cámara principal del juego. La idea es que el jugador use normalmente la cámara Simple, pero que al entrar en una zona específica del mapa se active una cámara Framed. Cuando el jugador salga de esa zona, se vuelve automáticamente a la cámara Simple.

![Framed Camera](../images/Imagenes-PhantomCamera/FramedCamera1.png)

## Creación de la Framed Camera

Dentro del nodo CamerasManager, crear una nueva PhantomCamera2D y renombrarla como FramedPhantomCamera2D. Luego, seleccionarla y configurar en el Inspector:

- Priority: 0
- Follow Mode: Framed
- Follow Target: sin asignar
- Zoom: 2.4 / 2.4

La prioridad queda en 0 porque esta cámara no debe iniciar activa. La cámara activa al principio seguirá siendo la SimplePhantomCamera2D, que debería tener una prioridad mayor, por ejemplo:

- SimplePhantomCamera2D → Priority: 10
- FramedPhantomCamera2D → Priority: 0

Aunque parezca que la cámara queda centrada sobre el personaje, esto es normal: Framed no es una cámara fija colocada en una parte del mapa, sino un comportamiento de cámara que sigue al personaje usando una zona muerta o marco.

![Framed Camera](../images/Imagenes-PhantomCamera/FramedCamera2.png)

Después, crear un nodo Area2D dentro de CameraTriggers y renombrarlo como `FramedTrigger`. Dentro de ese Area2D, agregar un nodo CollisionShape2D con forma rectangular. Ese rectángulo se debe mover y escalar hasta cubrir la zona del mapa donde se quiere activar la cámara Framed.

La estructura quedaría así:

![Framed Camera](../images/Imagenes-PhantomCamera/FramedCamera3.png)
![Framed Camera](../images/Imagenes-PhantomCamera/FramedCamera4.png)
![Framed Camera](../images/Imagenes-PhantomCamera/FramedCamera5.png)

Luego seleccioná `FramedTrigger`, hacé clic derecho → **Attach Script**, dejá **Inherits** en `Area2D`, poné un nombre (por ejemplo `framed_trigger.gd`) y tocá **Create**. Después, reemplazá el contenido del script por este código:

```gdscript
extends Area2D

@export var simple_camera: PhantomCamera2D
@export var framed_camera: PhantomCamera2D

func _on_body_entered(body):
    if body.name == "Scorpion":
        simple_camera.priority = 0
        framed_camera.priority = 10

func _on_body_exited(body):
    if body.name == "Scorpion":
        framed_camera.priority = 0
        simple_camera.priority = 10
```

Con el script ya agregado, andá a la pestaña **Señales (Signals)** y conectá `body_entered` y `body_exited` al mismo `FramedTrigger` (como en Glued Camera).

![Framed Camera](../images/Imagenes-PhantomCamera/FramedCamera6.png)
![Framed Camera](../images/Imagenes-PhantomCamera/FramedCamera7.png)

Después de guardar el script, seleccionar FramedTrigger y, desde el Inspector, asignar las cámaras exportadas:

- simple_camera → SimplePhantomCamera2D
- framed_camera → FramedPhantomCamera2D

![Framed Camera](../images/Imagenes-PhantomCamera/FramedCamera8.png)

Al ejecutar el juego, la cámara Simple será la cámara normal. Cuando Scorpion entre en el área rectangular del FramedTrigger, la prioridad de FramedPhantomCamera2D subirá a 10 y pasará a ser la cámara activa. Cuando el personaje salga del área, la prioridad de FramedPhantomCamera2D volverá a 0 y la cámara Simple recuperará el control.

![Framed Camera Transicion](../images/Imagenes-PhantomCamera/framed-camera-transicion.gif)

El modo Framed se diferencia porque utiliza una zona muerta alrededor del personaje. Mientras el jugador se mueve dentro de ese marco, la cámara permanece más estable. Solo se desplaza cuando el personaje sale de esa zona. Esto evita que la cámara siga cada pequeño movimiento del jugador y genera una sensación más cómoda y controlada, especialmente en juegos de plataformas.
