# Cámara en tercera persona

## control_camara.gd

Crear un script control_camara.gd y agregarlo al objeto Camera3D.

```gdscript
extends Camera3D

@export var offset: Vector3 = Vector3(0, 5, -5)

@export var suavizado: float = 5.0

@export var jugador: Node3D
```

- **`offset`:** la distancia entre la cámara y el jugador. `x = 0` la centra, `y = 5` la pone arriba y `z = -5`, detrás.
- **`suavizado`:** qué tan rápido la cámara alcanza al jugador. Con un valor alto lo sigue más pegada; con uno bajo, con más demora y más suave.
- **`jugador`:** la referencia al nodo del jugador. Se asigna desde el Inspector.

## Seguimiento de cámara

```gdscript
func _physics_process(delta):
    if jugador:
        var destino = jugador.global_position + offset

        var t = 1.0 - exp(-suavizado * delta)

        global_position = global_position.lerp(destino, t)

        look_at(jugador.global_position, Vector3.UP)
```

- **`destino`:** la posición a la que tiene que ir la cámara: la del jugador más el `offset`.
- **`t`:** un factor de interpolación que no depende de los FPS, así la cámara se mueve igual con cualquier framerate.
- **`lerp()`:** mueve la cámara de a poco, desde su posición actual hacia `destino`.
- **`look_at()`:** hace que la cámara mire siempre al jugador. `Vector3.UP` indica cuál es la dirección de arriba.
