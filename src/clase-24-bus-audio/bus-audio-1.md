# Tutorial paso a paso sencillo sobre Bus de audio, Efectos sonoros y Atenuación en Godot

## Crear el proyecto

1. En el Project Manager, tocamos **Create** y creamos un proyecto nuevo con el nombre `BusDeAudio`.
2. En el panel **Scene**, elegimos **2D Scene**. Se crea un `Node2D`.
3. Lo renombramos como `main`.
4. Guardamos la escena con Ctrl + S como `main.tscn`.

![Primeros Pasos](../images/Imagenes-BusAudio/image15.gif)

## Audio Bus Layout: Crear el bus SFX

1. En la parte inferior del editor, hacemos clic en la pestaña **Audio** (al lado de Output y Debugger).
2. Hacemos clic en **Add Bus** para crear un nuevo canal de mezcla.
3. Hacemos doble clic sobre el nombre del nuevo bus (por defecto, `New Bus`) y lo renombramos como `SFX`.
4. En la parte inferior de la columna SFX, hacemos clic en **Add Effect** y elegimos **LowPassFilter**. Esto crea el slot 0, que el código usa para aplicar el efecto sordo durante la ejecución.

![Bus SFX con el efecto Filter](../images/Imagenes-BusAudio/image8.png)

## Descargar los assets

