# Path Camera

A diferencia de otros modos como Simple o Framed, esta cámara no puede moverse libremente: queda restringida a un recorrido definido mediante un Path2D.

## Creación Path Camera

Dentro de `CamerasManager`, creá una `PhantomCamera2D` y renombrala `PathPhantomCamera2D`. Seleccionala y configurá:

- Priority: 0
- Follow Mode: Path
- Follow Target: sin asignar
- Zoom: 5 / 5

![Phat Camera](../images/Imagenes-PhantomCamera/Phat1.png)

## Crear y dibujar el Path2D

**1. Crear el Path2D.** En el nodo principal `Game`, creá un `Node2D` llamado `CameraPaths` y, dentro, un nodo `Path2D`.

![Phat Camera](../images/Imagenes-PhantomCamera/Phat2.png)

**2. Dibujar el recorrido.** Seleccioná el `Path2D` y empezá a crear puntos sobre el mapa. Importante:

- El recorrido debe ser diagonal o vertical
- Debe seguir las plataformas
- No conviene hacerlo horizontal porque la diferencia visual casi no se nota

Por ejemplo, si las plataformas suben en diagonal, el Path también debe subir en diagonal. La idea es que la cámara se mueva como si estuviera sobre rieles.

![Phat Camera](../images/Imagenes-PhantomCamera/Phat3.png)

![Phat Camera](../images/Imagenes-PhantomCamera/Phat4.png)

**3. Asignarlo a la cámara.** Volvé a `PathPhantomCamera2D` y, en el Inspector, asigná el `Path2D` en **Follow Path**.

![Phat Camera](../images/Imagenes-PhantomCamera/Phat5.png)

## Transición

**1. Crear la zona.** Dentro de `CameraTriggers`, igual que con Framed, creá un `Area2D` llamado `PathTrigger` y, dentro, un `CollisionShape2D` con forma rectangular. Este rectángulo debe ser:

- Más grande que el área visible de la cámara
- Suficientemente amplio para detectar cuándo el jugador entra o sale de la zona Path

![Phat Camera](../images/Imagenes-PhantomCamera/Phat6.png)

**2. Agregar el script.** Seleccioná `PathTrigger`, hacé clic derecho → **Attach Script**, dejá **Inherits** en `Area2D`, poné un nombre (por ejemplo `path_trigger.gd`) y tocá **Create**. Después, reemplazá el contenido del script por este código:

```gdscript
extends Area2D
@export var simple_camera: PhantomCamera2D
@export var path_camera: PhantomCamera2D
func _on_body_entered(body):
	if body.name == "Scorpion":
		simple_camera.priority = 0
		path_camera.priority = 10
func _on_body_exited(body):
	if body.name == "Scorpion":
		path_camera.priority = 0
		simple_camera.priority = 10
```

**3. Conectar las señales.** Con el script ya agregado, seleccioná `PathTrigger`, andá a la pestaña **Señales (Signals)** y conectá `body_entered` y `body_exited` al mismo `PathTrigger`, como en Glued Camera.

**4. Asignar las cámaras.** Seleccioná `PathTrigger` y asigná, como en las cámaras anteriores:

- simple_camera → SimplePhantomCamera2D
- path_camera → PathPhantomCamera2D

## Resultado esperado y Explicación

Cuando el personaje entra en el área, la cámara cambia automáticamente al modo Path. La cámara sigue al personaje, pero queda restringida al recorrido del Path2D: funciona como una cámara sobre rieles.

Si el Path no permite que la cámara siga moviéndose, el personaje puede incluso empezar a salir de la pantalla. Eso muestra la principal diferencia del modo Path.

El modo Path restringe completamente el movimiento de la cámara a un recorrido definido mediante Path2D.

A diferencia de modos como Simple o Framed, donde la cámara puede moverse libremente siguiendo al personaje, en Path la cámara funciona como una cámara sobre rieles.

Esto permite crear recorridos controlados para túneles, ascensos, pasillos, cinemáticas o zonas específicas del mapa.
