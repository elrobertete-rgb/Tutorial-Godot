# Primer script en GDScript

Al crear un script en Godot, se genera una estructura inicial similar a esta:

```gdscript
extends MeshInstance3D

# Called when the node enters the scene tree for the first time.
func _ready() -> void:
    pass # Replace with function body.

# Called every frame. 'delta' is the elapsed time since the previous frame.
func _process(delta: float) -> void:
    pass
```

- **`extends MeshInstance3D`:** indica el tipo de nodo al que está asociado el script.
- **`_ready()`:** se ejecuta una sola vez, cuando el nodo entra al árbol de nodos de la escena.
- **`_process(delta)`:** se ejecuta en cada frame del juego. `delta` es el tiempo en segundos desde el último frame.
- **Líneas con `#`:** son comentarios que agrega Godot; se explican en [Comentarios](#comentarios), más abajo.

## Hola Mundo

Si el script está agregado al nodo y guardado desde el editor, cuando arranque el juego se ejecutará una sola vez porque está dentro del `_ready()`.

Este paso es importante porque se ve que todo se instaló y configuró correctamente.

En Godot usamos `print()` para mostrar mensajes en la consola del editor.

```gdscript
func _ready() -> void:
    print("Hola Mundo!")
```

![ConsolaGodot](../images/img-clase3/diapo4.png)

## Snippet

Un snippet es un fragmento de código.

GitLab te permite guardar snippets en la nube. De esta forma uno puede encontrar cosas útiles que aprendió sin tener que buscar por todos los proyectos anteriores.

## Comentarios

```gdscript
# Así se comenta una línea

# (Seba) Quizás debería refactorizar esto

# TODO (Juan) Refactorizar esto
```

En Godot no existe una forma de hacer comentarios multilínea, pero se puede seleccionar el fragmento de código que se quiere comentar y aplicarle el `#` de comentario con `CTRL + K`.
![GIF_Comentario](../images/img-clase3/diapo5.gif)
