# Streaming de assets y carga desde disco real

## Streaming de assets

***¿Qué es el streaming de assets?***

En juegos de mundo abierto, es imposible tener todos los assets cargados en RAM.

La solución es dividir el mundo en sectores (chunks) y cargar/descargar dinámicamente según la posición del jugador o la cámara.

**¿Cómo funciona?**

1. Se define una grilla virtual que divide el mundo en cuadrantes (ej: 250x250 px).
2. Al moverse el jugador, se identifica en qué sector está.
3. Si el sector no está cargado, se carga su recurso asociado.
4. Los sectores lejanos se descargan para liberar RAM (unloading).
5. Se mantiene un buffer de sectores activos con un máximo permitido.

**En el juego de la parte 2:**

- El mundo es un camino armado con tramos de 576 píxeles.
- El camino llega siempre unos 2 tramos más adelante del jugador. Cuando se acorta, se agrega el próximo tramo, que ya se cargó en segundo plano.
- Cuando el final de un tramo queda 400 píxeles detrás del jugador, fuera de la pantalla, se borra.
- Así, nunca hay más de 4 tramos en la escena, aunque el jugador corra kilómetros.

## Cargar archivos fuera del proyecto (`user://`)

**El sistema `res://` de Godot:** todos los archivos del proyecto se empaquetan en un `.pck` al exportar el juego. Es de solo lectura: el juego terminado no puede agregar ni cambiar archivos ahí.

Para leer o guardar archivos mientras se juega, Godot tiene la carpeta **`user://`**: la carpeta de datos del juego en la computadora del jugador. En Windows queda en `%APPDATA%\Godot\app_userdata\<nombre del proyecto>`. Desde el editor se abre con **Project → Open User Data Folder**.

**Casos de uso:**

- Imágenes del jugador: un avatar o una skin personalizada.
- Mods creados por la comunidad (texturas, niveles, modelos).
- Contenido descargado (DLC, actualizaciones, archivos de configuración).
- Archivos generados por el propio juego (guardados, logs, replays).

> **Importante:** los archivos de `user://` **no** pasan por el importador de assets de Godot, así que no se cargan con `load()`. Una imagen se lee directamente con `Image.load_from_file()` y se convierte en textura.

### Código: cargar una imagen desde `user://`

```gdscript
const RUTA_SKIN := "user://skin.png"


func _ready() -> void:
	if not FileAccess.file_exists(RUTA_SKIN):
		return
	var imagen := Image.load_from_file(RUTA_SKIN)
	$Sprite2D.texture = ImageTexture.create_from_image(imagen)
```

- **`FileAccess.file_exists()`:** revisa si el archivo está. Si no está, el juego sigue con el dibujo original.
- **`Image.load_from_file()`:** lee los bytes del PNG directamente del disco, sin pasar por el importador ni por el `.pck`.
- **`ImageTexture.create_from_image()`:** convierte la `Image` en una textura que Godot puede dibujar.

Con el audio es igual: cada formato tiene su clase con `load_from_file()`. Un `.ogg` se lee con `AudioStreamOggVorbis.load_from_file(ruta)`, un `.wav` con `AudioStreamWAV.load_from_file(ruta)` y un `.mp3` con `AudioStreamMP3.load_from_file(ruta)`. El resultado se asigna al `stream` de un `AudioStreamPlayer`.

> Godot también puede leer otras carpetas del sistema, como el Escritorio, con `OS.get_system_dir()`. Pero no conviene que un juego escriba ahí: para sus propios archivos, lo correcto es `user://`.
