# Proyecto: una skin desde user://

## Cargar una imagen que no está en el proyecto

Todo lo que se cargó hasta acá estaba dentro del proyecto, en `res://`. Pero un juego también puede usar archivos que agrega el jugador: una skin, un mod o un nivel creado por la comunidad. Esos archivos van en `user://`, la carpeta de datos del juego, como se explicó en la teoría de streaming y archivos externos.

En «Corredor», si el jugador deja una imagen llamada `skin.png` en esa carpeta, el personaje la usa en lugar del dibujo original.

**1. Crear el script.** Agregarle a `Jugador/Sprite2D` un script nuevo, `res://scripts/skin.gd`:

```gdscript
extends Sprite2D

const RUTA_SKIN := "user://skin.png"


func _ready() -> void:
	if FileAccess.file_exists(RUTA_SKIN):
		cargar(RUTA_SKIN)


func cargar(ruta: String) -> void:
	var imagen := Image.load_from_file(ruta)
	if imagen == null or imagen.is_empty():
		push_warning("No se pudo leer " + ruta)
		return
	texture = ImageTexture.create_from_image(imagen)
	scale = Vector2.ONE * 24.0 / maxf(imagen.get_width(), imagen.get_height())
	if ruta != RUTA_SKIN:
		imagen.save_png(RUTA_SKIN)
	print("Skin cargada desde ", ProjectSettings.globalize_path(ruta))
```

- **`FileAccess.file_exists()`:** si no hay ninguna `skin.png`, no hace nada y queda el personaje original.
- **`cargar()`:** recibe la ruta de la imagen. Por ahora solo la usa `_ready()`, pero más adelante también la va a llamar el HUD, cuando el jugador elija una imagen desde el juego.
- **`Image.load_from_file()`:** lee la imagen directamente del disco. Los archivos de `user://` no pasan por el importador de Godot, así que no se cargan con `load()`.
- **`ImageTexture.create_from_image()`:** convierte la imagen en una textura para el `Sprite2D`.
- **`scale`:** la imagen puede tener cualquier tamaño, así que se escala para que mida 24 píxeles, como el personaje original.
- **`save_png()`:** si la imagen viene de otra carpeta, guarda una copia en `user://skin.png`. Como la guarda en formato PNG, sirve también para un `.jpg` o un `.webp`, y la próxima vez que se abra el juego la skin sigue ahí, aunque el jugador borre el archivo original.

**2. Poner una skin.** En el editor, ir a **Project → Open User Data Folder**: se abre la carpeta `user://` del juego (en Windows, `%APPDATA%\Godot\app_userdata\Corredor`). Copiar ahí cualquier imagen PNG y renombrarla `skin.png`. Por ejemplo, otro personaje del pack que usa el juego: descargar el [Pixel Platformer de Kenney](https://kenney.nl/assets/pixel-platformer) (en **Download**, se puede seguir sin donar con **Continue without donating…**), descomprimirlo y copiar `Tiles/Characters/tile_0004.png`, un alien rosa (ver [Créditos de Assets](proyecto-musica.md#créditos-de-assets)). Para volver al personaje original, alcanza con borrar `skin.png`.

![Archivo Skin](../images/Imagenes-CargaDinamica/carpeta-archivos-skin.png)

El juego exportado también puede leer esa carpeta, así que cualquier jugador podría cambiar su skin sin tocar el proyecto.

## Elegir la skin desde el juego

Copiar el archivo a mano funciona, pero el jugador tiene que saber dónde queda `user://`. Es más cómodo que el juego tenga un botón **Skin…** que abra el explorador de archivos: el jugador elige cualquier imagen de su computadora y el personaje cambia en ese momento, sin reiniciar.

**3. Agregar el botón.** Agregar a `HUD` un `Button` llamado `BotonSkin`, con:

- **Text:** `Skin…`.
- **Anchor Preset:** `Top Right`, y después **Position** `(562, 6)` y **Size** `(70, 20)`. Queda arriba a la derecha.
- **Theme Overrides → Font Sizes → Font Size:** `10`.
- **Focus → Mode:** `None`. Si el botón se queda con el foco después del clic, la tecla **Espacio** (saltar) lo vuelve a apretar y el explorador se abre en medio del salto.

**4. Agregar el explorador.** Agregar a `HUD` un `FileDialog` llamado `ElegirSkin`, con:

- **File Mode:** `Open File`, para elegir un solo archivo.
- **Access:** `File System`, para navegar toda la computadora y no solo el proyecto.
- **Filters:** un elemento con `*.png, *.jpg, *.jpeg, *.webp ; Imágenes`, para que muestre solo imágenes.
- **Use Native Dialog:** activado, para que se abra el explorador de Windows, el mismo de cualquier programa.

**5. Ampliar el script del HUD.** Reemplazar `hud.gd` por esta versión. La parte de los datos es igual que antes; lo nuevo es `_ready()` y las tres funciones del final:

```gdscript
extends CanvasLayer

@onready var jugador: CharacterBody2D = $"../Jugador"
@onready var generador: Node2D = $"../Generador"
@onready var elegir_skin: FileDialog = $ElegirSkin


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	$BotonSkin.pressed.connect(_on_boton_skin_pressed)
	elegir_skin.file_selected.connect(_on_skin_elegida)
	elegir_skin.canceled.connect(_on_eleccion_cancelada)


func _process(_delta: float) -> void:
	$Datos/Distancia.text = "Distancia: %d m" % int(jugador.global_position.x / 18.0)
	$Datos/Monedas.text = "Monedas: %d" % jugador.monedas
	$Datos/Tramos.text = "Tramos en la escena: %d" % generador.tramos.size()
	$Datos/Carga.text = "Próximo tramo: " + generador.estado_carga
	$Datos/Huerfanos.text = "Nodos huérfanos: %d" % Performance.get_monitor(Performance.OBJECT_ORPHAN_NODE_COUNT)
	$Datos/Leak.text = "Modo leak (L): " + ("ACTIVADO" if generador.modo_leak else "apagado")


func _on_boton_skin_pressed() -> void:
	get_tree().paused = true
	elegir_skin.popup_centered()


func _on_skin_elegida(ruta: String) -> void:
	$"../Jugador/Sprite2D".cargar(ruta)
	get_tree().paused = false


func _on_eleccion_cancelada() -> void:
	get_tree().paused = false
```

- **`_on_boton_skin_pressed()`:** pausa el juego antes de abrir el explorador; si no, el personaje seguiría corriendo y chocaría mientras el jugador busca el archivo. Por eso el HUD tiene `PROCESS_MODE_ALWAYS` en `_ready()`: tiene que seguir funcionando con el juego pausado.
- **`_on_skin_elegida()`:** `file_selected` entrega la ruta completa del archivo, por ejemplo `C:/Users/…/Pictures/mi_skin.png`. Se la pasa a `cargar()` del `Sprite2D` del jugador, que cambia la textura y guarda la copia en `user://`, y después despausa.
- **`_on_eleccion_cancelada()`:** si el jugador cierra el explorador sin elegir nada, la señal `canceled` despausa el juego.

Cuando el jugador toca un pincho, el nivel se reinicia y el `Sprite2D` se crea de nuevo. La skin elegida no se pierde, porque `_ready()` la vuelve a leer de `user://skin.png`.

![Boton Skin](../images/Imagenes-CargaDinamica/boton-skin.gif)\

En el próximo archivo, el jugador elige otro tipo de archivo, una música de fondo, que además tiene que seguir sonando aunque el nivel se reinicie.
