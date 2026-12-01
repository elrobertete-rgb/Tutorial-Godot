# Transiciones Personalizadas

Podemos crear algunas transiciones personalizadas para que el cambio de una escena a otra no sea de golpe.

## Bus de Señales

Vamos a crear una carpeta **"Señales"** dentro de la carpeta **"MotorPrincipal"**, y dentro de ella un script **"BusdeSeñales.gd"** que será global. Este script sirve para avisar entre scripts que no se conocen entre sí.

![Crear la carpeta Señales](../images/img-claseGestionEscenas/103-crear-carpeta-senales.png)

Lo hacemos global igual que `Game` y `SceneManager` (**Proyecto → Configuración del Proyecto → Globales → Autoload**), con el nombre `BusdeSeñales`. Quedaría de la siguiente manera:

![BusdeSeñales configurado como global](../images/img-claseGestionEscenas/104-busdesenales-global.png)

Su código es una sola señal:

```gdscript
extends Node

signal GestorDeTransicionListoParaCambiarEscenas
```

## Simplificar las Animaciones de los Logos

Ahora el fundido a negro lo va a hacer la transición, así que lo sacamos de los logos. Dentro de nuestra escena **"LogoGodot"**, en la animación, vamos a eliminar la pista y el `ColorRect` negro.

![Eliminar la pista del ColorRect en LogoGodot](../images/img-claseGestionEscenas/105-logogodot-eliminar-pista.png)

![Borrar el ColorRect negro](../images/img-claseGestionEscenas/106-logogodot-color-rect.png)

Nos quedaría así.

![LogoGodot sin el ColorRect negro](../images/img-claseGestionEscenas/107-logosplash-mismo-proceso.png)

Hacemos lo mismo para **"LogoSplash"**.

![Resultado en LogoSplash](../images/img-claseGestionEscenas/108-logosplash-resultado.png)

Además, establecemos que la animación de cada logo dure **2 segundos** y le agregamos una clave en **Position** del `Control` (clic en la llave → **Crear**).

![Duración de 2 segundos y clave en Position](../images/img-claseGestionEscenas/109-reproduccion-2seg-a.png)

![Crear pista para position](../images/img-claseGestionEscenas/110-reproduccion-2seg-b.png)

## TransitionManager

Dentro de la carpeta **"SceneManager"** creamos una escena y un script que se llamarán **"TransitionManager"** (el script, `transitionManager.gd`, se adjunta a la raíz de la escena).

![Crear el script y escena TransitionManager](../images/img-claseGestionEscenas/111-crear-transitionmanager-script.png)

La escena tiene esta estructura:

```text
TransitionManager (Node)
├── Rect1       (ColorRect)
├── Rect2       (ColorRect)
└── Animator    (AnimationPlayer)
```

`Rect1` y `Rect2` son de color negro, con **Anchors Preset** en **Completo**, para que cada uno tenga el tamaño de la pantalla. Los dejamos fuera de la vista: `Rect1` arriba, con **Position y** igual al alto de la ventana en negativo (en el ejemplo, `-576`), y `Rect2` abajo, con **Position y** igual al alto (`576`).

![Nodo TransitionManager con Rect1 y Rect2](../images/img-claseGestionEscenas/115-transitionmanager-nodo-a.png)

![Rect1: color negro y anclaje Completo](../images/img-claseGestionEscenas/116-transitionmanager-animator.png)

![Rect1 arriba de la pantalla](../images/img-claseGestionEscenas/117-transitionmanager-inspector-a.png)

![Rect2 abajo de la pantalla](../images/img-claseGestionEscenas/118-transitionmanager-inspector-b.png)

Arrastramos la escena **"TransitionManager"** sobre el nodo raíz **"App"**, **debajo de `UIRoot`**, para que sea su tercer hijo.

![TransitionManager como tercer hijo de App](../images/img-claseGestionEscenas/112-transitionmanager-escena.png)

El código de `transitionManager.gd`:

```gdscript
extends Node
class_name GestorTransiciones

@onready var animator: AnimationPlayer = $Animator

func play_escene_transition(animation_name: String) -> void:
    if(animator==null):
        push_error("Transicion animator is null")
        return
    animator.play(animation_name)

func _ready_to_change_scene() -> void:
    BusdeSeñales.GestorDeTransicionListoParaCambiarEscenas.emit()
```

- **`play_escene_transition()`:** reproduce la animación de transición indicada.
- **`_ready_to_change_scene()`:** la llama la animación cuando la pantalla está tapada, y emite la señal del `BusdeSeñales`.

![Script transitionManager.gd](../images/img-claseGestionEscenas/114-transitionmanagergd-inicio.png)

## Animación de Transición

En el `Animator` creamos una animación llamada **"vertical"** de **2 segundos**, con claves en la **Position** de `Rect1` y `Rect2`:

| Segundo | Rect1 (y) | Rect2 (y) | Qué pasa |
| --- | --- | --- | --- |
| `0` | `-576` | `576` | Fuera de la pantalla |
| `0.25` | `-288` | `288` | Se juntan y tapan la pantalla |
| `1.75` | `-288` | `288` | Siguen tapando |
| `2` | `-576` | `576` | Vuelven a salir |

