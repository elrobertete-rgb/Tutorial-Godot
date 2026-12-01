# Script del Jugador

El script del jugador mueve al personaje, lo hace saltar, le cambia el color y, con el color, la `collision_mask`. También oscurece las plataformas que no son del color actual.

## Antes del Script: Nodo, Controles y Animaciones

**El nodo `Slime`.** En la escena `Main` (ver [Armado de la Escena](introduccion-rendering.md#armado-de-la-escena)):

1. Agregá un `CharacterBody2D` hijo de `Main`, llamado `Slime`.
   - **Collision → Layer:** solo la 5 (_Jugador_).
   - **Collision → Mask:** desmarcala entera; el script la cambia según el color.

2. Agregale un hijo `AnimatedSprite2D` con **Scale** `(0.5, 0.5)`. Sus animaciones se cargan en el paso de **Animaciones**, más abajo.
3. Agregale un hijo `CollisionShape2D` con **New RectangleShape2D** de **Size** `(36, 48)` y **Position** `(0, 8)`. Con eso la forma queda justo sobre el cuerpo y los pies del personaje.
4. Agregale un hijo `Camera2D`, para que la cámara siga al jugador.
5. Agregale a la `Camera2D` un hijo `Label` llamado `Label_Puntos`, con **Text** `Puntos: 0` y **Position** `(-560, -310)`, para que se vea arriba a la izquierda.

**Controles.** El script usa acciones de entrada en vez de teclas fijas. Creálas en **Project → Project Settings → Input Map**: escribí el nombre en **Add New Action**, hacé clic en **Add** y después, con el **+** de cada acción, asignale una tecla. Las teclas son una sugerencia; los nombres tienen que ser exactamente estos:

| Acción         | Tecla sugerida |
| -------------- | -------------- |
| `move_left`    | A              |
| `move_right`   | D              |
| `jump`         | Espacio        |
| `color_blue`   | 1              |
| `color_green`  | 2              |
| `color_red`    | 3              |
| `color_violet` | 4              |

**Animaciones.** El `AnimatedSprite2D` del jugador necesita una animación quieta y una en movimiento por cada color, con estos nombres exactos (el código los arma uniendo `"Idle_"` o `"Move_"` con el color):

`Idle_Blue`, `Move_Blue`, `Idle_Green`, `Move_Green`, `Idle_Red`, `Move_Red`, `Idle_Purple`, `Move_Purple`.

Para crearlas, seleccioná el `AnimatedSprite2D` y en **Sprite Frames** elegí **New SpriteFrames**. Hacé clic sobre el recurso para abrir el panel **SpriteFrames** abajo. Renombrá la animación `default` a `Idle_Blue` (doble clic) y creá las otras 7 con el botón **Add Animation**. Después arrastrá las imágenes desde el dock FileSystem al área de cuadros de cada animación:

- Las `Idle_…`: `character_beige_idle.png`.
- Las `Move_…`: `character_beige_walk_a.png` y `character_beige_walk_b.png`.

El pack no trae un personaje de cada color, así que las 8 usan el mismo. El color activo se distingue porque las plataformas de ese color se ven iluminadas y las demás oscurecidas.

## Script Completo

Creá el script con **Inherits** en `CharacterBody2D`, adjuntalo al nodo `Slime` y reemplazá su contenido por este código:

```gdscript
extends CharacterBody2D

@onready var animated_sprite: AnimatedSprite2D = $AnimatedSprite2D
@onready var blue_layer: CanvasItem   = $"../World/TileMapLayer_Blue"
@onready var green_layer: CanvasItem  = $"../World/TileMapLayer_Green"
@onready var red_layer: CanvasItem    = $"../World/TileMapLayer_Red"
@onready var purple_layer: CanvasItem = $"../World/TileMapLayer_Purple"

var Puntos = 0

enum PlayerColor {
    BLUE,
    GREEN,
    RED,
    PURPLE
}

const SPEED         = 200.0
const JUMP_VELOCITY = -450.0

const MASK_BLUE   := 1 << 0
const MASK_GREEN  := 1 << 1
const MASK_RED    := 1 << 2
const MASK_PURPLE := 1 << 3

const VISUAL_BLUE   := 1 << 0
const VISUAL_GREEN  := 1 << 1
const VISUAL_RED    := 1 << 2
const VISUAL_PURPLE := 1 << 3
const VISUAL_COMMON := 1 << 4

var current_color: PlayerColor = PlayerColor.BLUE

func _ready() -> void:
    visibility_layer = VISUAL_COMMON
    set_player_color(PlayerColor.BLUE)

func _physics_process(delta: float) -> void:
    if not is_on_floor():
        velocity += get_gravity() * delta
    if Input.is_action_just_pressed("jump") and is_on_floor():
        velocity.y = JUMP_VELOCITY
    var direction := Input.get_axis("move_left", "move_right")
    if direction:
        velocity.x = direction * SPEED
    else:
        velocity.x = move_toward(velocity.x, 0, SPEED)
    move_and_slide()
    update_animation(direction)

func get_color_name() -> String:
    match current_color:
        PlayerColor.BLUE:   return "Blue"
        PlayerColor.GREEN:  return "Green"
        PlayerColor.RED:    return "Red"
        PlayerColor.PURPLE: return "Purple"
    return "Blue"

func update_animation(direction: float) -> void:
    var color_name := get_color_name()
    if direction != 0:
        animated_sprite.play("Move_" + color_name)
        animated_sprite.flip_h = direction < 0
    else:
        animated_sprite.play("Idle_" + color_name)

func set_player_color(new_color: PlayerColor) -> void:
    current_color = new_color
    match current_color:
        PlayerColor.BLUE:   collision_mask = MASK_BLUE
        PlayerColor.GREEN:  collision_mask = MASK_GREEN
        PlayerColor.RED:    collision_mask = MASK_RED
        PlayerColor.PURPLE: collision_mask = MASK_PURPLE
    update_render_layers()
    update_animation(velocity.x)

func _input(event: InputEvent) -> void:
    if event.is_action_pressed("color_blue"):
        try_set_player_color(PlayerColor.BLUE)
    elif event.is_action_pressed("color_green"):
        try_set_player_color(PlayerColor.GREEN)
    elif event.is_action_pressed("color_red"):
        try_set_player_color(PlayerColor.RED)
    elif event.is_action_pressed("color_violet"):
        try_set_player_color(PlayerColor.PURPLE)

func update_render_layers() -> void:
    blue_layer.modulate   = Color(1, 1, 1, 1.0) if current_color == PlayerColor.BLUE   else Color(0.25, 0.25, 0.25, 0.75)
    green_layer.modulate  = Color(1, 1, 1, 1.0) if current_color == PlayerColor.GREEN  else Color(0.25, 0.25, 0.25, 0.75)
    red_layer.modulate    = Color(1, 1, 1, 1.0) if current_color == PlayerColor.RED    else Color(0.25, 0.25, 0.25, 0.75)
    purple_layer.modulate = Color(1, 1, 1, 1.0) if current_color == PlayerColor.PURPLE else Color(0.25, 0.25, 0.25, 0.75)

func try_set_player_color(new_color: PlayerColor) -> void:
    var previous_color := current_color
    set_player_color(new_color)
    if test_move(global_transform, Vector2.ZERO, null, 0.08, true):
        set_player_color(previous_color)
```

- **Constantes `MASK_*`:** una capa de física por color: `MASK_BLUE` a `MASK_PURPLE` son las capas 1 a 4. Al cambiar de color, `set_player_color()` reemplaza la `collision_mask` para que el jugador solo choque con las plataformas de ese color (se explica en detalle en [Configuración de layers de colisiones](../clase-12-layers-colisiones/configuracion-colisiones.md), en el capítulo siguiente).
- **Constantes `VISUAL_*`:** las capas de render del demo, de la 1 (`VISUAL_BLUE`) a la 5 (`VISUAL_COMMON`). El script solo usa `VISUAL_COMMON`, para poner al jugador en la capa 5. Las demás sirven de referencia de en qué capa está cada `TileMapLayer`.
- **Movimiento y salto:** `get_gravity()` devuelve la gravedad del proyecto y se suma a la velocidad mientras el jugador está en el aire. El salto solo funciona si está tocando el piso (`is_on_floor()`), y `JUMP_VELOCITY` es negativo porque en Godot la `y` crece hacia abajo.
- **`update_animation()`:** arma el nombre de la animación según el color y si el jugador se mueve (`"Move_Blue"`, `"Idle_Red"`, etc.), y da vuelta el sprite con `flip_h` cuando va hacia la izquierda.
- **`update_render_layers()`:** a pesar del nombre, **no cambia capas de render**. Cambia el `modulate` (el color) de cada `TileMapLayer`: la del color actual queda normal y las demás se oscurecen y se vuelven un poco transparentes.
- **`try_set_player_color()`:** evita que el jugador quede trabado. Cambia el color y, con `test_move()`, pregunta si en esa posición el jugador estaría superpuesto a una plataforma del color nuevo. Si es así, vuelve al color anterior. El último parámetro (`true`) es necesario para que la superposición cuente como choque; sin él, con un movimiento de `Vector2.ZERO` la función devuelve siempre `false`.
- **`Puntos`:** el contador de monedas. Lo suma el script de la moneda.
