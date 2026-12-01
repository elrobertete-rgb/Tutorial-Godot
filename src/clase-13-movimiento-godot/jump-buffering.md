# Jump Buffering

Jump Buffering es una técnica de diseño que permite al jugador presionar el botón de salto unos milisegundos antes de que el personaje esté en el suelo, y que el juego almacene ese salto para realizarlo automáticamente cuando el personaje aterriza.

Al igual que el Coyote Time, su función es mejorar la fluidez de los controles y evitar las pulsaciones perdidas. Esto es especialmente importante cuando el juego hace énfasis en la precisión con los saltos.

![Demo de Jump Buffering](../images/img-claseMovimientoGodot/35-jump-buffering.gif)

## Paso 1 — Función `jump()`

Al final del script, agregá esta función:

```gdscript
func jump() -> void:
    velocity.y = JUMP_VELOCITY
    jumped = true
```

- **`jump()`:** reúne las dos líneas del salto, para poder llamarlas desde distintos puntos del script. El jump buffering la necesita para saltar también al aterrizar.

En `_physics_process()`, las dos líneas del salto se reemplazan por la llamada a `jump()`:

```gdscript
    if Input.is_action_just_pressed("jump") and can_jump():
        jump()
```

## Paso 2 — Timer

Seleccioná `Player` y agregale un hijo `Timer` llamado `JumpBufferTimer`. En su Inspector, activá **One Shot**, igual que con `CoyoteTimer`. Sin esa opción, el timer vuelve a empezar solo y el salto guardado se haría en cualquier aterrizaje.

![Árbol de nodos con JumpBufferTimer](../images/img-claseMovimientoGodot/14-buffer-paso2-variable.png)

Debajo de las otras variables, agregá:

```gdscript
@onready var jump_buffer_timer: Timer = $JumpBufferTimer
```

- **`jump_buffer_timer`:** el timer que controla cuánto tiempo se guarda el salto.

## Paso 3 — Validación con Buffer

En `_physics_process()`, reemplazá el bloque del salto por este:

```gdscript
    if Input.is_action_just_pressed("jump"):
        if can_jump():
            jump()
        else:
            jump_buffer_timer.start(0.1)
```

- **`jump_buffer_timer.start(0.1)`:** si el jugador puede saltar, salta. Si no, el salto se guarda durante 0.1 segundos.

## Paso 4 — Ejecución Automática al Aterrizar

Dentro del `else:` del bloque de la gravedad, debajo de `coyote_timer.stop()`, agregá las tres últimas líneas:

```gdscript
    else:
        left_floor = false
        jumped = false
        coyote_timer.stop()
        if not jump_buffer_timer.is_stopped():
            jump()
            jump_buffer_timer.stop()
```

- **`jump_buffer_timer.is_stopped()`:** al tocar el piso, si el timer sigue activo, el jugador había apretado saltar hace poco. Se hace el salto guardado y se detiene el timer.

## Script Completo

```gdscript
extends CharacterBody2D

var SPEED = 150.0
var JUMP_VELOCITY = -300.0

@onready var coyote_timer: Timer = $CoyoteTimer
var left_floor: bool = false
var jumped: bool = false
@onready var jump_buffer_timer: Timer = $JumpBufferTimer

func _physics_process(delta: float) -> void:
    if not is_on_floor():
        velocity += get_gravity() * delta
        if not left_floor:
            left_floor = true
            coyote_timer.start(0.25)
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
            jump_buffer_timer.start(0.1)

    var direction := Input.get_axis("move_left", "move_right")

    if direction:
        velocity.x = direction * SPEED
    else:
        velocity.x = move_toward(velocity.x, 0, SPEED)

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

**Para probarlo:** en el aire, presioná saltar justo antes de tocar el piso. El personaje tiene que volver a saltar apenas aterriza.
