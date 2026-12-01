# Movimiento de cámara

## Script ControlMirarCamara

Este script se asigna al nodo `CameraPivot` y se encarga de la rotación vertical de la cámara (mirar arriba/abajo) según el movimiento del mouse.

```gdscript
extends Node3D

@export var sensibilidad := 0.002
@export var suavizado := 2.0

var suavidadV := Vector2.ZERO
var mouseMirar := Vector2.ZERO

func _unhandled_input(event):
    if event is InputEventMouseMotion:
        var md = Vector2(event.relative.x, event.relative.y)

        md *= sensibilidad * suavizado

        suavidadV = suavidadV.lerp(md, 1.0 / suavizado)
        mouseMirar += suavidadV

        mouseMirar.y = clamp(mouseMirar.y, deg_to_rad(-90), deg_to_rad(90))

        rotation.x = -mouseMirar.y
```

> **Importante:** para que la cámara se use realmente al ejecutar el juego, hay que activar su propiedad **Current**. Seleccionar el nodo `Camera3D` (dentro de `CameraPivot`), ir al Inspector y activar **Current**. Sin este paso, la pantalla se ve vacía o gris al correr el juego, aunque todo lo demás esté bien armado.

- **`@export var sensibilidad` y `@export var suavizado`:** variables exportadas para poder ajustarlas desde el Inspector de Godot sin tocar el código.
- **`suavidadV` y `mouseMirar`:** guardan la acumulación del movimiento y la dirección de la cámara.
- **`_unhandled_input(event)`:** se ejecuta cuando ocurre una entrada de usuario que no fue capturada por otros elementos (ideal para cámaras en primera persona).
- **`InputEventMouseMotion`:** detecta específicamente el movimiento del mouse.
- **`md`:** vector con el desplazamiento del mouse en píxeles desde el último frame.
- **`suavidadV.lerp(md, 1.0 / suavizado)`:** aplica interpolación lineal entre el movimiento anterior y el nuevo, para que el giro no sea brusco.
- **`mouseMirar += suavidadV`:** acumula la dirección del mouse ya suavizada, para saber cuánto se giró en total.
- **`clamp(...)`:** limita la rotación vertical para que la cámara no dé la vuelta completa, simulando el límite natural del cuello humano (de -90° a +90°).
- **`rotation.x = -mouseMirar.y`:** aplica la rotación vertical acumulada al nodo.
