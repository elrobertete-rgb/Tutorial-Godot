# Movimiento del jugador

## ControlJugador.gd

Este script se agrega al nodo Jugador.

```gdscript
extends RigidBody3D

@export var rapidez: float = 10.0

func _physics_process(delta):
    var horizontal = Input.get_action_strength("ui_right") - Input.get_action_strength("ui_left")

    var vertical = Input.get_action_strength("ui_down") - Input.get_action_strength("ui_up")

    var direccion = Vector3(horizontal, 0.0, vertical)

    if direccion.length() > 0:
        direccion = direccion.normalized()
        apply_central_force(-direccion * rapidez)
```

- **`RigidBody3D`:** el jugador tiene física activa: gravedad y colisiones.
- **`rapidez`:** la fuerza del movimiento. Se puede editar desde el Inspector.
- **`_physics_process()`:** se ejecuta a intervalos constantes, por eso es el lugar indicado para la física.
- **`horizontal` y `vertical`:** la dirección según las flechas: derecha e izquierda (`ui_right` y `ui_left`), y adelante y atrás (`ui_up` y `ui_down`).
- **`direccion`:** un vector en el plano XZ; el jugador no se mueve en Y.
- **`apply_central_force()`:** si hay dirección, la normaliza y aplica una fuerza en sentido contrario para mover al jugador.

## Setear rapidez

Setear un valor mayor a cero.

![Setear rapidez](../images/img-clase4/diapo3.png)
