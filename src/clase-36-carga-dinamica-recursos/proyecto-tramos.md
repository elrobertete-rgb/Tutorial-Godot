# Proyecto: el generador de tramos

## El script del generador

**1. Crear el script.** Agregarle a `Generador` un script nuevo, `res://scripts/generador.gd`:

```gdscript
extends Node2D

const TRAMO_INICIO: PackedScene = preload("res://tramos/tramo_inicio.tscn")
const MONEDA: PackedScene = preload("res://escenas/moneda.tscn")

const ANCHO_TRAMO := 576.0
const DISTANCIA_ADELANTE := 1152.0
const DISTANCIA_ATRAS := 400.0

var rutas_tramos: Array[String] = [
	"res://tramos/tramo_1.tscn",
	"res://tramos/tramo_2.tscn",
	"res://tramos/tramo_3.tscn",
	"res://tramos/tramo_4.tscn",
]
var escenas_cargadas := {}
var tramos: Array[Node2D] = []
var fin_del_camino := 0.0
var ruta_pedida := ""
var estado_carga := ""
var modo_leak := false
var fugados: Array[Node] = []

@onready var jugador: CharacterBody2D = $"../Jugador"


func _ready() -> void:
	agregar_tramo(TRAMO_INICIO)
	pedir_proximo_tramo()


func _process(_delta: float) -> void:
	var escena := obtener_tramo_pedido()
	if escena != null and fin_del_camino - jugador.global_position.x < DISTANCIA_ADELANTE:
		agregar_tramo(escena)
		pedir_proximo_tramo()
	liberar_tramos_viejos()


func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("modo_leak"):
		cambiar_modo_leak()


func pedir_proximo_tramo() -> void:
	ruta_pedida = rutas_tramos.pick_random()
	if ResourceLoader.has_cached(ruta_pedida):
		estado_carga = "%s (desde cache)" % ruta_pedida.get_file()
	else:
		ResourceLoader.load_threaded_request(ruta_pedida)
		estado_carga = "%s (cargando)" % ruta_pedida.get_file()


func obtener_tramo_pedido() -> PackedScene:
	if escenas_cargadas.has(ruta_pedida):
		return escenas_cargadas[ruta_pedida]
	var progreso := []
	var estado := ResourceLoader.load_threaded_get_status(ruta_pedida, progreso)
	if estado == ResourceLoader.THREAD_LOAD_IN_PROGRESS:
		estado_carga = "%s (cargando %d %%)" % [ruta_pedida.get_file(), int(progreso[0] * 100)]
		return null
	if estado == ResourceLoader.THREAD_LOAD_LOADED:
		var escena: PackedScene = ResourceLoader.load_threaded_get(ruta_pedida)
		escenas_cargadas[ruta_pedida] = escena
		estado_carga = "%s (listo)" % ruta_pedida.get_file()
		return escena
	push_error("No se pudo cargar " + ruta_pedida)
	pedir_proximo_tramo()
	return null


func agregar_tramo(escena: PackedScene) -> void:
	var tramo: Node2D = escena.instantiate()
	tramo.position.x = fin_del_camino
	add_child(tramo)
	for punto in tramo.get_node("PuntosMoneda").get_children():
		var moneda := MONEDA.instantiate()
		moneda.position = punto.position
		tramo.add_child(moneda)
	tramos.append(tramo)
	fin_del_camino += ANCHO_TRAMO


func liberar_tramos_viejos() -> void:
	while tramos.size() > 0 and tramos[0].position.x + ANCHO_TRAMO < jugador.global_position.x - DISTANCIA_ATRAS:
		var viejo: Node2D = tramos.pop_front()
		if modo_leak:
			remove_child(viejo)
			fugados.append(viejo)
		else:
			viejo.queue_free()


func cambiar_modo_leak() -> void:
	modo_leak = not modo_leak
	if not modo_leak:
		liberar_fugados()


func liberar_fugados() -> void:
	for nodo in fugados:
		nodo.queue_free()
	fugados.clear()


func _exit_tree() -> void:
	liberar_fugados()
```

