# Game Manager

## Completar la escena

La escena `game_manager` ya fue creada en el ejercicio de escena base (un `Node` como raíz). Ahora se completa con lo necesario para el temporizador:

1. Como hijos del `game_manager`, agregar:
   - Un nodo `Timer`, para controlar la cuenta regresiva de la ronda.
   - Un nodo `CanvasLayer`, y dentro de él, un `Label` llamado `TimerLabel`, para mostrar el tiempo en pantalla.
2. Agregarle al `game_manager` un script llamado `ControlJuego`.

El Game Manager se encarga de:

- Instanciar el piso.
- Instanciar el jugador.
- Instanciar los bots.
- Reiniciar la ronda.
- Controlar el temporizador.
- Actualizar el texto de tiempo en pantalla.

## Script ControlJuego

```gdscript
extends Node

@export var jugador_escena: PackedScene
@export var bot_escena: PackedScene
@export var piso_escena: PackedScene
@export var duracion_ronda: int = 30

var jugador: Node3D
var lista_enemigos: Array[Node3D] = []
var tiempo_restante := 0

func _ready():
    actualizar_timer_label(duracion_ronda)
    comenzar_juego()

func comenzar_juego():
    if jugador:
        jugador.queue_free()

    if not get_node_or_null("Piso"):
        var piso = piso_escena.instantiate()
        piso.name = "Piso"
        add_child(piso)

    jugador = jugador_escena.instantiate()
    add_child(jugador)
    jugador.global_transform.origin = Vector3(0, 1, 0)

    for enemigo in lista_enemigos:
        if is_instance_valid(enemigo):
            enemigo.queue_free()

    lista_enemigos.clear()

    var posiciones = [
        Vector3(5, 3, 3),
        Vector3(3, 3, 3),
        Vector3(1, 3, 3)
    ]

    for pos in posiciones:
        var instancia = bot_escena.instantiate()
        instancia.global_transform.origin = pos
        instancia.jugador = jugador
        add_child(instancia)
        lista_enemigos.append(instancia)

    comenzar_cronometro(duracion_ronda)

func comenzar_cronometro(valor_cronometro: int):
    tiempo_restante = valor_cronometro
    actualizar_timer_label(tiempo_restante)

    $Timer.wait_time = 1
    $Timer.start()

func actualizar_timer_label(segundos: int):
    if has_node("CanvasLayer/TimerLabel"):
        $CanvasLayer/TimerLabel.text = "Tiempo: %s s" % segundos

func _on_timer_timeout() -> void:
    tiempo_restante -= 1
    actualizar_timer_label(tiempo_restante)

    if tiempo_restante > 0:
        $Timer.start()
    else:
        comenzar_juego()
```

- **`_ready()`:** al iniciar el juego, actualiza el texto del timer y llama a `comenzar_juego()`.
- **`comenzar_juego()`:** prepara toda una ronda nueva:
  - Elimina al jugador anterior si existía.
  - Instancia el piso una sola vez (solo si todavía no existe en la escena).
  - Instancia el jugador en la posición `(0, 1, 0)`.
  - Elimina los bots de la ronda anterior y vuelve a crear una lista vacía.
  - Instancia un bot en cada una de las posiciones definidas, y le asigna a cada uno la referencia al jugador (`instancia.jugador = jugador`) — esto es lo que hace que el bot pueda perseguirlo, como vimos en el script `ControlBot`.
  - Arranca el cronómetro de la ronda.
- **`comenzar_cronometro(valor_cronometro)`:** reinicia el tiempo restante y arranca el `Timer` con un intervalo de 1 segundo.
- **`actualizar_timer_label(segundos)`:** actualiza el texto en pantalla con el tiempo restante, si el nodo `TimerLabel` existe.
- **`_on_timer_timeout()`:** se ejecuta cada vez que pasa 1 segundo. Resta uno al tiempo restante; si todavía queda tiempo, reinicia el `Timer`; si se acabó, llama de nuevo a `comenzar_juego()` para arrancar una ronda nueva.

> **Importante:** falta conectar la señal `timeout` del nodo `Timer` a la función `_on_timer_timeout()`. Se hace seleccionando el nodo `Timer` → pestaña **Nodo (Node)** al lado del Inspector → doble clic en la pestaña Signals `timeout` → elegir el nodo `game_manager` y confirmar que apunte a la función `_on_timer_timeout`. Sin este paso, la cuenta regresiva nunca avanza.

**Asignar las escenas en el Inspector:** las variables `@export var jugador_escena`, `bot_escena` y `piso_escena` hacen que aparezcan tres campos vacíos en el Inspector del `game_manager`, que hay que completar a mano:

1. Seleccionar el nodo `game_manager` en el árbol de escena.
2. Ir al **Inspector**.
3. Van a aparecer tres campos nuevos: **Jugador Escena**, **Bot Escena** y **Piso Escena**.
4. Desde el panel de archivos del proyecto (**FileSystem**), arrastrar cada escena guardada al campo que corresponde:
   - `jugador.tscn` → Jugador Escena
   - `bot.tscn` → Bot Escena
   - `piso.tscn` → Piso Escena

Si estos campos quedan vacíos, el juego no sabe qué instanciar y va a tirar error al ejecutar.
