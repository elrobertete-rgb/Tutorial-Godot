# Control del bot

## Script ControlBot

Este script controla el comportamiento del bot enemigo: lo hace perseguir al jugador y le da la capacidad de recibir daño hasta desaparecer. Se asigna al nodo raíz del bot (`CharacterBody3D`).

```gdscript
extends CharacterBody3D

@export var rapidez := 2.0
var jugador: Node3D

var hp := 90

func _physics_process(delta):
    if jugador:
        var objetivo = jugador.global_transform.origin
        objetivo.y = global_transform.origin.y

        look_at(objetivo, Vector3.UP)

        velocity.x = -transform.basis.z.x * rapidez
        velocity.z = -transform.basis.z.z * rapidez

        move_and_slide()

func recibir_dano():
    hp -= 30

    if hp <= 0:
        desaparecer()

func desaparecer():
    queue_free()
```

- **`@export var rapidez`:** velocidad de movimiento del bot, ajustable desde el Inspector.
- **`var hp := 90`:** puntos de vida del bot.
- **`objetivo = jugador.global_transform.origin`:** obtiene la posición global del jugador, para saber hacia dónde moverse.
- **`objetivo.y = global_transform.origin.y`:** iguala la altura del objetivo a la propia altura del bot. Así el bot no intenta "mirar hacia arriba o abajo" para seguir al jugador, solo gira en el plano horizontal.
- **`look_at(objetivo, Vector3.UP)`:** rota el bot para que mire directamente hacia el jugador.
- **`-transform.basis.z`:** en Godot, la dirección "hacia adelante" de un nodo es el eje Z negativo. Por eso se usa con signo negativo: para que el bot avance hacia donde está mirando (que ya apunta al jugador gracias a `look_at`).
- **`velocity.x` / `velocity.z`:** se calculan a partir de esa dirección "hacia adelante", multiplicada por `rapidez`.
- **`move_and_slide()`:** aplica el movimiento respetando colisiones (propio de `CharacterBody3D`).
- **`recibir_dano()`:** resta 30 puntos de vida cada vez que se llama (por ejemplo, desde el raycasting del jugador). Si `hp` llega a 0 o menos, se llama a `desaparecer()`.
- **`queue_free()`:** elimina el nodo del bot de la escena de forma segura.
