# SceneManager: el script de cambio de escenas

Dentro de la carpeta **"SceneManager"**, vamos a crear un script que se va a llamar igual: **"SceneManager.gd"**.

![Crear el script SceneManager](../images/img-claseGestionEscenas/94-crear-script-scenemanager.png)

Esto va a ser global, ya que necesitamos tener acceso global a él. Lo agregamos igual que `Game`: **Proyecto → Configuración del Proyecto → Globales → Autoload**. Tiene que quedar debajo de `Game` en la lista.

![SceneManager configurado como global](../images/img-claseGestionEscenas/95-scenemanager-global.png)

Dentro del script "SceneManager" vamos a crear un diccionario y vamos a crear una función.

El diccionario guarda el identificador (UID) de cada escena. Los UID del ejemplo son del proyecto del autor: en el nuestro, los copiamos haciendo clic derecho sobre cada `.tscn` → **Copiar UID**, y los pegamos en su lugar.

![Copiar UID de la escena](../images/img-claseGestionEscenas/97-scenemanager-diccionario-b.png)

```gdscript
extends Node

const Scenes = {
    "LogoSplash": "uid://cufqrtxw8dihv",
    "LogoGodot": "uid://ccp4p2shmpdyd",
    "MenuPrincipal": "uid://b1t55iiits7k4",
}

var escena_actual: Node = null
```

- **`Scenes`:** guarda el UID de cada escena, con un nombre fácil de usar como clave.
- **`escena_actual`:** la escena que se muestra en este momento.

Seguimos con la función **cambioEscena**:

```gdscript
func cambioEscena(nombre_scena: String) -> void:
    if not Scenes.has(nombre_scena):
        push_error("Scene '%s' not found in scenes scenemanager dictionary." % nombre_scena)
        return

    var escena_ruta = Scenes[nombre_scena]
    var escena_enpaquetada = load(escena_ruta)

    if escena_enpaquetada == null:
        push_error("failed at load escena al path : %s" % nombre_scena)
        return

    var nuevaEscena = escena_enpaquetada.instantiate()
    if escena_actual:
        escena_actual.queue_free()

    escena_actual = nuevaEscena
    Game.Escena.add_child(escena_actual)
```

- **`Scenes.has()`:** verifica que el diccionario tenga la escena pedida; si no, muestra un error.
- **`load()`:** carga la escena en un paquete (`PackedScene`) y verifica que se haya cargado.
- **`instantiate()`:** crea la escena nueva. Si había una escena actual, la borra con `queue_free()`.
- **`Game.Escena.add_child()`:** agrega la escena nueva dentro de `SceneRoot`.

En la carpeta **"Logo"** creamos un script con el nombre **"LogoSplash.gd"** y lo adjuntamos al nodo raíz de la escena `LogoSplash`:

![Crear el script LogoSplash.gd](../images/img-claseGestionEscenas/100-crear-logosplashgd.png)

```gdscript
extends Node2D

@onready var animator: AnimationPlayer = $Animator

func _ready() -> void:
    animator.animation_finished.connect(_on_animation_finished)
    animator.play("animacion")

func _on_animation_finished(_anim: String) -> void:
    SceneManager.cambioEscena("LogoGodot")

func _process(delta: float) -> void:
    pass
```

- **`_ready()`:** conecta la señal `animation_finished` del `AnimationPlayer` y reproduce la animación.
- **`_on_animation_finished()`:** cuando termina la animación, pide el cambio a la escena siguiente, `LogoGodot`.

Lo mismo para la carpeta **"Godot"**: creamos un script con nombre **"LogoGodot.gd"**, lo adjuntamos al nodo raíz de `LogoGodot` y escribimos el siguiente código:

```gdscript
extends Node2D

@onready var animator: AnimationPlayer = $Animator

func _ready() -> void:
    animator.animation_finished.connect(_on_animation_finished)
    animator.play("animacion")

func _on_animation_finished(_anim: String) -> void:
    SceneManager.cambioEscena("MenuPrincipal")

func _process(delta: float) -> void:
    pass
```

> **Importante:** `$Animator` y `"animacion"` tienen que coincidir con el nombre del nodo `AnimationPlayer` y de la animación que creamos en cada escena.

Por último, para que se cargue la primera escena al iniciar el juego, agregamos esta línea al final del `_ready()` de `Game.gd`:

```gdscript
func _ready() -> void:
    process_mode = Node.PROCESS_MODE_ALWAYS
    App = get_tree().root.get_node("App")

    Escena = App.get_child(0)
    UI = App.get_child(1)

    SceneManager.cambioEscena("LogoSplash")
```

- **`SceneManager.cambioEscena("LogoSplash")`:** carga la primera escena.

## Probando el Resultado

Solo queda ejecutar el proyecto con `F5` (la escena principal es `App`) y ver si funciona lo que hicimos: se tiene que ver `LogoSplash`, después `LogoGodot` y por último `MenuPrincipal`.

![Demo de la primera ejecución completa](../images/img-claseGestionEscenas/102-demo-primera-ejecucion.gif)
