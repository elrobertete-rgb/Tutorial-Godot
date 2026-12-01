# Carga sincrónica y asincrónica

## Carga sincrónica (`load` / `ResourceLoader.load`)

- El hilo principal (Main Thread) se **detiene** hasta que el recurso termina de leerse.
- Si el archivo es grande (textura 4K, modelo 3D), el juego se **congela** visualmente.
- El usuario percibe un "frame freeze" o "stutter" (tirón).
- Es simple de programar: una sola línea y ya tenés el recurso.
- Aceptable para recursos pequeños o pantallas de carga.

## Carga asincrónica (`ResourceLoader.load_threaded_request`)

- La petición de lectura se envía a un **hilo de fondo** (Background Thread).
- El hilo principal **sigue ejecutándose**: el juego no se congela.
- Necesitás consultar periódicamente el progreso con `load_threaded_get_status()`.
- Cuando el status es `THREAD_LOAD_LOADED`, usás `load_threaded_get()` para obtener el recurso.
- Ideal para texturas grandes, niveles, y cualquier recurso pesado.

## Analogía

- **Sincrónica:** Vas al supermercado y esperás en la fila. No hacés nada más hasta volver.
- **Asincrónica:** Pedís delivery. Seguís jugando mientras llega. Te avisan cuando está listo.

## Código: sincrónica vs. asincrónica

```gdscript
const RUTA := "res://tramos/tramo_1.tscn"


func cargar_sincronico() -> void:
	var escena: PackedScene = ResourceLoader.load(RUTA)
	add_child(escena.instantiate())


func pedir_asincronico() -> void:
	ResourceLoader.load_threaded_request(RUTA)


func _process(_delta: float) -> void:
	var progreso := []
	var estado := ResourceLoader.load_threaded_get_status(RUTA, progreso)
	if estado == ResourceLoader.THREAD_LOAD_LOADED:
		var escena: PackedScene = ResourceLoader.load_threaded_get(RUTA)
		add_child(escena.instantiate())
```

- **Sincrónica:** `ResourceLoader.load()` lee el archivo completo del disco antes de seguir. Si tarda 500 ms, el juego se congela 500 ms.
- **Asincrónica, 3 pasos:**
  1. **Solicitar:** `load_threaded_request()` inicia la lectura en un hilo aparte y devuelve el control enseguida.
  2. **Consultar:** `load_threaded_get_status()` devuelve el estado actual: `THREAD_LOAD_IN_PROGRESS`, `THREAD_LOAD_LOADED` o `THREAD_LOAD_FAILED`. En el array `progreso` deja el avance, de 0 a 1.
  3. **Obtener:** `load_threaded_get()` devuelve el `Resource` ya cargado.

En el juego de la parte 2, el generador hace exactamente esto con el próximo tramo del camino, mientras el jugador corre por el actual.
