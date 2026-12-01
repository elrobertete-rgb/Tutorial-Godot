# Variables Modificables desde el Editor

Para facilitar la configuración del controlador del personaje, las variables que determinan el comportamiento del movimiento se pueden declarar con la anotación `@export`.

Reemplazá las declaraciones de `SPEED`, `JUMP_VELOCITY`, `ACCELERATION` y `FRICTION` por estas:

```gdscript
@export var SPEED: float = 150.0
@export var JUMP_VELOCITY: float = -300.0
@export var ACCELERATION: float = 1200.0
@export var FRICTION: float = 1500.0
@export var COYOTE_TIME: float = 0.25
@export var JUMP_BUFFER_TIME: float = 0.1
```

Para que se usen los tiempos, cambiá `coyote_timer.start(0.25)` por `coyote_timer.start(COYOTE_TIME)` y `jump_buffer_timer.start(0.1)` por `jump_buffer_timer.start(JUMP_BUFFER_TIME)`.

Esto permite modificar parámetros como la velocidad, la fuerza del salto, la aceleración, la fricción y la duración del Coyote Time y del Jump Buffer directamente desde la pestaña **Inspector** de Godot, sin necesidad de editar el código del script.

De esta manera, es posible ajustar el movimiento de forma rápida durante las pruebas del juego.

![Variables visibles en el Inspector de Godot](../images/img-claseMovimientoGodot/29-export-inspector.png)

## Variables con Rango (@export_range)

Con `@export` suelta se puede escribir cualquier número en el Inspector, incluso uno que rompa el movimiento (por ejemplo, un tiempo negativo). Con `@export_range` se fija un mínimo, un máximo y un paso, y el Inspector muestra una barra deslizante (slider) para elegir el valor:

```gdscript
@export_range(mínimo, máximo, paso) var NOMBRE: float = valor_inicial
```

Reemplazá las declaraciones anteriores por estas:

```gdscript
@export_range(50, 300, 10) var SPEED: float = 150.0
@export_range(-600, -100, 10) var JUMP_VELOCITY: float = -300.0
@export_range(100, 3000, 100) var ACCELERATION: float = 1200.0
@export_range(100, 3000, 100) var FRICTION: float = 1500.0
@export_range(0.0, 0.5, 0.01, "suffix:s") var COYOTE_TIME: float = 0.25
@export_range(0.0, 0.5, 0.01, "suffix:s") var JUMP_BUFFER_TIME: float = 0.1
```

Los valores iniciales son los de siempre y quedan dentro de cada rango. `"suffix:s"` agrega la unidad (segundos) al lado del número.

> **Nota:** con `"or_less"` y `"or_greater"` (por ejemplo, `@export_range(0, 100, 1, "or_greater")`) se pueden escribir a mano valores fuera del rango; el rango solo limita el slider.

## Script Final

Así queda el script de `Player` con todas las mecánicas del capítulo, usando `@export_range`:

```gdscript
extends CharacterBody2D

@export_range(50, 300, 10) var SPEED: float = 150.0
@export_range(-600, -100, 10) var JUMP_VELOCITY: float = -300.0
@export_range(100, 3000, 100) var ACCELERATION: float = 1200.0
@export_range(100, 3000, 100) var FRICTION: float = 1500.0
@export_range(0.0, 0.5, 0.01, "suffix:s") var COYOTE_TIME: float = 0.25
@export_range(0.0, 0.5, 0.01, "suffix:s") var JUMP_BUFFER_TIME: float = 0.1

@onready var coyote_timer: Timer = $CoyoteTimer
var left_floor: bool = false
var jumped: bool = false
@onready var jump_buffer_timer: Timer = $JumpBufferTimer

func _physics_process(delta: float) -> void:
    if not is_on_floor():
        velocity += get_gravity() * delta
        if not left_floor:
            left_floor = true
            coyote_timer.start(COYOTE_TIME)
    else:
        left_floor = false
        jumped = false
        coyote_timer.stop()
        if not jump_buffer_timer.is_stopped():
            jump()
            jump_buffer_timer.stop()

    if Input.is_action_just_pressed("jump"):
        if can_jump():
            jump()
        else:
            jump_buffer_timer.start(JUMP_BUFFER_TIME)

    if Input.is_action_just_released("jump") and velocity.y < 0:
        velocity.y /= 2

    var direction := Input.get_axis("move_left", "move_right")

    if direction:
        velocity.x = move_toward(velocity.x, direction * SPEED, ACCELERATION * delta)
    else:
        velocity.x = move_toward(velocity.x, 0, FRICTION * delta)

    move_and_slide()

func can_jump() -> bool:
    if jumped:
        return false
    if is_on_floor():
        return true
    if not coyote_timer.is_stopped():
        return true
    return false

func jump() -> void:
    velocity.y = JUMP_VELOCITY
    jumped = true
```

## Proyecto terminado

El proyecto del capítulo, con sliders para modificar en tiempo real los valores del movimiento y ver cómo cada uno cambia la sensación: [Proyecto terminado](https://drive.google.com/file/d/1HhHeJ-96J_BS_QCDIUzjumxVSixhpbbE/view?usp=sharing).

![Demo del proyecto con sliders en tiempo real](../images/img-claseMovimientoGodot/30-demo-proyecto-sliders.gif)