1. Descargamos las tres pistas de Eric Matyas (soundimage.org):
   - [Ruins-on-Rigel-3.mp3](https://soundimage.org/wp-content/uploads/2021/10/Ruins-on-Rigel-3.mp3)
   - [Cyber-Street-Cruising.mp3](https://soundimage.org/wp-content/uploads/2021/10/Cyber-Street-Cruising.mp3)
   - [Galactic-Pole-Position.mp3](https://soundimage.org/wp-content/uploads/2021/10/Galactic-Pole-Position.mp3)
2. Creamos una carpeta llamada `audio` y guardamos ahí los tres mp3.
3. Entramos a [Game Icons de Kenney](https://kenney.nl/assets/game-icons), tocamos **Download** y descomprimimos el zip.
4. Creamos una carpeta llamada `imagenes` y copiamos ahí el archivo `PNG/White/2x/audioOn.png` del zip. Es el ícono de un parlante, en blanco para poder pintarlo de cualquier color.

La carpeta `audio` debe quedar así:

![Carpeta audio dentro del proyecto](../images/Imagenes-BusAudio/image17.png)

## Crear AudioCentro

1. En el panel **Scene**, hacemos clic derecho sobre `main` y elegimos **Add Child Node**.
2. Buscamos y agregamos un nodo `AudioStreamPlayer2D`.
3. Lo renombramos como `AudioCentro`.
4. Desde el panel **FileSystem**, arrastramos `Ruins-on-Rigel-3.mp3` a la propiedad **Stream** del Inspector.
5. En **Parameters**, activamos **Looping**. Esta opción aparece recién cuando el nodo tiene un Stream.
6. Activamos **Autoplay** para que el sonido arranque solo al iniciar la escena.
7. En **Bus**, cambiamos `Master` por `SFX`. Así, la pista pasa por el canal que creamos en «Crear el bus SFX».
8. En **Transform → Position**, escribimos `x: 576` e `y: 324`. Es el centro de la pantalla, que mide 1152 × 648.
9. Hacemos clic derecho sobre `AudioCentro`, elegimos **Add Child Node** y agregamos un `Sprite2D`.
10. Desde **FileSystem**, arrastramos `audioOn.png` a la propiedad **Texture** del `Sprite2D`. Ahora la fuente de sonido se ve como un parlante.

## Agregar las otras dos fuentes

1. Seleccionamos `AudioCentro` y lo duplicamos dos veces con Ctrl + D. Las copias traen también su `Sprite2D`.
2. Renombramos las copias como `AudioIzquierda` y `AudioDerecha` (clic derecho → **Rename**).
3. En **Stream**, le asignamos `Cyber-Street-Cruising.mp3` a `AudioIzquierda` y `Galactic-Pole-Position.mp3` a `AudioDerecha`.
4. Verificamos que las dos copias mantengan **Bus** en `SFX` y **Looping** activado.
5. En **Transform → Position**, ponemos `AudioIzquierda` en `x: 150`, `y: 324` y `AudioDerecha` en `x: 1000`, `y: 324`.
6. Seleccionamos el `Sprite2D` de cada fuente y, en **Visibility → Modulate**, le elegimos un color: rojo para `AudioIzquierda`, verde para `AudioCentro` y azul para `AudioDerecha`. Como el ícono es blanco, toma el color elegido.

Sin una cámara, Godot escucha desde el centro de la pantalla: por eso cada fuente suena más por el parlante de su lado.

![Visor 2D del Ejemplo](../images/Imagenes-BusAudio/image18.png)

## El script

1. Hacemos clic derecho sobre `main` y elegimos **Attach Script**.
2. Tocamos **Create**.

![Menú con la opción Attach Script](../images/Imagenes-BusAudio/image3.png)
![Ventana Attach Node Script](../images/Imagenes-BusAudio/image10.png)

3. Reemplazamos el contenido de `main.gd` por este script:

```gdscript
extends Node2D

@onready var audio_izq = $AudioIzquierda
@onready var audio_cen = $AudioCentro
@onready var audio_der = $AudioDerecha

var posicion_virtual : float = 0.0

func _ready():
	fijar_volumen_bus_lineal("SFX", 0.8)
	modificar_filtro_bus("SFX", 20000.0)
	_actualizar_mezcla()

func _process(delta):
	if Input.is_action_pressed("ui_right") or Input.is_key_pressed(KEY_D):
		posicion_virtual = clamp(posicion_virtual + delta * 1.5, -1.0, 1.0)
		_actualizar_mezcla()

	if Input.is_action_pressed("ui_left") or Input.is_key_pressed(KEY_A):
		posicion_virtual = clamp(posicion_virtual - delta * 1.5, -1.0, 1.0)
		_actualizar_mezcla()

func _unhandled_input(event):
	if event.is_action_pressed("ui_accept"):
		modificar_filtro_bus("SFX", 450.0)
		_pintar_parlantes(Color(0.4, 0.4, 0.4))

	if event.is_action_pressed("ui_cancel"):
		modificar_filtro_bus("SFX", 20000.0)
		_pintar_parlantes(Color.WHITE)

func _actualizar_mezcla():
	var vol_izq : float = 0.0
	var vol_der : float = 0.0
	var vol_cen : float = 0.0

	if posicion_virtual < 0.0:
		vol_izq = abs(posicion_virtual)
		vol_cen = 1.0 - abs(posicion_virtual)
		vol_der = 0.0
	elif posicion_virtual > 0.0:
		vol_izq = 0.0
		vol_cen = 1.0 - posicion_virtual
		vol_der = posicion_virtual
	else:
		vol_izq = 0.0
		vol_der = 0.0
		vol_cen = 1.0

	audio_izq.volume_db = linear_to_db(vol_izq)
	audio_der.volume_db = linear_to_db(vol_der)
	audio_cen.volume_db = linear_to_db(vol_cen)

	print("[CONSOLA] Posición: %.2f | Izq: %.0f%% | Cen: %.0f%% | Der: %.0f%%" % [posicion_virtual, vol_izq * 100, vol_cen * 100, vol_der * 100])

	_mostrar_volumen(audio_izq, vol_izq)
	_mostrar_volumen(audio_cen, vol_cen)
	_mostrar_volumen(audio_der, vol_der)

func _mostrar_volumen(parlante, volumen: float):
	parlante.get_node("Sprite2D").scale = Vector2.ONE * (0.5 + volumen)

func _pintar_parlantes(color: Color):
	for parlante in [audio_izq, audio_cen, audio_der]:
		parlante.modulate = color

func fijar_volumen_bus_lineal(nombre_bus: String, valor_lineal: float):
	var bus_index = AudioServer.get_bus_index(nombre_bus)
	if bus_index != -1:
		AudioServer.set_bus_volume_db(bus_index, linear_to_db(valor_lineal))

func modificar_filtro_bus(nombre_bus: String, nueva_frecuencia: float):
	var bus_index = AudioServer.get_bus_index(nombre_bus)
	if bus_index != -1:
		var efecto = AudioServer.get_bus_effect(bus_index, 0)
		if efecto is AudioEffectFilter:
			efecto.cutoff_hz = nueva_frecuencia
```

- **`audio_izq`, `audio_cen` y `audio_der`:** las referencias a los tres `AudioStreamPlayer` de la escena.
- **`posicion_virtual`:** controla la mezcla. Va de `-1.0` (todo a la izquierda) a `1.0` (todo a la derecha), pasando por `0.0` (el centro).
- **`_ready()`:** pone el bus `SFX` al 80 % y abre el filtro a 20000 Hz, porque el `LowPassFilter` arranca cortando en 2000 Hz.
- **`_process()`:** mueve `posicion_virtual` con las flechas o con las teclas A y D, y actualiza la mezcla.
- **`_unhandled_input()`:** es el efecto general del bus. Enter o Espacio (`ui_accept`) cierran el filtro a 450 Hz y oscurecen los parlantes, porque el sonido queda sordo. Escape (`ui_cancel`) lo abre de nuevo y los parlantes vuelven a su color.
- **`_actualizar_mezcla()`:** calcula el volumen lineal de cada pista, de 0.0 a 1.0:
  - hacia la izquierda, sube la pista izquierda, baja la del centro y la derecha queda apagada;
  - hacia la derecha, pasa lo mismo del otro lado;
  - en el centro, que es como arranca la aplicación, solo suena la pista del centro.

  Después convierte cada volumen a decibeles con `linear_to_db()`, muestra los porcentajes en la consola (**Output**) y actualiza los parlantes.
- **`_mostrar_volumen()`:** cada parlante muestra su volumen con su tamaño: escala 0.5 en silencio y 1.5 al máximo volumen.
- **`_pintar_parlantes()`:** cambia el `modulate` de los tres parlantes. El `modulate` del nodo padre se combina con el color de su `Sprite2D`.
- **`fijar_volumen_bus_lineal()` y `modificar_filtro_bus()`:** buscan el bus por su nombre con `AudioServer` y cambian su volumen o la frecuencia de corte del filtro, que es el primer efecto del bus.

## Ejecutar y probar

1. Presionamos F5 o el botón **Run Project**, arriba a la derecha.

2. Como el proyecto todavía no tiene escena principal, Godot lo pregunta: tocamos **Select Current**.

![Ventana para elegir la escena principal](../images/Imagenes-BusAudio/image2.png)

3. Al arrancar, la pista del centro (Ruins-on-Rigel-3) suena al máximo volumen: el parlante verde se ve grande y los otros dos, chicos.
4. **Derecha (tecla D):** mantenela apretada. El parlante verde se achica mientras el azul crece, igual que el volumen de sus pistas, hasta que queda sonando solo la de la derecha (Galactic-Pole-Position). En **Output** se ven los porcentajes cambiando.
5. **Izquierda (tecla A):** el azul se achica, el verde vuelve a crecer al pasar por el centro y, si seguís apretando, el rojo queda grande y sonando solo la pista izquierda (Cyber-Street-Cruising).
6. **Filtro:** presioná Enter en cualquier momento. Los tres parlantes se oscurecen y las tres pistas se vuelven sordas a la vez, porque el efecto está en el bus `SFX`. Presioná Escape para restaurarlas.

<video width="100%" controls>
  <source src="../images/Imagenes-BusAudio/bus-audio.mp4" type="video/mp4">
  Tu navegador no soporta la reproducción de videos.
</video>

Con un solo script controlamos el balance entre varias pistas, y con un único parámetro del bus transformamos todo el sonido a la vez. A partir de acá, podés probar otros efectos (Reverb, Delay) y crear cosas más elaboradas.

## Créditos de Assets

- **Música:** "Ruins on Rigel 3", "Cyber Street Cruising" y "Galactic Pole Position", de Eric Matyas ([soundimage.org](https://soundimage.org/sci-fi-10/)). Uso libre con atribución: "Music by Eric Matyas, www.soundimage.org".
- **Íconos:** "Game Icons", de Kenney ([kenney.nl](https://kenney.nl/assets/game-icons)). Licencia CC0.
