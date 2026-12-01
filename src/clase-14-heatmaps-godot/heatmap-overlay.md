# Dibujar el HeatMap

El heatmap se dibuja encima del mismo nivel mientras se juega: con la tecla **H** aparece, pide las muertes a Apps Script y las pinta. Como está dentro de `game.tscn`, usa las mismas coordenadas que el nivel y no hay que convertir posiciones.

## Preparar la escena

**1. Crear la acción.** En **Project → Project Settings → Input Map**, agregar una acción llamada `ver_heatmap` y asignarle la tecla **H**.

**2. Crear los botones.** Agregar a `Game` un `CanvasLayer` llamado `HeatmapUI`, para que los botones queden fijos en la pantalla aunque la cámara se mueva. Adentro, agregar un `HBoxContainer` llamado `Botones`, en **Position** `(16, 16)`, con estos hijos:

- tres `Button` llamados `Todas`, `Enemigo` y `Vacio`, con **Text** `Todas`, `Enemigo` y `Vacío`;
- un `Label` llamado `Total`, con **Text** `Muertes: 0`.

**3. Crear el overlay.** Agregar a `Game` un `Node2D` llamado `HeatmapOverlay`, al final de la lista de hijos. En **Ordering → Z Index**, poner `100` para que los círculos se dibujen encima del nivel y de los personajes.

## El script del heatmap

**4. Crear el script.** Agregarle a `HeatmapOverlay` el script `res://scripts/heatmap_overlay.gd`:

```gdscript
extends Node2D
# Dibuja el heatmap de muertes encima del nivel. Se muestra y se oculta con H.

@export var tam_celda := 64
@export var radio_min := 20.0
@export var radio_max := 55.0

var filtro := "todas"
var muertes: Array = []  # Todas las muertes que llegaron de Apps Script
var celdas := {}         # Vector2i (celda) -> cantidad de muertes
var max_cantidad := 1

@onready var ui: CanvasLayer = $"../HeatmapUI"
@onready var label_total: Label = $"../HeatmapUI/Botones/Total"


func _ready() -> void:
	visible = false
	ui.visible = false
	Analitica.muertes_recibidas.connect(_on_muertes_recibidas)
	$"../HeatmapUI/Botones/Todas".pressed.connect(aplicar_filtro.bind("todas"))
	$"../HeatmapUI/Botones/Enemigo".pressed.connect(aplicar_filtro.bind("enemigo"))
	$"../HeatmapUI/Botones/Vacio".pressed.connect(aplicar_filtro.bind("vacio"))


func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("ver_heatmap"):
		visible = not visible
		ui.visible = visible
		if visible:
			label_total.text = "Cargando..."
			Analitica.pedir_muertes()


func _on_muertes_recibidas(lista: Array) -> void:
	muertes = lista
	recalcular()


func aplicar_filtro(nuevo_filtro: String) -> void:
	filtro = nuevo_filtro
	recalcular()


# Agrupa las muertes en celdas y cuenta cuántas cayeron en cada una.
func recalcular() -> void:
	celdas.clear()
	max_cantidad = 1
	var total := 0
	for muerte in muertes:
		var causa := str(muerte.get("causa", ""))
		if filtro != "todas" and causa != filtro:
			continue
		var posicion := to_local(Vector2(float(muerte.get("x", 0)), float(muerte.get("y", 0))))
		var celda := Vector2i(floori(posicion.x / tam_celda), floori(posicion.y / tam_celda))
		celdas[celda] = celdas.get(celda, 0) + 1
		max_cantidad = max(max_cantidad, celdas[celda])
		total += 1
	label_total.text = "Muertes: %d" % total
	queue_redraw()


func _draw() -> void:
	for celda in celdas:
		var intensidad := float(celdas[celda]) / max_cantidad
		var centro := (Vector2(celda) + Vector2(0.5, 0.5)) * tam_celda
		var radio := lerpf(radio_min, radio_max, intensidad)
		var alfa := lerpf(0.25, 0.9, intensidad)
		draw_circle(centro, radio, color_calor(intensidad, alfa))


# Verde con pocas muertes, amarillo en el medio y rojo con muchas.
func color_calor(intensidad: float, alfa: float) -> Color:
	var verde := Color(0.0, 1.0, 0.0, alfa)
	var amarillo := Color(1.0, 1.0, 0.0, alfa)
	var rojo := Color(1.0, 0.0, 0.0, alfa)
	if intensidad < 0.5:
		return verde.lerp(amarillo, intensidad / 0.5)
	return amarillo.lerp(rojo, (intensidad - 0.5) / 0.5)
```

