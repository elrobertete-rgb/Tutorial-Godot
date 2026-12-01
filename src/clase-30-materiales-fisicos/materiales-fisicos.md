# Materiales Físicos

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Comprender las propiedades de los materiales físicos (bounce, fricción).
> - Configurar el rebote y la fricción de un material.
> - Aplicar materiales físicos a cuerpos 3D.
>
> **Requisitos previos:** nociones de física de cuerpos rígidos en Godot (ver [Física y colisiones](../clase-34-sistema-nodos/fisica-colisiones.md)).

En este capítulo se ve el rebote y la fricción de dos maneras. En este archivo se programan a mano en un `CharacterBody2D`. En [Physics Material](physics-material.md) se configuran con el recurso que Godot trae para eso, en [Distintas superficies](superficies.md) se aplica a varios pisos, y en [Materiales físicos en 3D](materiales-3d.md) se aplica lo mismo a cuerpos 3D.

## Descargar la pelota

Todas las prácticas usan la misma imagen de pelota, del pack gratuito [Rolling Ball Assets](https://opengameart.org/content/rolling-ball-assets) de Kenney. Descargá `rolling-ball-assets.zip`, descomprimilo y arrastrá `PNG/Default/ball_blue_large.png` al panel **Sistema de Archivos** de tu proyecto. Es una pelota azul de 64 × 64 píxeles.

Las plataformas y obstáculos se hacen con el `icon.svg` que trae todo proyecto de Godot.

## Bounce (Rebote)

- Es la propiedad que define la elasticidad de un material durante una colisión.
- Determina si la velocidad perpendicular a la superficie se conserva o se invierte tras el impacto.
- Controla la altura y la energía con la que un objeto rebota hacia atrás.

En esta práctica la pelota rebota en las paredes de la ventana. El rebote se programa con código.

**1. Crear las escenas.** Creá tres escenas: una **Escena 2D** llamada `Game`, otra con raíz `CharacterBody2D` llamada `Pelota` y otra con raíz `StaticBody2D` llamada `Paredes`.

![Bounce](../images/Imagenes-MaterialesFisicos/image12.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image13.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image14.png)

**2. Guardarlas en carpetas.** En el **Sistema de Archivos**, creá las carpetas `Scenes` y `Scripts`. Guardá las tres escenas en `Scenes`: `game.tscn`, `pelota.tscn` y `paredes.tscn`.

![Bounce](../images/Imagenes-MaterialesFisicos/image15.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image16.png)

**3. La pelota.** Abrí `pelota.tscn`. El nodo `Pelota` muestra una advertencia: a un `CharacterBody2D` le falta una forma de colisión.

![Bounce](../images/Imagenes-MaterialesFisicos/image17.png)

1. Agregale un hijo `Sprite2D` y, en **Texture**, arrastrá `ball_blue_large.png`. El sprite es solo lo que se ve: la advertencia sigue, porque todavía no hay forma de colisión.

   ![Bounce](../images/Imagenes-MaterialesFisicos/image18.png)

   ![Bounce](../images/Imagenes-MaterialesFisicos/image19.png)

   ![Bounce](../images/Imagenes-MaterialesFisicos/image20.png)

2. Agregale un hijo `CollisionShape2D`. En **Shape** elegí **Nuevo CircleShape2D** y poné **Radius** en `32`, para que coincida con el borde de la pelota. Ahora la advertencia desaparece: la forma define el perímetro con el que la pelota choca.

   ![Bounce](../images/Imagenes-MaterialesFisicos/image21.png)

   ![Bounce](../images/Imagenes-MaterialesFisicos/image22.png)

   ![Bounce](../images/Imagenes-MaterialesFisicos/image23.jpeg)

   ![Bounce](../images/Imagenes-MaterialesFisicos/image24.png)

**4. Instanciar la pelota en `Game`.** Si ejecutás ahora, no aparece nada: la pelota no está en la escena principal. Abrí `game.tscn` y arrastrá `pelota.tscn` desde el **Sistema de Archivos** sobre el nodo `Game`.

![Bounce](../images/Imagenes-MaterialesFisicos/image26.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image27.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image25.png)

Al ejecutar, la pelota aparece en la esquina de arriba a la izquierda, porque está en la posición `(0, 0)`, el borde de la ventana.

![Bounce](../images/Imagenes-MaterialesFisicos/image28.png)

Se puede mover a mano al centro de la ventana, pero es mejor calcular el centro desde el código, como se hace en el paso siguiente.

![Bounce](../images/Imagenes-MaterialesFisicos/image29.jpeg)

**5. Script de la pelota.** En `pelota.tscn`, hacé clic derecho sobre `Pelota` → **Añadir Script…** y guardalo en la carpeta `Scripts` como `pelota.gd`.

![Bounce](../images/Imagenes-MaterialesFisicos/image30.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image31.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image32.png)

Reemplazá su contenido por este código:

```gdscript
extends CharacterBody2D

var screen_size: Vector2
const Initial_Speed: int = 360
const Speed = Initial_Speed
var Direction: Vector2

func _ready() -> void:
	screen_size = get_viewport_rect().size
	position = Vector2(screen_size.x / 2, screen_size.y / 2)
	Direction = get_random_direction()

func _physics_process(delta: float):
	var collision = move_and_collide(Speed * Direction * delta)

func get_random_direction() -> Vector2:
	var new_direction = Vector2()
	new_direction.x = [1, -1].pick_random()
	new_direction.y = randf_range(-1, 1)
	return new_direction.normalized()
```

- **Variables:** `screen_size` guarda el tamaño de la ventana, `Speed` es la velocidad y `Direction` la dirección en la que se mueve la pelota.
- **`_ready()`:** lee el tamaño de la ventana, pone la pelota en el centro y le da una dirección al azar.
- **`_physics_process()`:** mueve la pelota en cada frame de física con `move_and_collide()`.
- **`get_random_direction()`:** elige al azar si la pelota sale hacia la izquierda o la derecha (`x` vale `1` o `-1`) y un ángulo vertical (`y` entre `-1` y `1`).

Al ejecutar, la pelota se va de la pantalla porque no tiene con qué chocar.

![Bounce](../images/Imagenes-MaterialesFisicos/image34.jpeg)

**6. Las paredes.** Abrí `paredes.tscn`. El nodo `Paredes` tiene la misma advertencia que tenía la pelota.

![Bounce](../images/Imagenes-MaterialesFisicos/image35.png)

Agregale cuatro hijos `CollisionShape2D` llamados `Arriba`, `Abajo`, `Izquierda` y `Derecha`. A cada uno, en **Shape**, asignale un **Nuevo RectangleShape2D** y ubicalo en un borde de la ventana (que mide 1152 × 648 píxeles):

| Pared | **Size** del rectángulo | **Position** |
| --- | --- | --- |
| `Arriba` | `1152 × 20` | `(576, -10)` |
| `Abajo` | `1152 × 20` | `(576, 658)` |
| `Izquierda` | `20 × 648` | `(-10, 324)` |
| `Derecha` | `20 × 648` | `(1162, 324)` |

![Bounce](../images/Imagenes-MaterialesFisicos/image36.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image37.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image38.jpeg)

**7. Instanciar las paredes.** En `game.tscn`, arrastrá `paredes.tscn` sobre el nodo `Game`, igual que con la pelota.

![Bounce](../images/Imagenes-MaterialesFisicos/image39.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image40.png)

![Bounce](../images/Imagenes-MaterialesFisicos/image41.png)

Al ejecutar, la pelota choca con una pared y se queda quieta: `move_and_collide()` la frena al tocar algo, pero nadie le dice que cambie de dirección.

![Bounce](../images/Imagenes-MaterialesFisicos/image42.jpeg)

**8. Agregar el rebote.** En `pelota.gd`, cambiá `_physics_process()` para que, cuando haya una colisión, la dirección rebote sobre la superficie:

```gdscript
func _physics_process(delta: float):
	var collision = move_and_collide(Speed * Direction * delta)
	if collision:
		Direction = Direction.bounce(collision.get_normal())
```

`collision.get_normal()` es la dirección perpendicular a la pared que se tocó, y `bounce()` refleja la dirección sobre ella, como una pelota de verdad. Ahora la pelota rebota en las cuatro paredes.

![Bounce](../images/Imagenes-MaterialesFisicos/image44.jpeg)

**Opcional: obstáculos.** Se pueden agregar figuras para que la pelota rebote en ellas: con un `Polygon2D` se dibuja la figura y con un `CollisionPolygon2D`, dentro de un `StaticBody2D`, se le da colisión.

![Bounce](../images/Imagenes-MaterialesFisicos/image45.jpeg)

## Friction (Fricción)

- Es una propiedad física que permite simular la resistencia al desplazamiento entre superficies en contacto.
- Se puede usar para que los objetos reduzcan la velocidad de manera gradual.
- O para que se detengan al tocar una pared o un suelo.

![Friction](../images/Imagenes-MaterialesFisicos/image47.jpeg)

En esta práctica la fricción se simula **con código** en un `CharacterBody2D`, para entender cómo funciona. No es la fricción del Physics Material, que se ve en el archivo siguiente y solo actúa sobre `RigidBody2D` y `StaticBody2D`.

**1. Las escenas.** Se usan tres escenas, armadas igual que en la práctica anterior:

1. **`Game`:** contiene una instancia de `Pelota`, una instancia de `Piso` (los obstáculos) y un `StaticBody2D` con un `CollisionShape2D` largo abajo de todo, que hace de suelo.

   ![Friction](../images/Imagenes-MaterialesFisicos/image50.png)

   ![Friction](../images/Imagenes-MaterialesFisicos/image53.png)

   En la captura el suelo es un `Area2D`, pero un `Area2D` solo detecta cuerpos y no los frena: la pelota lo atravesaría. Tiene que ser un `StaticBody2D`.

2. **`Pelota`:** un `CharacterBody2D` con `Sprite2D` (`ball_blue_large.png`) y `CollisionShape2D` (`CircleShape2D` de **Radius** `32`).

   ![Friction](../images/Imagenes-MaterialesFisicos/image48.png)

   ![Friction](../images/Imagenes-MaterialesFisicos/image51.png)

3. **`Piso` (obstáculos):** un `StaticBody2D` llamado `Obstaculos`, guardado como `piso.tscn`. Cada plataforma es un `Sprite2D` con `icon.svg`, estirado con **Transform → Scale** hasta que quede como una barra, más un `CollisionShape2D` con un `RectangleShape2D` del mismo tamaño. Acomodalas y rotalas como en la imagen, con algunas en pendiente.

   ![Friction](../images/Imagenes-MaterialesFisicos/image49.png)

   ![Friction](../images/Imagenes-MaterialesFisicos/image52.png)

**2. Crear las acciones.** El script usa tres acciones que hay que crear. En **Proyecto → Configuración del Proyecto → Mapa de Entrada**, agregá `Derecha` (flecha derecha), `Izquierda` (flecha izquierda) y `Saltar` (barra espaciadora).

**3. Script de la pelota.** En `pelota.tscn`, agregale a `Pelota` un script y guardalo en `Scripts`.

![Friction](../images/Imagenes-MaterialesFisicos/image54.png)

![Friction](../images/Imagenes-MaterialesFisicos/image55.png)

![Friction](../images/Imagenes-MaterialesFisicos/image56.png)

Reemplazá su contenido por este código:

```gdscript
extends CharacterBody2D

@export var radio: float = 32.0
const gravity: float = 600.0
const JUMP_VELOCITY = -385.0

var speed = 100.0
var friction: float = 1.4
var acceleration: float = 50.0

func _physics_process(delta: float) -> void:
	var input: float = Input.get_action_strength("Derecha") - Input.get_action_strength("Izquierda")
	var velocityweight: float = delta * (acceleration if input else friction)
	if input != 0:
		velocity.x = lerp(velocity.x, input * speed, velocityweight)
	else:
		velocity.x = lerp(velocity.x, 0.0, delta * friction)
	if is_on_floor():
		var normal = get_floor_normal()
		if abs(normal.x) > 0.1:
			velocity.x += normal.x * gravity * 1.0 * delta
	if is_on_floor() and Input.is_action_just_pressed("Saltar"):
		velocity.y = JUMP_VELOCITY
	velocity.y += gravity * delta
	rotation += velocity.x / radio * delta
	move_and_slide()
```

- **Variables:**
  - `speed` es la velocidad máxima a la que se mueve la pelota.
  - `acceleration` es qué tan rápido llega a esa velocidad al apretar una flecha.
  - `friction` es qué tan rápido la velocidad baja hasta 0 cuando no se aprieta nada.
  - `radio` es el radio de la pelota, que se usa para que gire al rodar.
- **`input`:** vale `1` con la flecha derecha, `-1` con la izquierda y `0` si no se aprieta nada.
- **`velocityweight`:** usa `acceleration` si se está apretando una flecha y `friction` si no. `lerp()` acerca la velocidad poco a poco a la velocidad buscada (`input * speed`) o a 0.
- **Pendientes:** si el piso está inclinado (`get_floor_normal()` no apunta derecho hacia arriba), se suma velocidad hacia abajo de la pendiente, y la pelota rueda.
- **Salto:** al apretar `Saltar` estando en el piso, la pelota salta con `JUMP_VELOCITY`. La gravedad la vuelve a bajar.

**4. Probar.** Ejecutá el proyecto:

![Friction](../images/Imagenes-MaterialesFisicos/image58.jpeg)

- Sobre una superficie plana, la pelota no se mueve sola.
- En una pendiente, rueda hasta que choca con algo o llega a una superficie plana.
- Si intentás subir una pendiente, la pelota siempre tiende a bajar.
- Con `friction` en `1.4` la pelota frena rápido. Con `0.1` sigue rodando mucho más.

## Créditos de Assets

- **Pelota:** "Rolling Ball Assets", de Kenney ([OpenGameArt](https://opengameart.org/content/rolling-ball-assets)). Licencia CC0. Archivo usado: `PNG/Default/ball_blue_large.png`.