Los valores usan el alto de la ventana del ejemplo (576); con otra ventana, se usa su alto y su mitad.

![Animación vertical en el editor](../images/img-claseGestionEscenas/119-demo-transicion-horizontal-a.gif)

![Animación vertical en el editor, Rect2](../images/img-claseGestionEscenas/120-demo-transicion-horizontal-b.gif)

En el segundo **1**, con la pantalla tapada, agregamos una **Pista de Método de Llamada** sobre `TransitionManager` y le insertamos una clave que llame a `_ready_to_change_scene`:

![Agregar pista en el segundo 1](../images/img-claseGestionEscenas/121-animacion-vertical-a.png)

![Pista de Método de Llamada](../images/img-claseGestionEscenas/122-animacion-vertical-pistas.png)

![Elegir el nodo TransitionManager](../images/img-claseGestionEscenas/123-animator-rect2.png)

![Pista de funciones de TransitionManager](../images/img-claseGestionEscenas/124-animacion-vertical-b.png)

![Insertar Clave](../images/img-claseGestionEscenas/125-method-track-insertar.png)

![Elegir _ready_to_change_scene](../images/img-claseGestionEscenas/126-buscar-play-escene-transition.png)

![Clave que llama a _ready_to_change_scene](../images/img-claseGestionEscenas/127-to-change-scene-funcion.png)

> También se puede crear otra animación en el mismo `Animator`, por ejemplo **"horizontal"** (los rectángulos entran por los costados), y elegirla cambiando `DefaultTransition` en `SceneManager.gd`.

## SceneManager con Transiciones

El script `SceneManager.gd` completo queda así (reemplaza al anterior):

```gdscript
extends Node

const DefaultTransition: String = "vertical"

const Scenes = {
    "LogoSplash": "uid://cufqrtxw8dihv",
    "LogoGodot": "uid://ccp4p2shmpdyd",
    "MenuPrincipal": "uid://b1t55iiits7k4",
}

var escena_actual: Node = null
var pendiente_escena_path: String = ""

func _ready() -> void:
    BusdeSeñales.GestorDeTransicionListoParaCambiarEscenas.connect(_on_ready_to_change_scene)

func Cargar_Escena_Inicial(scene_name: String) -> void:
    if not Scenes.has(scene_name):
        push_error("Scene '%s' is not in the ScenesManager Scenes" % scene_name)
        return
    pendiente_escena_path = ""
    cambiarAEscena(Scenes[scene_name])

func cambioEscena(nombre_scena: String, _transtion: String = DefaultTransition) -> void:
    if not Scenes.has(nombre_scena):
        push_error("Scene '%s' not found in scenes scenemanager dictionary." % nombre_scena)
        return
    pendiente_escena_path = Scenes[nombre_scena]
    Game.Transicion.play_escene_transition(_transtion)

func cambiarAEscena(_scene_path: String) -> void:
    var scene_path: PackedScene = load(_scene_path)
    if scene_path == null:
        push_error("Failed to load scene to path: %s" % _scene_path)
        return
    var nuevaEscena = scene_path.instantiate()
    if escena_actual:
        escena_actual.queue_free()
    escena_actual = nuevaEscena
    Game.Escena.add_child(nuevaEscena)

func _on_ready_to_change_scene():
    if pendiente_escena_path == "":
        push_warning("No pending scene path set. Ignore transition signal")
        return
    cambiarAEscena(pendiente_escena_path)
    pendiente_escena_path = ""
```

- **`DefaultTransition`:** la animación de transición que se usa si no se indica otra.
- **`_ready()`:** conecta la señal del `BusdeSeñales`, que llega cuando la transición tapa la pantalla.
- **`Cargar_Escena_Inicial()`:** carga la primera escena, sin transición.
- **`cambioEscena()`:** guarda la escena pendiente en `pendiente_escena_path` y reproduce la transición.
- **`cambiarAEscena()`:** cambia la escena actual por la nueva.
- **`_on_ready_to_change_scene()`:** se ejecuta cuando llega la señal, con la pantalla tapada. Cambia a la escena pendiente; después la animación destapa la pantalla.

Por último, actualizamos el `_ready()` de `Game.gd`:

```gdscript
func _ready() -> void:
    process_mode = Node.PROCESS_MODE_ALWAYS
    App = get_tree().root.get_node("App")

    Escena = App.get_child(0)
    UI = App.get_child(1)
    Transicion = App.get_child(2)

    SceneManager.Cargar_Escena_Inicial("LogoSplash")
```

- **`Transicion = App.get_child(2)`:** guarda el `TransitionManager`, el tercer hijo de `App`.
- **`Cargar_Escena_Inicial("LogoSplash")`:** reemplaza a `cambioEscena("LogoSplash")`, para que la primera escena se cargue sin transición.

## Resultado Final

Transición **"vertical"**:

![Demo final del sistema de transiciones, parte A](../images/img-claseGestionEscenas/137-demo-final-a.gif)

Transición **"horizontal"**:

![Demo final del sistema de transiciones, parte B](../images/img-claseGestionEscenas/138-demo-final-b.gif)
