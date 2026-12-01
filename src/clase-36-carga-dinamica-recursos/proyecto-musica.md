# Proyecto: música desde la computadora del jugador

## Elegir la música mientras se juega

Igual que con la skin, ahora el jugador va a poder elegir **en medio de la partida** un archivo de música de su computadora: el juego lo lee en ese momento y lo usa de fondo, sin reiniciar. Es carga dinámica en estado puro, porque el juego no sabe qué archivo va a recibir hasta que el jugador lo elige. Lo nuevo es que la música no puede cortarse cada vez que el nivel se reinicia.

Funciona así:

- arriba a la derecha, al lado de **Skin…**, hay un botón **Música…**;
- al tocarlo, el juego se pausa y se abre el explorador de archivos de la computadora;
- al elegir un `.ogg`, `.wav` o `.mp3`, la música empieza a sonar en loop y el juego sigue;
- se guarda una copia en `user://`, así la próxima vez que se abra el juego arranca con esa música.

Para probar, sirve cualquier canción. Por ejemplo, la misma del capítulo [Audio](../clase-23-audio/audio.md): en la página del [Short Loops Background Music Pack](https://opengameart.org/content/short-loops-background-music-pack), de hernandack, descargar el archivo «Swinging Sweet.ogg» (ver [Créditos de Assets](#créditos-de-assets)).

## El reproductor de música

**1. Crear el script.** Crear `res://scripts/musica.gd`. No va en ningún nodo de la escena: se usa como Autoload.

```gdscript
extends AudioStreamPlayer

const FORMATOS := ["ogg", "wav", "mp3"]


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	for formato in FORMATOS:
		var ruta: String = "user://musica." + formato
		if FileAccess.file_exists(ruta):
			cargar(ruta)
			return


func cargar(ruta: String) -> void:
	var musica: AudioStream = null
	match ruta.get_extension().to_lower():
		"ogg":
			musica = AudioStreamOggVorbis.load_from_file(ruta)
		"wav":
			musica = AudioStreamWAV.load_from_file(ruta)
		"mp3":
			musica = AudioStreamMP3.load_from_file(ruta)
	if musica == null:
		push_warning("No se pudo leer " + ruta)
		return
	activar_loop(musica)
	stream = musica
	play()


func activar_loop(musica: AudioStream) -> void:
	if musica is AudioStreamWAV:
		musica.loop_mode = AudioStreamWAV.LOOP_FORWARD
		musica.loop_end = int(musica.get_length() * musica.mix_rate)
	else:
		musica.loop = true
```

- **Autoload:** cuando el jugador toca un pincho, `reload_current_scene()` borra la escena y la vuelve a crear. Si el reproductor estuviera en `juego.tscn`, la música volvería a empezar en cada muerte. Un Autoload no es parte de la escena: Godot lo crea una sola vez, al abrir el juego, y sigue vivo aunque el nivel se reinicie. Como el script extiende `AudioStreamPlayer`, el Autoload ya es el reproductor.
- **`_ready()`:** con `PROCESS_MODE_ALWAYS`, la música sigue sonando con el juego pausado. Después busca si en `user://` quedó una música elegida antes (`musica.ogg`, `musica.wav` o `musica.mp3`) y, si la encuentra, la carga.
- **`cargar()`:** el archivo que elige el jugador no está en el proyecto y nunca pasó por el importador de Godot, igual que la skin, así que no sirve `load()`. Según la extensión, lo lee del disco con el `load_from_file()` de `AudioStreamOggVorbis`, `AudioStreamWAV` o `AudioStreamMP3`.
- **`activar_loop()`:** una música de fondo tiene que volver a empezar al terminar. En OGG y MP3 alcanza con `loop = true`. En WAV hay que indicar el modo (`LOOP_FORWARD`) y dónde termina la vuelta, en muestras: la duración en segundos por `mix_rate`, que son las muestras por segundo.

**2. Agregarlo como Autoload.** En **Project → Project Settings → Globals → Autoload**, elegir `res://scripts/musica.gd` en **Path**, poner `Musica` en **Node Name** y tocar **Add**.

![Autoload Musica](../images/Imagenes-CargaDinamica/autoload-musica.png)

## El botón y el explorador de archivos

**3. Agregar el botón.** Agregar a `HUD` un `Button` llamado `BotonMusica`, con las mismas propiedades que `BotonSkin`, salvo:

- **Text:** `Música…`.
- **Position:** `(486, 6)`, a la izquierda de **Skin…**.

**4. Agregar el explorador.** Agregar a `HUD` un `FileDialog` llamado `ElegirMusica`, con las mismas propiedades que `ElegirSkin`, salvo:

- **Filters:** un elemento con `*.ogg, *.wav, *.mp3 ; Música`, para que muestre solo archivos de audio.

**5. Ampliar el script del HUD.** Reemplazar `hud.gd` por esta versión. Lo nuevo es la variable `elegir_musica`, las tres conexiones del final de `_ready()` y las funciones `_on_boton_musica_pressed()` y `_on_musica_elegida()`:

```gdscript
extends CanvasLayer

@onready var jugador: CharacterBody2D = $"../Jugador"
@onready var generador: Node2D = $"../Generador"
@onready var elegir_skin: FileDialog = $ElegirSkin
@onready var elegir_musica: FileDialog = $ElegirMusica


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	$BotonSkin.pressed.connect(_on_boton_skin_pressed)
	elegir_skin.file_selected.connect(_on_skin_elegida)
	elegir_skin.canceled.connect(_on_eleccion_cancelada)
	$BotonMusica.pressed.connect(_on_boton_musica_pressed)
	elegir_musica.file_selected.connect(_on_musica_elegida)
	elegir_musica.canceled.connect(_on_eleccion_cancelada)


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


func _on_boton_musica_pressed() -> void:
	get_tree().paused = true
	elegir_musica.popup_centered()


func _on_musica_elegida(ruta: String) -> void:
	var formato := ruta.get_extension().to_lower()
	var destino := ProjectSettings.globalize_path("user://musica." + formato)
	for otro in Musica.FORMATOS:
		if otro != formato:
			DirAccess.remove_absolute(ProjectSettings.globalize_path("user://musica." + otro))
	if ruta != destino:
		DirAccess.copy_absolute(ruta, destino)
	Musica.cargar(destino)
	get_tree().paused = false


func _on_eleccion_cancelada() -> void:
	get_tree().paused = false
```

- **`_on_boton_musica_pressed()`:** igual que con la skin, pausa el juego y abre el explorador.
- **`_on_musica_elegida()`:** recibe la ruta completa del archivo, por ejemplo `C:/Users/…/Music/cancion.ogg`. Primero borra la música guardada con otro formato, para que al abrir el juego no arranque la vieja. Después copia el archivo a `user://` con `DirAccess.copy_absolute()`, para que la próxima vez esté ahí aunque el jugador mueva o borre el original. Por último llama a `Musica.cargar()` y despausa.
- **`_on_eleccion_cancelada()`:** los dos exploradores la usan, porque cancelar cualquiera de los dos solo tiene que despausar el juego.

**6. Probar el juego.** Ejecutar con **F5** y comprobar todo lo que se armó en el capítulo:

- **El camino:** se arma solo y nunca se termina. En el HUD, «Tramos en la escena» se queda entre 3 y 4 y, después de unos tramos, «Próximo tramo» muestra casi siempre «desde cache».

- **El memory leak:** con **L**, «Nodos huérfanos» sube con cada tramo que queda atrás. Con **L** de nuevo, vuelve a 0.

- **La skin:** con `skin.png` en la carpeta de datos del juego, el personaje usa esa imagen y en **Output** aparece la ruta desde donde se cargó. Al tocar **Skin…** y elegir otra imagen, el personaje cambia en ese momento. Sigue con esa skin después de morir y al volver a abrir el juego.

- **La música:** al tocar **Música…**, se abre el explorador de Windows y el juego queda en pausa. Al elegir una canción, empieza a sonar y el juego sigue. No se corta al morir, y al cerrar y volver a abrir el juego arranca sola. Con **Project → Open User Data Folder** se ve la copia, `musica.ogg`.

<video width="100%" controls>
  <source src="../images/Imagenes-CargaDinamica/resultado.mp4" type="video/mp4">
  Tu navegador no soporta la reproducción de videos.
</video>

## Créditos de Assets

- **Pixel Platformer**, de [Kenney](https://kenney.nl/assets/pixel-platformer). Licencia CC0. Archivos usados: `Tilemap/tilemap_packed.png` (piso), `Tiles/tile_0068.png` (pincho), `Tiles/tile_0151.png` (moneda) y `Tiles/Characters/tile_0000.png` (personaje). En el proyecto se renombraron a `tilemap_packed.png`, `pincho.png`, `moneda.png` y `personaje.png`. Skin sugerida para probar: `Tiles/Characters/tile_0004.png` (no viene en el proyecto).
- **Short Loops Background Music Pack**, de hernandack ([OpenGameArt](https://opengameart.org/content/short-loops-background-music-pack)). Licencia CC0. Archivo sugerido para probar: `Swinging Sweet.ogg`. No viene en el proyecto: lo elige el jugador.

## Proyecto terminado

El juego con todos los pasos del capítulo hechos: [Proyecto terminado](https://drive.google.com/file/d/1eh0IPigbMd6EfVDjzq9t9J5w5qWlYe5i/view?usp=sharing).
