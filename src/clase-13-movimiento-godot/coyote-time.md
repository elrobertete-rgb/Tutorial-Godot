# Coyote Time

Ya vimos cómo implementar los movimientos básicos para un juego en Godot.

Sin embargo, en los juegos de plataformas, los movimientos no se basan únicamente en velocidad y gravedad, sino que se usan diversas técnicas para mejorar el sentimiento del jugador y para que el personaje se mueva de forma más natural y precisa. La primera que vamos a ver es el Coyote Time.

Coyote Time es una técnica de diseño donde al jugador se le dan unos milisegundos extra para realizar un salto después de haber salido de una plataforma. Esta técnica sirve para que los controles se sientan más fluidos y compensa el tiempo de reacción del jugador para evitar frustración.

![Demo de Coyote Time](../images/img-claseMovimientoGodot/34-coyote-time.gif)

Todo se agrega al script de `Player` del [movimiento básico](introduccion.md#movimiento-básico). Al final de esta página está el script completo.

## Paso 1 — Variables y Timer

Seleccioná `Player` y agregale un hijo `Timer` llamado `CoyoteTimer`. En su Inspector, activá **One Shot**.

> **One Shot es obligatorio.** Sin esa opción, el timer vuelve a empezar solo cada vez que termina, y el jugador podría saltar en el aire en cualquier momento de la caída.

![Árbol de nodos con CoyoteTimer](../images/img-claseMovimientoGodot/08-coyote-paso1-inspector-timer.png)

En el script del jugador, debajo de `SPEED` y `JUMP_VELOCITY`, agregá:

```gdscript
@onready var coyote_timer: Timer = $CoyoteTimer
var left_floor: bool = false
var jumped: bool = false
```

- **`coyote_timer`:** el timer que controla si el jugador todavía está a tiempo de saltar después de salir del piso.
- **`left_floor`:** indica si el jugador ya salió del piso.
- **`jumped`:** indica si el jugador ya saltó.

## Paso 2 — Función `can_jump()`

Al final del script, agregá esta función:

```gdscript
func can_jump() -> bool:
    if jumped:
        return false
    if is_on_floor():
        return true
    if not coyote_timer.is_stopped():
        return true
    return false
```

- **`can_jump()`:** devuelve si el jugador puede saltar. Si ya saltó (`jumped`), no puede: así no usa el Coyote Time más de una vez antes de tocar el piso. Si está en el piso o si el `coyote_timer` sigue activo, puede.

## Paso 3 — Verificación en `_physics_process()`

En `_physics_process()`, reemplazá el bloque de la gravedad por este:

```gdscript
    if not is_on_floor():
        velocity += get_gravity() * delta
        if not left_floor:
            left_floor = true
            coyote_timer.start(0.25)
    else:
        left_floor = false
        jumped = false
        coyote_timer.stop()
```

- **En el aire:** se aplica la gravedad. Si el jugador recién salió del piso, `left_floor` pasa a `true` y arranca el `coyote_timer` con 0.25 segundos. Mientras siga activo, el jugador puede saltar aunque no esté en el piso.
- **En el piso:** se reinician `left_floor` y `jumped`, y se detiene el timer. Así el jugador puede volver a saltar.

## Paso 4 — Validación del Salto

En la condición del salto, reemplazá `is_on_floor()` por `can_jump()` y agregá `jumped = true`:

```gdscript
    if Input.is_action_just_pressed("jump") and can_jump():
        velocity.y = JUMP_VELOCITY
        jumped = true
```

- **`can_jump()`:** si el coyote timer está activo, el jugador salta aunque en ese frame no esté en el piso.
- **`jumped = true`:** marca que ya saltó, así no puede volver a usar el Coyote Time hasta tocar el suelo.

**Resultado:**

![Resultado del Coyote Time en acción](../images/img-claseMovimientoGodot/10-resultado-coyote-time.gif)

> **Nota:** Tener en cuenta que en este ejemplo, el tiempo del coyote timer es bastante largo por motivos de demostración.

## Script Completo

```gdscript
extends CharacterBody2D

var SPEED = 150.0
var JUMP_VELOCITY = -300.0

@onready var coyote_timer: Timer = $CoyoteTimer
var left_floor: bool = false
var jumped: bool = false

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

    if Input.is_action_just_pressed("jump") and can_jump():
        velocity.y = JUMP_VELOCITY
        jumped = true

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
```

**Para probarlo:** caminá hacia el hueco del nivel y presioná saltar justo después de salir del borde. El salto tiene que funcionar igual.
