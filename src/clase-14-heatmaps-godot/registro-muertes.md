# Registrar las muertes

En esta parte, el juego manda a Apps Script cada muerte del jugador. Hay dos formas de morir: chocar con el ojo volador (`enemigo`) y caer a un pozo (`vacio`).

## El Autoload Analitica

**1. Crear el script.** En el panel **FileSystem**, hacer clic derecho sobre la carpeta `scripts` → **Create New → Script…**, llamarlo `analitica.gd` y reemplazar su contenido por este código. En `API_URL`, pegar entre las comillas la URL `/exec` del paso anterior:

```gdscript
extends Node
# Autoload "Analitica": manda las muertes a Apps Script y pide la lista para el heatmap.

signal muertes_recibidas(muertes: Array)

# URL de la aplicación web de Apps Script (termina en /exec).
const API_URL := ""
# Tiene que ser igual a API_KEY en el código de Apps Script.
const API_KEY := "heatmap-godot"


func registrar_muerte(causa: String, posicion: Vector2) -> void:
	_enviar({ "action": "registrar_muerte", "causa": causa, "x": posicion.x, "y": posicion.y })


func pedir_muertes() -> void:
	_enviar({ "action": "pedir_muertes" })


func _enviar(datos: Dictionary) -> void:
	if API_URL == "":
		push_warning("Analitica: falta pegar la URL de Apps Script en API_URL.")
		return
	datos["api_key"] = API_KEY

	# Un HTTPRequest nuevo por pedido: así se pueden mandar varios a la vez.
	var http := HTTPRequest.new()
	http.max_redirects = 0
	add_child(http)

	var headers := ["Content-Type: application/json"]
	http.request(API_URL, headers, HTTPClient.METHOD_POST, JSON.stringify(datos))
	# request_completed devuelve [result, response_code, headers, body]
	var respuesta: Array = await http.request_completed

	# Apps Script responde al POST con un redirect (302) a otra URL,
	# donde está el resultado. Esa URL se pide con GET.
	if respuesta[1] == 302:
		http.request(_buscar_location(respuesta[2]))
		respuesta = await http.request_completed

	http.queue_free()
	_procesar(datos["action"], respuesta)


func _buscar_location(headers: PackedStringArray) -> String:
	for header in headers:
		if header.to_lower().begins_with("location:"):
			return header.substr(9).strip_edges()
	return ""


func _procesar(action: String, respuesta: Array) -> void:
	var codigo: int = respuesta[1]
	var body: PackedByteArray = respuesta[3]
	if codigo != 200:
		push_warning("Analitica: el servidor respondió %d." % codigo)
		return

	var json = JSON.parse_string(body.get_string_from_utf8())
	if typeof(json) != TYPE_DICTIONARY or json.get("ok") != true:
		push_warning("Analitica: respuesta inválida: %s" % body.get_string_from_utf8())
		return

	if action == "pedir_muertes":
		muertes_recibidas.emit(json.get("muertes", []))
```

- **`registrar_muerte` y `pedir_muertes`:** son las dos funciones que usa el resto del juego. No necesitan saber nada de HTTP: arman un `Dictionary` con la `action` y los datos, y se lo pasan a `_enviar`.
- **`_enviar`:** agrega la `API_KEY`, convierte el `Dictionary` en texto JSON con `JSON.stringify` y lo manda por POST con un `HTTPRequest`. Con `await` espera la respuesta sin congelar el juego.
- **El redirect:** Apps Script no contesta directamente, sino con un código `302` que indica otra dirección donde está el resultado. Por eso se pone `max_redirects = 0` y se sigue esa dirección a mano, con un GET: así el pedido llega igual aunque el redirect cambie de POST a GET.
- **`muertes_recibidas`:** cuando llega la lista de muertes, se emite esta señal. El heatmap la escucha.

**2. Agregarlo como Autoload.** Ir a **Project → Project Settings → Globals → Autoload**, elegir `res://scripts/analitica.gd` en **Path**, dejar el nombre `Analitica` y tocar **Add**. Al ser Autoload, sigue existiendo cuando se recarga la escena, así que el pedido no se corta cuando el jugador muere y el nivel se reinicia.

## Las zonas que matan

**3. Marcar al jugador.** Abrir `scorpion.tscn`, seleccionar `Scorpion` y, en el panel **Node → Groups**, agregar el grupo `jugador`. Así las zonas de peligro reconocen al jugador y no reaccionan a otros cuerpos.

**4. Crear el script de peligro.** Crear `res://scripts/peligro.gd` con este código. Va en cada `Area2D` que mata al jugador, y la causa se elige en el **Inspector**:

```gdscript
extends Area2D
# Va en cada zona que mata al jugador: el Hitbox del enemigo y la ZonaMuerte.

@export var causa := "enemigo"


func _ready() -> void:
	body_entered.connect(_on_body_entered)


func _on_body_entered(body: Node2D) -> void:
	if not body.is_in_group("jugador"):
		return
	Analitica.registrar_muerte(causa, body.global_position)
	get_tree().reload_current_scene.call_deferred()
```

Se manda `global_position`, la posición real del jugador en el nivel, para que después el heatmap dibuje la muerte en el mismo lugar. Después, la escena se recarga y el jugador vuelve al inicio.

**5. Muerte por enemigo.** Abrir `enemy.tscn` y agregarle a `Enemy` un `Area2D` llamado `Hitbox`, con un `CollisionShape2D` hijo. En **Shape**, elegir **New CircleShape2D** con **Radius** `10`, que cubre el ojo. Arrastrar `peligro.gd` sobre `Hitbox` y, en el **Inspector**, dejar **Causa** en `enemigo`. El ojo vuela por encima de la cabeza del jugador: se muere al saltar contra él.

**6. El pozo.** El piso del nivel no tiene huecos, así que hay que abrir uno. En `game.tscn`, seleccionar el `TileMap` y, con la goma del panel **TileMap** (o la tecla **E** mientras se pinta), borrar 10 columnas de tiles debajo de las tres plataformas de la izquierda, de arriba hasta abajo. Las plataformas sirven para cruzarlo saltando.

**7. La zona de muerte.** Agregar a `Game` un `Area2D` llamado `ZonaMuerte` en **Position** `(24, 80)`, con un `CollisionShape2D` hijo. En **Shape**, elegir **New RectangleShape2D** con **Size** `(3400, 40)`: es una franja que recorre todo el nivel, apenas debajo del piso, y solo se alcanza al caer por el pozo. Arrastrar `peligro.gd` sobre `ZonaMuerte` y poner **Causa** en `vacio`.