Este archivo explica cómo se arma el camino: `preload`, `load` dinámico, instanciación y cache. El próximo archivo explica la carga en segundo plano y cómo se liberan los tramos.

- **`TRAMO_INICIO` y `MONEDA`:** se necesitan desde el primer frame y todo el tiempo, así que se cargan con `preload`. Cuando el juego arranca ya están en memoria, e instanciarlos es instantáneo.
- **`ANCHO_TRAMO`:** el ancho de un tramo, 576 píxeles (32 tiles de 18 px).
- **`DISTANCIA_ADELANTE` y `DISTANCIA_ATRAS`:** el camino llega siempre dos tramos más allá del jugador, y un tramo se borra cuando su final queda `DISTANCIA_ATRAS` píxeles detrás.
- **`rutas_tramos`:** los demás tramos no se conocen de antemano. La lista guarda sus **rutas** (textos), y `pick_random()` elige una cada vez que hace falta un tramo nuevo. Con `preload` no se podría, porque necesita la ruta escrita como un texto fijo. Para sumar un tramo al juego, alcanza con crear la escena y agregar su ruta.
- **`escenas_cargadas`:** una escena queda en la cache de Godot mientras alguien la referencie. Este diccionario guarda cada tramo cargado, así que la cache lo conserva. Cuando `pedir_proximo_tramo` elige una ruta, `ResourceLoader.has_cached()` dice si ya está en memoria: en ese caso no se pide de nuevo y el HUD muestra «desde cache». Sin el diccionario, habría que leer el tramo del disco cada vez.
- **`tramos`, `fin_del_camino`, `ruta_pedida`, `estado_carga` y `fugados`:** guardan, en orden, los tramos de la escena (del más viejo al más nuevo), la x donde termina el último, el tramo que se está cargando, el texto que muestra el HUD y los tramos sacados mal en el modo leak.
- **`agregar_tramo()`:** instancia la escena cargada en `fin_del_camino` y pone una moneda en cada `Marker2D` de `PuntosMoneda`. Las monedas son hijas del tramo, así que se borran junto con él. Al final, `fin_del_camino` avanza un `ANCHO_TRAMO`.

## El HUD

**2. Script del HUD.** Agregarle a `HUD` un script nuevo, `res://scripts/hud.gd`:

```gdscript
extends CanvasLayer

@onready var jugador: CharacterBody2D = $"../Jugador"
@onready var generador: Node2D = $"../Generador"


func _process(_delta: float) -> void:
	$Datos/Distancia.text = "Distancia: %d m" % int(jugador.global_position.x / 18.0)
	$Datos/Monedas.text = "Monedas: %d" % jugador.monedas
	$Datos/Tramos.text = "Tramos en la escena: %d" % generador.tramos.size()
	$Datos/Carga.text = "Próximo tramo: " + generador.estado_carga
	$Datos/Huerfanos.text = "Nodos huérfanos: %d" % Performance.get_monitor(Performance.OBJECT_ORPHAN_NODE_COUNT)
	$Datos/Leak.text = "Modo leak (L): " + ("ACTIVADO" if generador.modo_leak else "apagado")
```

En cada frame, el HUD lee los datos del jugador y del generador:

- **`Tramos`:** se queda entre 3 y 4 aunque se corra mucho, porque los tramos de atrás se borran.
- **`Carga`:** muestra qué tramo se eligió y si se está cargando, si ya está listo o si salió de la cache. Después de unos tramos, casi todos salen «desde cache», porque solo hay 4 tramos distintos.
- **`Huerfanos`:** usa el monitor de rendimiento `Performance.OBJECT_ORPHAN_NODE_COUNT`, que se explicó en la teoría de memory leaks. Queda en 0 mientras no se active el modo leak del próximo archivo.
