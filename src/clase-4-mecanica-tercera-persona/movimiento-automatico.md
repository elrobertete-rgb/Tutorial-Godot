# Movimiento automático

## Movimiento automático arriba y abajo

Este ejemplo muestra un script para mover un cubo automáticamente hacia arriba y hacia abajo. Se asigna a un `Node3D` o a un `MeshInstance3D`.

```gdscript
extends Node3D

var tengo_que_bajar: bool = false
@export var rapidez: float = 10.0

func _process(delta):
    if position.y >= 8:
        tengo_que_bajar = true
    elif position.y <= 2:
        tengo_que_bajar = false

    if tengo_que_bajar:
        bajar(delta)
    else:
        subir(delta)

func subir(delta):
    position += Vector3.UP * rapidez * delta

func bajar(delta):
    position -= Vector3.UP * rapidez * delta
```

- **`tengo_que_bajar`:** indica si el objeto tiene que bajar.
- **`rapidez`:** la velocidad del movimiento. Se puede editar desde el Inspector.
- **`_process()`:** se ejecuta una vez por frame. Si la altura llega a 8, el objeto empieza a bajar; si baja a 2, empieza a subir. Según `tengo_que_bajar`, llama a `subir()` o a `bajar()`.
- **`subir()` y `bajar()`:** suman o restan a la posición en Y la `rapidez` multiplicada por el tiempo entre frames (`delta`).

No es la única forma. También existe `translate()`.
