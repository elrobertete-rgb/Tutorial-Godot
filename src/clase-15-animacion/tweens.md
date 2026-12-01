# Tweens

## ¿Qué son los Tweens?

Los Tweens son un sistema de animación basado en código que permite modificar propiedades de un objeto de forma gradual durante un período de tiempo. A diferencia de `AnimationPlayer` (donde las animaciones se crean previamente mediante Keyframes), los Tweens generan las transiciones en tiempo real según lo que ocurre durante la ejecución del juego.

**¿Cuándo utilizarlos?**

- Cuando el resultado depende de acciones del jugador.
- Cuando la posición o el valor de destino no se conoce de antemano.
- Cuando se necesitan animaciones generadas dinámicamente por código.

## Casos de Uso de los Tweens

- **Movimiento hacia objetivos dinámicos:** Proyectiles que persiguen al jugador o monedas que vuelan hacia un contador.
- **Efectos de interfaz (UI Feedback):** Respuestas visuales en botones, como cambios de tamaño, color o transparencia al interactuar con ellos.
- **Secuencias controladas por código:** Encadenar varias acciones consecutivas, como abrir un cofre, mostrar una recompensa y ejecutar una función al finalizar.

## Práctica: Proyectiles Teledirigidos

Diseñaremos un sistema de proyectiles dinámico: un temporizador global hará aparecer proyectiles en el centro del mapa. Cada esfera registrará la posición exacta del personaje en el instante en que aparece y viajará de forma fluida hacia ese punto.

### Paso 0 — Configuración del Jugador

Creá una escena independiente con la siguiente estructura:

```text
Player (CharacterBody2D)  → script con Template "Basic Movement"
├── CollisionShape2D      → RectangleShape2D (Size: 10 x 16, Position: 0, 4)
└── AnimatedSprite2D      → knight.png (8x8, primeros 4 frames, 10 FPS, Loop + Autoplay)
```

![Player](../images/Imagenes-Animacion/image33.png)

- **Script:** al crear el script de `Player`, en **Template** elegí `CharacterBody2D: Basic Movement`. Ya trae el movimiento con las flechas y el salto con Espacio.
- **`CollisionShape2D`:** en **Shape** elegí `New RectangleShape2D`, con **Size** `(10, 16)` y **Position** `(0, 4)`, para que cubra el cuerpo del caballero.
- **`AnimatedSprite2D`:** en `Sprite Frames`, hacé clic en `[empty] → New SpriteFrames`. Abrí el panel `SpriteFrames`, hacé clic en el ícono de cuadrícula (Add frames from spritesheet), seleccioná `knight.png`, configurá `Horizontal: 8, Vertical: 8`, seleccioná los primeros 4 recuadros y añadilos. Activá `Looping` y `Autoplay on Load`.

Guardá la escena como `res://player.tscn` y arrastrala a `Main`, arriba del suelo. El nodo tiene que llamarse `Player`.

### Paso 1 — Estructura de la Escena del Proyectil

Creá una nueva escena independiente y guardala como `res://projectile.tscn`:

```text
Projectile (Area2D)
├── MeshInstance2D    → SphereMesh (Radio: 5, Height: 10)
├── CollisionShape2D  → CircleShape2D (Radio: 5)
└── Timer             → Wait Time: 2s, Autostart: activado
```

![Projectile](../images/Imagenes-Animacion/image34.png)

### Paso 2 — Script y Señales del Proyectil

Añadí este script a `Projectile` y después conectá la señal `timeout()` del Timer al nodo raíz `Projectile`:

```gdscript
extends Area2D

func fly(target_position: Vector2):
    var tween = create_tween()
    tween.tween_property(self, "position", target_position, 1.0)\
        .set_ease(Tween.EASE_IN_OUT)\
        .set_trans(Tween.TRANS_CUBIC)

func _on_timer_timeout() -> void:
    queue_free()
```

- **`fly()`:** la llama la escena principal al instanciar el proyectil. Crea un Tween que mueve la posición del proyectil hasta el objetivo en 1 segundo.
- **`set_ease()`:** define cómo cambia la velocidad: `EASE_IN` (empieza lento y acelera), `EASE_OUT` (empieza rápido y frena), `EASE_IN_OUT` (lento al empezar y al llegar) y `EASE_OUT_IN` (rápido al empezar y al llegar).
- **`set_trans()`:** define la forma de la curva: `TRANS_LINEAR` (velocidad constante), `TRANS_SINE`, `TRANS_CUBIC` (más marcada), `TRANS_BOUNCE` (rebota al final) y `TRANS_ELASTIC` (se pasa y vuelve, como un resorte).

- **`EASE_IN_OUT` y `TRANS_CUBIC`:** sin `set_ease()` ni `set_trans()`, el movimiento es lineal y con velocidad pareja. Con estas dos, el proyectil arranca despacio, acelera y frena al llegar. Probá cambiar `TRANS_CUBIC` por `TRANS_BOUNCE` o `TRANS_ELASTIC` para ver la diferencia. El concepto es el mismo que [Easing](practica-pelota-rebote.md#qué-es-el-easing).
- **`_on_timer_timeout()`:** la función que se genera al conectar la señal del Timer. Destruye el proyectil con `queue_free()`, para liberar procesador y memoria.

### Paso 3 — Generador en la Escena Principal

En la escena `Main`, agregale un script al nodo raíz. Después añadí un nodo `Timer` como hijo directo (`Wait Time: 2.0s`, `Autostart: activado`), conectá su señal `timeout()` a `Main` y escribí:

```gdscript
extends Node2D
const PROJECTILE = preload("res://projectile.tscn")
@onready var player: CharacterBody2D = $Player

func _on_timer_timeout() -> void:
    var new_projectile = PROJECTILE.instantiate()
    add_child(new_projectile)
    new_projectile.position = Vector2(0, -80)
    new_projectile.fly(player.position)
```

- **`_on_timer_timeout()`:** cada vez que vence el Timer, instancia un proyectil nuevo.
- **`Vector2(0, -80)`:** el proyectil aparece arriba del centro de la pantalla.
- **`fly(player.position)`:** lo dispara hacia la posición del jugador en ese momento.

### Paso 4 — Probar el Resultado

Con todo el sistema conectado, llegó el momento de comprobar cómo interactúan el código, el temporizador y el Tween.

1. Hacé clic en el botón Play de la barra superior de Godot (o presioná F5) para ejecutar tu juego.
2. Mové a tu personaje de un lado a otro del escenario con las flechas del teclado.

**¿Qué vas a ver en pantalla?**

- Cada 2 segundos aparece una pequeña esfera blanca en la parte superior central de la pantalla. En el mismo instante en que la esfera nace, "mira" hacia dónde está tu caballero y sale disparada en línea recta buscando esa posición.
- Si te quedás quieto, el proyectil te alcanzará exactamente en 1.0 segundo. Si te movés rápido antes de que llegue, verás cómo la esfera llega al lugar donde estabas y desaparece del mapa a los 2 segundos, gracias al Timer de `Projectile`, evitando acumular basura en la memoria del juego.

![Demo de proyectiles teledirigidos con Tweens](../images/img-claseAnimacion/17-demo-proyectiles-tween.gif)
