# Scripts de Moneda y Enemigo

## Moneda

**El nodo.** En la escena `Main`:

1. Agregá un `Node2D` hijo de `Main` llamado `Coins`. Va a contener todas las monedas.
2. Dentro de `Coins`, agregá un `Area2D` llamado `Coin`
   - **Collision → Layer:** solo la 6 (_Monedas_).
   - **Collision → Mask:** solo la 5 (_Jugador_).
3. Agregale un hijo `Sprite2D` con **Texture** `coin_gold.png` y **Scale** `(0.5, 0.5)`.
4. Agregale un hijo `CollisionShape2D` con **New CircleShape2D** de **Radius** `10`.

**El script.** Creá el script con **Inherits** en `Area2D`, adjuntalo a `Coin` y pegá este código. Cuando funcione, hacé más monedas duplicando `Coin` con `Ctrl+D` (el script y la forma se copian con ella).

```gdscript
extends Area2D

@onready var slime: CharacterBody2D = $"../../Slime"
@onready var label_puntos: Label = slime.get_node("Camera2D/Label_Puntos")

var recogida = false

func _ready() -> void:
    body_entered.connect(_on_body_entered)

func _on_body_entered(body: Node2D) -> void:
    recoger()

func recoger():
    if recogida:
        return
    recogida = true
    visible = false
    slime.Puntos += 1
    label_puntos.text = "Puntos: " + str(slime.Puntos)
    $CollisionShape2D.set_deferred("disabled", true)
```

- **`recoger()`:** cuando un cuerpo entra en la moneda, la oculta, suma un punto al jugador y actualiza el texto de `Label_Puntos`.
- **`recogida`:** evita que la misma moneda sume dos veces si la señal se dispara de nuevo antes de desactivarse.
- **`set_deferred("disabled", true)`:** apaga la colisión de la moneda. Se usa `set_deferred` porque Godot no deja cambiarla en medio de una colisión.
- **La moneda no revisa quién la tocó:** funciona porque en el Inspector su **Mask** tiene marcada solo la capa _Jugador_, así que ningún otro cuerpo la activa (ver [Layers de Colisiones](../clase-12-layers-colisiones/introduccion-colisiones.md)).

## Enemigo

**El nodo.** En la escena `Main`:

1. Agregá un `CharacterBody2D` hijo de `Main` llamado `Enemy`.
   - **Collision → Layer:** solo la 7 (_Enemigos_).
   - **Collision → Mask:** solo la 3 (_Rojo_), para que camine sobre las plataformas rojas.
2. Agregale un hijo `AnimatedSprite2D`. En **Sprite Frames** elegí **New SpriteFrames**, renombrá la animación `default` a `Move_Red` y arrastrale `slime_fire_walk_a.png` y `slime_fire_walk_b.png`.
3. Agregale un hijo `CollisionShape2D` con **New RectangleShape2D** de **Size** `(56, 48)` y **Position** `(0, 8)`.
4. Agregale un hijo `Area2D` (detecta al jugador):
   - **Collision → Layer:** desmarcala entera.
   - **Collision → Mask:** solo la 5 (_Jugador_).
   - Hijo `CollisionShape2D` con **New RectangleShape2D** de **Size** `(64, 52)` y **Position** `(0, 8)`, un poco más grande que el cuerpo.
5. Agregale dos hijos `RayCast2D` llamados `RayCast2D_Left` y `RayCast2D_Right`:
   - **Target Position:** `(-40, 0)` en el izquierdo y `(40, 0)` en el derecho.
   - **Collision Mask:** solo la 3 (_Rojo_), para que detecten las paredes rojas.

**El script.** Creá el script con **Inherits** en `CharacterBody2D`, adjuntalo a `Enemy` y pegá este código:

```gdscript
extends CharacterBody2D

@onready var ray_left: RayCast2D       = $RayCast2D_Left
@onready var ray_right: RayCast2D      = $RayCast2D_Right
@onready var animated_sprite: AnimatedSprite2D = $AnimatedSprite2D

const SPEED   := 90.0
const GRAVITY := 900.0

var direction := -1

func _ready() -> void:
    $Area2D.body_entered.connect(_on_area_2d_body_entered)
    animated_sprite.play("Move_Red")

func _on_area_2d_body_entered(body: Node2D) -> void:
    if body is CharacterBody2D:
        get_tree().reload_current_scene()

func _physics_process(delta: float) -> void:
    if not is_on_floor():
        velocity.y += GRAVITY * delta
    if direction == -1 and ray_left.is_colliding():
        direction = 1
    elif direction == 1 and ray_right.is_colliding():
        direction = -1
    velocity.x = direction * SPEED
    animated_sprite.flip_h = direction < 0
    animated_sprite.play("Move_Red")
    move_and_slide()
```

- **`_physics_process()`:** el enemigo camina hacia los costados y da la vuelta cuando el `RayCast2D` del lado hacia el que avanza detecta una pared. Se explica en detalle en el capítulo siguiente, en [RayCast2D](../clase-12-layers-colisiones/raycast.md).
- **`_on_area_2d_body_entered()`:** el `Area2D` hijo detecta cuando el jugador lo toca, y `reload_current_scene()` reinicia el nivel desde el principio (los puntos también vuelven a cero).
- **`body is CharacterBody2D`:** solo comprueba que sea un personaje, no que sea el jugador. Funciona porque la **Mask** de ese `Area2D` tiene marcada solo la capa _Jugador_.

Con esto ya está todo: volvé a [Armado de la Escena](introduccion-rendering.md#armado-de-la-escena), paso 6, para poner `Main.tscn` como escena principal y ejecutar el juego.
