# Glued Camera

El modo Glued hace que la cámara quede pegada directamente al personaje. No está pensado para offset ni ajustes cómodos de encuadre. Sirve para mostrar un seguimiento rígido y directo.

## Creación de una Glued Camera

Dentro del nodo CamerasManager, agregar una nueva PhantomCamera2D y renombrarla como GluedPhantomCamera2D.

![Glued Camera](../images/Imagenes-PhantomCamera/GludCamera1.png)

Seleccionar GluedPhantomCamera2D y, en el Inspector, configurar:

- Priority: 0
- Follow Mode: Glued
- Follow Target: sin asignar
- Zoom: 2 / 2

Para probar esta cámara sola, cambiá temporalmente las prioridades y asigná Scorpion como Follow Target:

- SimplePhantomCamera2D → Priority: 0
- GluedPhantomCamera2D → Priority: 10

Al ejecutar el juego, la cámara quedará pegada directamente al personaje. Este modo no permite acomodar la vista con offset como en Simple, ya que su comportamiento consiste en seguir exactamente la posición del objetivo asignado.

![Glued Camera](../images/Imagenes-PhantomCamera/GludCamera2.png)

## Transición

**1. Crear la zona.** Para realizar la transición automática entre la cámara Simple y la cámara Glued, crear dentro del nodo CameraTriggers un Area2D llamado GluedTrigger. Dentro de este nodo, agregar un CollisionShape2D rectangular y colocarlo en la zona del mapa donde se quiere activar la cámara Glued.

![Glued Camera](../images/Imagenes-PhantomCamera/GludCamera5.png)

**2. Agregar el script.** Seleccioná `GluedTrigger`, hacé clic derecho → **Attach Script**, dejá **Inherits** en `Area2D`, poné un nombre (por ejemplo `glued_trigger.gd`) y tocá **Create**. Después, reemplazá el contenido del script por este código:

```gdscript
extends Area2D

@export var simple_camera: PhantomCamera2D
@export var glued_camera: PhantomCamera2D

func _on_body_entered(body):
    if body.name == "Scorpion":
        simple_camera.priority = 0
        glued_camera.priority = 10

func _on_body_exited(body):
    if body.name == "Scorpion":
        glued_camera.priority = 0
        simple_camera.priority = 10
```

**3. Conectar las señales.** Con el script ya agregado, seleccioná `GluedTrigger`, andá a la pestaña **Señales (Signals)** y conectá `body_entered` y `body_exited` al mismo `GluedTrigger`.

> **Importante:** primero el script y después las señales. Si conectás una señal a un nodo que no tiene script, Godot muestra el error _"Target method not found… attach a script to the target node"_.

![Glued Camera](../images/Imagenes-PhantomCamera/GludCamera3.png)

**4. Asignar las cámaras.** Finalmente, desde el Inspector del GluedTrigger, asignar las referencias correspondientes:

- simple_camera → SimplePhantomCamera2D
- glued_camera → GluedPhantomCamera2D

![Glued Camera](../images/Imagenes-PhantomCamera/GludCamera4.png)

De esta forma, cuando Scorpion entra en el área definida por el CollisionShape2D, la cámara Glued pasa a tener prioridad 10 y se vuelve la cámara activa. Cuando el jugador sale del área, la prioridad vuelve a la cámara Simple, generando una transición automática entre ambas cámaras gracias al sistema de prioridades de Phantom Camera.

![Glued Camera](../images/Imagenes-PhantomCamera/GludCamera6.png)

![Glued Camera Transicion](../images/Imagenes-PhantomCamera/glued-camera-transicion.gif)
