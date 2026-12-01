# Desplazamiento del jugador

## Configurar los controles (Input Map)

Antes de programar el script, hay que definir las acciones de movimiento que el código va a usar. Godot no las trae creadas por defecto:

1. Ir a **Proyecto → Configuración del Proyecto → Input Map**.
2. En el campo de texto, escribir `move_forward` y hacer clic en **Add**.
3. Al lado de la acción recién creada, hacer clic en el ícono **+** para asignarle una tecla (por ejemplo, `W`).
4. Repetir el mismo proceso para el resto de las acciones:
   - `move_back` → tecla `S`
   - `move_left` → tecla `A`
   - `move_right` → tecla `D`

![inputMap](../images/img-clase5/image11.png)

Sin este paso, al ejecutar el juego la consola va a mostrar errores del tipo `The InputMap action "move_forward" doesn't exist`, y el jugador no se va a poder mover.

## Script ControlJugador

Este script controla el desplazamiento del jugador y la rotación horizontal del cuerpo (mirar izquierda/derecha). Se asigna al nodo raíz del jugador (`RigidBody3D`).

```gdscript
extends RigidBody3D

@onready var camara = $CameraPivot/Camera3D
@export var velocidad := 4.0
@export var sensibilidad := 0.001

func _ready():
    Input.set_mouse_mode(Input.MOUSE_MODE_CAPTURED)

func _unhandled_input(event):
    if event is InputEventMouseMotion:
        rotate_y(-event.relative.x * sensibilidad)

    if event is InputEventKey and event.pressed and event.keycode == KEY_ESCAPE:
        Input.set_mouse_mode(Input.MOUSE_MODE_VISIBLE)

func _physics_process(_delta):
    var dir = Vector3.ZERO

    if Input.is_action_pressed("move_forward"):
        dir.z -= 1

    if Input.is_action_pressed("move_back"):
        dir.z += 1

    if Input.is_action_pressed("move_left"):
        dir.x -= 1

    if Input.is_action_pressed("move_right"):
        dir.x += 1

    dir = dir.normalized()

    var movimiento = (transform.basis * dir).normalized() * velocidad

    linear_velocity.x = movimiento.x
    linear_velocity.z = movimiento.z
```

- **`Input.set_mouse_mode(Input.MOUSE_MODE_CAPTURED)`:** oculta el cursor del mouse y lo fija al centro de la pantalla. Esto es lo que permite leer el movimiento del mouse (`event.relative`) de forma continua, sin que el cursor se escape de la ventana del juego.
- **`Input.set_mouse_mode(Input.MOUSE_MODE_VISIBLE)`:** vuelve a mostrar el cursor y libera el mouse (se activa al presionar **Escape**).
- **`rotate_y(-event.relative.x * sensibilidad)`:** el movimiento horizontal del mouse rota el cuerpo del jugador sobre el eje Y. Esto es necesario para que, al moverse hacia adelante, el jugador avance hacia donde está mirando.
- **`_physics_process()`:** revisa en cada paso de física si están presionadas `move_forward`, `move_back`, `move_left` y `move_right`, y con eso arma el vector `dir` con la dirección deseada, en el espacio local del jugador.
- **`transform.basis * dir`:** convierte esa dirección local en una dirección global, según hacia dónde está rotado el jugador en ese momento (así "adelante" siempre significa "hacia donde estoy mirando").
- **`linear_velocity.x` y `linear_velocity.z`:** se actualizan con el movimiento calculado. Notar que **no se toca `linear_velocity.y`**, para no interferir con la gravedad ni con un futuro salto, que Godot maneja de forma independiente en ese eje.

## Bloqueo de rotación

Al ser un `RigidBody3D`, el jugador podría volcarse o girar de forma no deseada por la física del motor (por ejemplo, al chocar contra algo). Para evitarlo, hay que bloquear la rotación en los ejes angulares X, Y y Z desde el Inspector:

1. Seleccionar el nodo `RigidBody3D` del jugador.
2. En el Inspector, ir a la sección **Axis Lock**.
3. Activar `Angular X`, `Angular Y` y `Angular Z`.

Así el jugador se puede mover y la cámara puede rotar (porque eso se maneja aparte, por script), pero el cuerpo físico no se cae ni gira solo.

![Bloqueo de rotación](../images/img-clase5/image1.png)
