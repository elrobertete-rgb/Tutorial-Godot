# Group Camera

El objetivo de la cámara Group es hacer que la cámara encuadre a más de un objetivo al mismo tiempo. En este caso, se usa para mostrar al jugador (Scorpion) y a un enemigo (Enemy) dentro de la misma vista.

![Group Camera](../images/Imagenes-PhantomCamera/Group1.png)

## Creación paso a paso

**1. Crear y configurar la cámara.** Dentro de `CamerasManager`, creá una `PhantomCamera2D` y renombrala `GroupPhantomCamera2D`. Seleccionala y configurá:

- Priority: 0
- Follow Mode: Group
- Zoom: según necesidad

En **Follow Targets**, agregá dos elementos: `Scorpion` y `Enemy`.

![Group Camera](../images/Imagenes-PhantomCamera/Group2.png)

Esta configuración puede hacer que la cámara se mueva de lugar, pero en realidad sigue apuntando a la misma zona deseada. Esto hace que la cámara intente mantener visibles ambos nodos al mismo tiempo.

**2. Crear la zona.** Dentro de `CameraTriggers`, creá un `Area2D` llamado `GroupTrigger` y, dentro, un `CollisionShape2D`.

![Group Camera](../images/Imagenes-PhantomCamera/Group3.png)

**3. Ubicar el área.** Mové el `GroupTrigger` a la zona donde querés que se active la cámara Group. El `CollisionShape2D` debe cubrir el área donde el jugador entra para que se produzca el cambio de cámara.

![Group Camera](../images/Imagenes-PhantomCamera/Group4.png)

**4. Agregar el script.** Seleccioná `GroupTrigger`, hacé clic derecho → **Attach Script**, dejá **Inherits** en `Area2D`, poné un nombre (por ejemplo `group_trigger.gd`) y tocá **Create**. Después, reemplazá el contenido del script por este código:

```gdscript
extends Area2D

@export var simple_camera: PhantomCamera2D
@export var group_camera: PhantomCamera2D

func _on_body_entered(body):
    if body.name == "Scorpion":
        simple_camera.priority = 0
        group_camera.priority = 10

func _on_body_exited(body):
    if body.name == "Scorpion":
        group_camera.priority = 0
        simple_camera.priority = 10
```

**5. Conectar las señales.** Con el script ya agregado, seleccioná `GroupTrigger`, andá a la pestaña **Señales (Signals)** y conectá `body_entered` y `body_exited` al mismo `GroupTrigger`.

![Group Camera](../images/Imagenes-PhantomCamera/Group5.png)

**6. Asignar las cámaras.** Seleccioná `GroupTrigger` y asigná:

- simple_camera → SimplePhantomCamera2D
- group_camera → GroupPhantomCamera2D

![Group Camera](../images/Imagenes-PhantomCamera/Group6.png)

## Resultado Esperado y Explicación Conceptual

Cuando el jugador entra en el área del `GroupTrigger`, la cámara activa cambia a `GroupPhantomCamera2D`. La cámara deja de seguir solo al jugador y empieza a encuadrar al grupo formado por Scorpion y Enemy. Cuando el jugador sale del área, vuelve la cámara Simple.

![Group Camera Transicion](../images/Imagenes-PhantomCamera/group-camera-transicion.gif)

El modo Group permite que la cámara siga múltiples objetivos al mismo tiempo. Es útil para situaciones donde se quiere mostrar al jugador y otro elemento importante, como un enemigo, jefe, aliado, objetivo o punto de interés.

A diferencia de Simple o Glued, que siguen a un único target, Group calcula una vista que intenta mantener visibles todos los objetivos asignados.