**Mostrar y pedir los datos.** En `_ready`, el overlay y los botones empiezan ocultos, y se conecta la señal `muertes_recibidas` de `Analitica`. Al apretar **H**, `_unhandled_input` muestra el heatmap y pide las muertes. Cuando llegan, `_on_muertes_recibidas` las guarda en `muertes` y llama a `recalcular`.

**Agrupar en celdas.** Si se dibujara un círculo por muerte, diez muertes en el mismo lugar se verían igual que una. Por eso el nivel se divide en una grilla de celdas de `tam_celda` píxeles y se cuenta cuántas muertes cayeron en cada una. La celda se calcula dividiendo la posición por el tamaño: con celdas de 64, todas las muertes entre x = 0 y x = 63 caen en la celda 0, las de 64 a 127 en la celda 1, y así. `floori` redondea hacia abajo, para que las posiciones negativas también caigan en la celda correcta. El conteo se guarda en el diccionario `celdas`, y `max_cantidad` es la celda con más muertes.

**Dibujar.** `queue_redraw()` le avisa a Godot que vuelva a llamar a `_draw()`, donde se dibuja un círculo en el centro de cada celda. La **intensidad** es la cantidad de la celda dividida por `max_cantidad`: va de 0 a 1, y la celda con más muertes vale 1. Con `lerpf`, una intensidad alta da un círculo más grande y más opaco.

**Colores.** `color_calor` mezcla verde con amarillo cuando la intensidad es menor a 0.5, y amarillo con rojo cuando es mayor: las zonas más peligrosas quedan en rojo.

**Filtros.** Cada botón llama a `aplicar_filtro` con una causa (`.bind()` le pasa ese valor a la función). El filtro recalcula las celdas con las muertes que ya estaban guardadas, sin volver a pedirlas a Apps Script.

**5. Probar el juego.** Ejecutar el juego con **F5** y comprobar las dos partes:

- **El registro de muertes:** chocar con el ojo y caer al pozo. Cada vez que el jugador muere, la escena se reinicia y en la planilla aparece una fila nueva con la fecha, la causa y la posición. Si no aparece nada, revisar la pestaña **Output**: los avisos de `Analitica` explican qué falló.

![Ejecutar](../images/Imagenes-HeatMap/heatmap.gif)

![Analitica](../images/Imagenes-HeatMap/analitica.png)

- **El heatmap:** después de morir varias veces en distintos lugares, apretar **H**. Aparecen los círculos sobre los lugares donde murió el jugador, y los botones muestran solo las muertes de cada causa. Con **H** de nuevo se oculta.

## Checklist y errores comunes

Antes de probar el heatmap, comprobar que:

- la hoja se llama `Muertes` y tiene los encabezados `fecha | causa | x | y`;
- Apps Script está publicado como **Aplicación web**, con acceso para **Cualquier usuario**;
- la URL `/exec` está pegada en `API_URL` y `API_KEY` es igual en los dos lados;
- `Analitica` está en **Autoload** y `ver_heatmap` en **Input Map**;
- `Scorpion` está en el grupo `jugador`.

| Problema | Solución |
| --- | --- |
| No se agrega ninguna fila al morir | Revisar los avisos de `Analitica` en **Output**. Si dice que falta la URL, pegarla en `API_URL`. Si dice `clave_invalida`, igualar `API_KEY` en Godot y en Apps Script |
| El servidor responde `401`, `403` o una página HTML | La aplicación web no tiene acceso para **Cualquier usuario**. Corregirlo en **Administrar implementaciones** |
| Se cambió el código de Apps Script y sigue igual | Publicar una **Nueva versión** en **Administrar implementaciones** |
| Al morir no pasa nada | `Scorpion` no está en el grupo `jugador`, o el `Area2D` no tiene `peligro.gd` |
| Con **H** no se ve nada | Morir al menos una vez antes, revisar que la acción `ver_heatmap` exista y que el **Z Index** de `HeatmapOverlay` sea `100` |
| Los círculos aparecen corridos | El overlay tiene que ser hijo directo de `Game`, sin **Position** propia |
