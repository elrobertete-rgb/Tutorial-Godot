# Acceso a Nodos

Godot ofrece varias formas de acceder a nodos específicos en el árbol de escenas.

## Get Node

Una de estas formas es **"Get Node"**, que nos permite acceder a nodos específicos en el árbol de escenas.

```gdscript
extends Node
var EscenaActual = null
var Escena
var UI
var Transicion
var App

func _ready() -> void:
    process_mode = Node.PROCESS_MODE_ALWAYS
    App = get_tree().root.get_node("App")

func _process(delta: float) -> void:
    pass
```

- **`process_mode = Node.PROCESS_MODE_ALWAYS`:** `Game` sigue funcionando aunque el juego esté en pausa.
- **`get_tree().root.get_node("App")`:** busca entre los hijos de `root` el nodo llamado **"App"** y devuelve justo ese nodo.

## Tipos de Rutas

Existen dos tipos de rutas:

- **Ruta Relativa:** es una ruta a un nodo en relación con el nodo actual.
  - Ejemplo: `get_node("LogoGodot")`
- **Ruta Absoluta:** es una ruta a un nodo desde la raíz del árbol de escenas. Siempre empieza con `/root`, seguido de la ruta del nodo.
  - Ejemplo: `get_node("/root/App/SceneRoot/LogoGodot")`

## get_child: Obtener un Hijo por su Posición

`get_child()` nos devuelve un hijo según su posición. Así queda `Game.gd`, con dos líneas nuevas al final del `_ready()`:

![Árbol remoto: SceneRoot y UIRoot dentro de App](../images/img-claseGestionEscenas/57-remoto-arbol-nodos.png)

```gdscript
extends Node
var EscenaActual = null
var Escena
var UI
var Transicion
var App

func _ready() -> void:
    process_mode = Node.PROCESS_MODE_ALWAYS
    App = get_tree().root.get_node("App")

    Escena = App.get_child(0)
    UI = App.get_child(1)

func _process(delta: float) -> void:
    pass
```

- **`get_child(0)`:** el primer hijo de `App`, `SceneRoot`. La lista comienza en cero.
- **`get_child(1)`:** el segundo hijo, `UIRoot`. El orden es el mismo en que los agregamos a `App`.
