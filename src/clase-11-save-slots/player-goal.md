# Entidades del Juego: `Player.gd` y `Goal.gd`

Los nodos `Player` y `Goal` ya están armados en los tres niveles, pero todavía no hacen nada. En esta sección escribimos sus scripts: `Player.gd` mueve al jugador y `Goal.gd` detecta cuando llega a la meta. Al final, los adjuntamos en cada nivel.

## Script `Player.gd`

Creá `Player.gd` en `res://Scripts/` (clic derecho → **Create New → Script...**, con **Inherits** en `CharacterBody2D`) y reemplazá su contenido por este código:

```gdscript
# =============================================================================
# Player.gd — Movimiento top-down 2D
# Se adjunta al CharacterBody2D "Player" de cada nivel.
# =============================================================================
extends CharacterBody2D

## Velocidad de desplazamiento en píxeles por segundo.
const SPEED : float = 200.0

# Esquema de controles cacheado al entrar a la escena.
var _scheme : String = "WASD"

func _ready() -> void:
    # Agregar al grupo "player" para que la meta pueda reconocerlo
    add_to_group("player")

    # Leer el esquema guardado UNA sola vez
    _scheme = SaveManager.load_controls()

func _physics_process(_delta: float) -> void:
    var direction : Vector2 = Vector2.ZERO

    if _scheme == "WASD":
        if Input.is_key_pressed(KEY_D): direction.x += 1.0
        if Input.is_key_pressed(KEY_A): direction.x -= 1.0
        if Input.is_key_pressed(KEY_S): direction.y += 1.0
        if Input.is_key_pressed(KEY_W): direction.y -= 1.0
    else:
        # Esquema de flechas del teclado
        direction = Vector2(
            Input.get_axis("ui_left", "ui_right"),
            Input.get_axis("ui_up",   "ui_down")
        )

    # Normalizar vector de movimiento y aplicar físicas
    velocity = direction.normalized() * SPEED
    move_and_slide()

func _unhandled_input(event: InputEvent) -> void:
    if event.is_action_pressed("ui_cancel"):  # Tecla ESC
        get_tree().change_scene_to_file("res://Scenes/Menu.tscn")
```

**Qué hace cada parte:**

- `move_and_slide()` mueve al `CharacterBody2D` con la `velocity` indicada y, si choca contra un muro, lo hace deslizarse en vez de frenarlo en seco.
- `add_to_group("player")` le pone una etiqueta al jugador. La meta la usa para saber que quien la tocó es el jugador y no otro objeto.
- **El esquema de controles se lee una sola vez, en `_ready()`**, y queda guardado en `_scheme`. Un error común es leerlo dentro de `_physics_process`:

  ```gdscript
  # MAL EJEMPLO — NO HACER
  func _physics_process(delta):
      var scheme = SaveManager.load_controls()  # Lee el archivo del disco
  ```

  `_physics_process` se ejecuta 60 veces por segundo, así que eso abriría y leería el archivo 60 veces por segundo: trabajo innecesario que puede causar tirones. Leer la variable `_scheme`, que ya está en RAM, es instantáneo.

- Con **WASD** revisamos cada tecla con `Input.is_key_pressed()`. Con **flechas** usamos `Input.get_axis()` con las acciones `ui_left`/`ui_right` y `ui_up`/`ui_down`, que Godot ya trae configuradas para las flechas.
- **¿Por qué `direction.normalized()`?** Si el jugador presiona W y D a la vez, la dirección es `(1, -1)`, y su largo no es 1 sino √(1² + 1²) ≈ 1,41 (teorema de Pitágoras). Sin normalizar, en diagonal se movería un 41 % más rápido (~282 px/s). `normalized()` ajusta el vector para que siempre mida 1, y la velocidad queda en 200 px/s en cualquier dirección.
- `ui_cancel` es la acción que Godot asocia a la tecla **ESC**: al presionarla, el jugador vuelve al menú.

## Script `Goal.gd`

Creá `Goal.gd` en `res://Scripts/` (con **Inherits** en `Area2D`) y reemplazá su contenido por este código:

