# Diferencia entre preload() y load()

## `preload(ruta)` — Tiempo de compilación

- Se resuelve cuando Godot **parsea** el script, antes de ejecutar `_ready()`.
- El recurso se carga a RAM inmediatamente al iniciar la escena.
- La ruta **debe** ser un literal de string: `preload("res://mi_escena.tscn")`.
- **No** puede usar variables: `preload(mi_variable)` da error de compilación.
- Se declara como `const` porque el valor nunca cambia.
- Acceso instantáneo después: sin espera, sin lectura de disco.

## `load(ruta)` — Tiempo de ejecución (Runtime)

- Se resuelve cuando la línea de código se ejecuta durante el juego.
- Permite usar **variables** como ruta: `load(rutas[seleccion])`.
- Es **sincrónica**: bloquea el hilo principal hasta que termina de leer.
- Habilita la carga **dinámica**: decidir qué cargar en función del estado del juego.

## Regla de uso

- Usá `preload()` para recursos que **siempre** necesitás (UI, jugador, HUD).
- Usá `load()` para recursos que se deciden en runtime (enemigos, niveles, items).

## Código comparativo

Los ejemplos usan los tramos del juego de la parte 2: el tramo inicial siempre está, y los demás se eligen al azar.

```gdscript
const TRAMO_INICIO: PackedScene = preload("res://tramos/tramo_inicio.tscn")

var rutas_tramos: Array[String] = [
	"res://tramos/tramo_1.tscn",
	"res://tramos/tramo_2.tscn",
]


func _ready() -> void:
	add_child(TRAMO_INICIO.instantiate())

	var ruta: String = rutas_tramos.pick_random()
	var escena: PackedScene = load(ruta)
	add_child(escena.instantiate())
```

- **`preload()`:** la constante `TRAMO_INICIO` ya tiene el recurso en RAM antes de que el juego empiece, así que instanciarlo es instantáneo porque no hay lectura de disco.
- **`load()`:** el array guarda las rutas como textos y `pick_random()` elige una mientras se juega. Esa elección podría venir también de la UI, del nivel o de un archivo de configuración: eso es **carga dinámica**.
- **Diferencia clave:** `preload` = rígido pero rápido. `load` = flexible pero bloquea.