```gdscript
# =============================================================================
# Goal.gd — Adjunto al Area2D "Goal" de cada nivel
# Detecta al jugador, guarda el progreso y transiciona a la siguiente escena.
# =============================================================================
extends Area2D

const MENU_SCENE   : String = "res://Scenes/Menu.tscn"
const LEVEL_PREFIX : String = "res://Scenes/Levels/Level_"
const LEVEL_SUFFIX : String = ".tscn"

## Número del nivel al que pertenece esta meta.
## Se asigna desde el Inspector de forma individual para cada escena.
@export var level_number : int = 1

func _ready() -> void:
    # Conectar señal de colisión de cuerpos físicos
    body_entered.connect(_on_body_entered)

func _on_body_entered(body: Node2D) -> void:
    # Filtrar: solo reaccionar al cuerpo del jugador
    if not body.is_in_group("player"):
        return
    # Desactivar la meta para que no se dispare dos veces
    set_deferred("monitoring", false)
    _on_goal_reached.call_deferred()

func _on_goal_reached() -> void:
    if level_number < SaveManager.MAX_LEVEL:
        # Guardar el siguiente nivel desbloqueado en el slot activo
        SaveManager.save_progress(level_number + 1)
        # Cambiar al siguiente nivel
        var next_scene : String = LEVEL_PREFIX + str(level_number + 1) + LEVEL_SUFFIX
        get_tree().change_scene_to_file(next_scene)
    else:
        # Último nivel completado: guardar progreso y mostrar diálogo
        SaveManager.save_progress(SaveManager.MAX_LEVEL)
        _show_victory_dialog()

func _show_victory_dialog() -> void:
    var dialog : AcceptDialog = AcceptDialog.new()
    dialog.title          = "You Win!"
    dialog.dialog_text    = "You completed all 3 levels!\nReturning to main menu."
    dialog.ok_button_text = "Back to Menu"
    add_child(dialog)
    # Volver al menú tanto con el botón como cerrando la ventana con la X
    dialog.confirmed.connect(_go_to_menu)
    dialog.canceled.connect(_go_to_menu)
    dialog.popup_centered()

func _go_to_menu() -> void:
    get_tree().change_scene_to_file(MENU_SCENE)
```

**Qué hace cada parte:**

- `@export var level_number` aparece en el **Inspector** como **Level Number**. En cada nivel lo vamos a poner en `1`, `2` o `3`, así la meta sabe en qué nivel está.
- `body_entered` es la señal que emite el `Area2D` cuando un cuerpo entra en su zona. La conectamos en `_ready()`.
- `body.is_in_group("player")` filtra para que la meta solo reaccione al jugador. Si más adelante agregás enemigos u otros cuerpos, no la van a activar.
- `set_deferred("monitoring", false)` apaga la detección de la meta apenas llega el jugador, para que no se dispare varias veces. Se usa `set_deferred` porque Godot no deja cambiar esa propiedad en medio de una colisión.
- `_on_goal_reached.call_deferred()` llama a la función al final del frame, cuando la colisión ya terminó. Por la misma razón: cambiar de escena borra el nivel, y Godot no deja borrar nodos de física en medio de una colisión. Si se llama directo, el panel **Output** muestra el error `Removing a CollisionObject node during a physics callback is not allowed`.
- **Guardado progresivo:** al completar el Nivel 1 se guarda `2` en el slot activo y se carga `Level_2.tscn`. Si el jugador vuelve al menú, ese slot va a mostrar `Level 2`.
- Usamos `SaveManager.MAX_LEVEL` en vez de repetir el `3` acá, así la cantidad de niveles se define en un solo lugar.
- En el último nivel se muestra un `AcceptDialog`, una ventana emergente con un botón. `add_child` la agrega a la escena y `popup_centered()` la muestra centrada. Tanto el botón (`confirmed`) como la X de la ventana (`canceled`) llevan de vuelta al menú.

![Diálogo de victoria](../images/img-claseSaveSlots/dialogo-victoria.gif)

## Adjuntar los Scripts en Cada Nivel

Los tres niveles se crearon antes que los scripts, así que hay que adjuntarlos en cada uno. Abrí `Level_1.tscn` (doble clic en el dock FileSystem) y:

1. Arrastrá `Player.gd` desde FileSystem hasta el nodo `Player`.
2. Arrastrá `Goal.gd` hasta el nodo `Goal`.
3. Seleccioná `Goal`: en el Inspector ahora aparece **Level Number**. Dejalo en `1`.
4. Guardá la escena (`Ctrl+S`).

Repetí lo mismo en `Level_2.tscn` y `Level_3.tscn`, poniendo **Level Number** en `2` y `3` respectivamente. Si te olvidás de cambiarlo, la meta de ese nivel va a creer que está en el Nivel 1 y siempre te va a mandar al Nivel 2.
