# El script: oscilloscope.gd

En este archivo se escribe, por partes, el script `oscilloscope.gd` que se agregó al nodo `Oscilloscope` en el paso 11. Cada parte se explica debajo de su código. Al final está el [código completo](#código-completo) para copiarlo de una sola vez.

## Encabezado, nodos y variables

```gdscript
extends Control
```

- **`extends Control`:** esta línea es obligatoria. Le indica a Godot el tipo de nodo al que pertenece el script, y debe coincidir con el tipo del nodo al que está adjunto.
- **¿Por qué `Control` y no `Node`?** `Control` es la clase base de todos los nodos de interfaz de usuario en Godot. Al extenderla, tenemos acceso a propiedades de layout, anchors, tamaño, etc.

Debajo de `extends Control` van las referencias a los nodos de la escena:

```gdscript
@onready var audio_player: AudioStreamPlayer = $AudioStreamPlayer
@onready var screen_panel: Panel = $MarginContainer/VBox/ScreenPanel
@onready var waveform_line: Line2D = $MarginContainer/VBox/ScreenPanel/WaveformLine
@onready var freq_slider: HSlider = $MarginContainer/VBox/FreqRow/FreqSlider
@onready var freq_label: Label = $MarginContainer/VBox/FreqRow/FreqValueLabel
@onready var amp_slider: HSlider = $MarginContainer/VBox/AmpRow/AmpSlider
@onready var amp_label: Label = $MarginContainer/VBox/AmpRow/AmpValueLabel
@onready var btn_seno: Button = $MarginContainer/VBox/WaveTypeRow/BtnSeno
@onready var btn_cuadrada: Button = $MarginContainer/VBox/WaveTypeRow/BtnCuadrada
@onready var btn_triangular: Button = $MarginContainer/VBox/WaveTypeRow/BtnTriangular
@onready var btn_sierra: Button = $MarginContainer/VBox/WaveTypeRow/BtnSierra
@onready var info_label: Label = $MarginContainer/VBox/InfoLabel
```

- **`$ruta/al/nodo`:** el signo `$` busca un nodo por su ruta relativa al nodo que tiene el script. Como el script está en `Oscilloscope`, `$MarginContainer/VBox/ScreenPanel` busca el hijo `MarginContainer` → su hijo `VBox` → su hijo `ScreenPanel`.
- **`@onready`:** garantiza que la variable se inicializa después de que el árbol de nodos está completamente construido. Si no usáramos `@onready` y la asignáramos directamente, la variable quedaría en `null` porque los nodos hijos todavía no están en el árbol.
- **Error común:** si el nombre del nodo en la escena no coincide exactamente con la ruta usada en `$`, Godot muestra el error `Node not found: "MarginContainer/VBox/ScreenPanel"`. Los nombres distinguen mayúsculas de minúsculas.

Después vienen las constantes del generador de audio y las variables que guardan el estado del osciloscopio:

```gdscript
const MIX_RATE: float = 22050.0
const BUFFER_LENGTH: float = 0.1
const NUM_POINTS: int = 400

var wave_type: int = 0
var pulse_hz: float = 440.0
var amplitude: float = 0.5
var phase: float = 0.0
var playback: AudioStreamGeneratorPlayback
var is_visual_ready: bool = false
var wave_buttons: Array[Button]

const WAVE_COLORS: Array = [
	Color(0.1, 1.0, 0.5, 1.0),
	Color(1.0, 0.55, 0.1, 1.0),
	Color(0.35, 0.75, 1.0, 1.0),
	Color(1.0, 0.2, 0.6, 1.0),
]

const WAVE_FORMULAS: Array = [
	"Seno: sin(fase × TAU)",
	"Cuadrada: 1 si sin(fase × TAU) >= 0, si no -1",
	"Triangular: (2 / PI) × asin(sin(fase × TAU))",
	"Sierra: 2 × fmod(fase, 1) - 1",
]
```

- **const vs var:** las constantes (`const`) no pueden cambiar después de definirse. Nos protegen de modificarlas por accidente y le permiten a Godot optimizarlas internamente:
  - `MIX_RATE = 22050` → mitad de trabajo.
  - `BUFFER_LENGTH = 0.1` → 100 ms de margen.
  - `NUM_POINTS = 400` → curva suave.
- **`wave_type`:** la onda elegida: `0` es seno, `1` cuadrada, `2` triangular y `3` sierra.
- **`phase`:** la variable más crítica. "Recuerda" en qué punto del ciclo de onda estamos entre un frame y el siguiente. Sin ella, la onda empezaría desde 0 cada frame y sonaría como ruido.
- **`playback`:** el objeto que escribe en el buffer de audio. Se obtiene en `_ready()`.
- **`is_visual_ready`:** evita que se llame a `_update_visual()` antes de que existan los puntos del `Line2D`.
- **`wave_buttons`:** los cuatro botones de onda en un array, para poder recorrerlos.
- **`WAVE_COLORS`:** el color de cada onda, en el mismo orden: verde cian (seno), naranja (cuadrada), azul cielo (triangular) y rosa magenta (sierra).
- **`WAVE_FORMULAS`:** la fórmula de cada onda, para mostrarla en `InfoLabel`.

## _ready(): la inicialización

`_ready()` es llamado por Godot una sola vez, justo cuando el nodo entra a la escena. Es el lugar correcto para toda la inicialización. La función se escribe en tres partes; la primera le da estilo al panel:

```gdscript
func _ready() -> void:
	var panel_style := StyleBoxFlat.new()
	panel_style.bg_color = Color(0.01, 0.06, 0.04)
	panel_style.border_color = Color(0.1, 0.55, 0.35)
	panel_style.set_border_width_all(2)
	panel_style.set_corner_radius_all(4)
	screen_panel.add_theme_stylebox_override("panel", panel_style)
```

- **`bg_color` y `border_color`:** el fondo es verde casi negro, como la pantalla de un osciloscopio real, y el borde es verde medio, para enmarcarla.
- **`set_border_width_all(2)` y `set_corner_radius_all(4)`:** un borde de 2 píxeles en los 4 lados y esquinas redondeadas de 4 píxeles.
- **`add_theme_stylebox_override("panel", ...)`:** el string `"panel"` es el nombre del estilo que reemplazamos. Lo cambia solo para este nodo, sin afectar a otros `Panel` de la escena.
- **`:=`:** el operador de inferencia de tipo. Godot deduce que `panel_style` es de tipo `StyleBoxFlat`; es equivalente a `var panel_style: StyleBoxFlat = StyleBoxFlat.new()`.
- **¿Por qué desde código?** Podríamos configurar el estilo desde el **Inspector**, pero hacerlo en código tiene ventajas:
  - El estilo está documentado junto con la lógica.
  - Es más fácil de entender para otro estudiante.
  - Podemos cambiarlo desde el código si queremos.
  - Es útil en proyectos educativos, donde importa que todo quede a la vista.

La parte 2 sigue dentro de `_ready()`, debajo de la anterior, y configura el audio procedural:

```gdscript
	var stream := AudioStreamGenerator.new()
	stream.mix_rate = MIX_RATE
	stream.buffer_length = BUFFER_LENGTH
	audio_player.stream = stream
	audio_player.play()
	playback = audio_player.get_stream_playback()
```

- **El orden importa:**
  1. `AudioStreamGenerator.new()` crea el recurso generador de audio.
  2. `stream.mix_rate = ...` configura el sample rate: 22050 Hz.
  3. `stream.buffer_length = ...` configura el tamaño del buffer: 0.1 segundos, o 100 ms.
  4. `audio_player.stream = stream` asigna el stream al `AudioStreamPlayer`. `stream` acepta cualquier `AudioStream`, y nuestro `AudioStreamGenerator` es uno.
  5. `audio_player.play()` inicia la reproducción: Godot empieza a pedirle samples al buffer, y desde ese momento tenemos que llenarlo en `_process()`.
  6. `playback = get_stream_playback()` obtiene el objeto que escribe en el buffer.
- **Error crítico:** si `get_stream_playback()` se llama antes de `play()`, `playback` queda en `null`. Después, `_process()` intenta llamar a `playback.get_frames_available()` y el juego se detiene con el error `Invalid call. Nonexistent function in base Nil`.

La parte 3, también dentro de `_ready()`, conecta las señales de la interfaz e inicializa el dibujo:

```gdscript
	freq_slider.value_changed.connect(_on_freq_changed)
	amp_slider.value_changed.connect(_on_amp_changed)

	wave_buttons = [btn_seno, btn_cuadrada, btn_triangular, btn_sierra]

	btn_seno.pressed.connect(func(): _set_wave_type(0))
	btn_cuadrada.pressed.connect(func(): _set_wave_type(1))
	btn_triangular.pressed.connect(func(): _set_wave_type(2))
	btn_sierra.pressed.connect(func(): _set_wave_type(3))
	_update_wave_button_highlight(0)
	info_label.text = WAVE_FORMULAS[0]

	await get_tree().process_frame
	_init_waveform_points()
	is_visual_ready = true

	freq_label.text = "%.0f Hz" % pulse_hz
	amp_label.text = "%.2f" % amplitude
```

- **`value_changed`:** es la señal que emite cada slider cuando el usuario lo mueve; se conecta a una función que actualiza el valor.
- **`func(): _set_wave_type(0)`:** la señal `pressed` de un botón no envía ningún dato, pero `_set_wave_type()` necesita saber qué onda se eligió. La lambda permite conectar cada botón con su número: el de Seno llama a `_set_wave_type(0)`, el de Cuadrada a `_set_wave_type(1)`, etc. Las lambdas se ven en el capítulo [Expresiones Lambda](../clase-27-lambda/lambda.md).
- **`_update_wave_button_highlight(0)` e `info_label.text`:** al empezar, resaltan el botón de Seno y muestran la fórmula de la onda inicial.
- **`await get_tree().process_frame`:** pausa `_ready()` exactamente un fotograma. Es necesario porque, cuando `_ready()` corre, Godot todavía no calculó el tamaño real de `ScreenPanel`. Sin este `await`, `screen_panel.size` vale `Vector2(0, 0)` y todos los puntos del `Line2D` quedan en `(0, 0)`.
- **`"%.0f Hz"` y `"%.2f"`:** las etiquetas arrancan con los valores iniciales. Son cadenas de formato: `"%.0f"` muestra un `float` sin decimales (por ejemplo, `440`) y `"%.2f"` con 2 decimales fijos (por ejemplo, `0.50`). El operador `%` aplica el formato.

## _init_waveform_points(): los puntos del Line2D

```gdscript
func _init_waveform_points() -> void:
	waveform_line.clear_points()

	var center_y: float = screen_panel.size.y * 0.5
	var w: float = screen_panel.size.x

	for i in range(NUM_POINTS):
		var x: float = (float(i) / float(NUM_POINTS - 1)) * w
		waveform_line.add_point(Vector2(x, center_y))
```

- **`clear_points()`:** primero limpia cualquier punto existente.
- **`center_y` y `w`:** la mitad vertical y el ancho total del panel.
- **El `for`:** crea `NUM_POINTS` (400) puntos distribuidos de manera uniforme a lo largo del panel, de 0 (izquierda) a `w` (derecha). Godot los une con líneas.
- **¿Por qué `NUM_POINTS - 1` y no `NUM_POINTS`?** Con `NUM_POINTS` (400), el último punto estaría en 399/400 × w, el 99.75 % del ancho. Con `NUM_POINTS - 1` (399), el último punto llega a 399/399 × w, el 100 % exacto. Así la onda ocupa todo el ancho del panel.
- **La onda empieza plana:** todos los puntos arrancan en el centro (`y = center_y`). En el siguiente frame, `_update_visual()` los mueve a sus posiciones reales. Después de esta función, `is_visual_ready` pasa a `true`, lo que habilita `_update_visual()` en `_process()`.

## _process() y _fill_audio_buffer(): el audio

`_process(delta)` es llamado por Godot en cada fotograma (normalmente 60 por segundo). Es el corazón del ciclo: audio + visualización.

```gdscript
func _process(_delta: float) -> void:
	if playback:
		_fill_audio_buffer()

	if is_visual_ready:
		_update_visual()
```

- **`if playback`:** verifica que `playback` no sea `null` antes de usarlo; podría serlo si la inicialización falló. Si está bien, llena el buffer de audio.
- **`if is_visual_ready`:** redibuja la onda en pantalla.
- **`_delta` con guion bajo:** el guion bajo indica que la variable no se usa a propósito. Usamos `get_frames_available()` para saber cuánto llenar, no el tiempo transcurrido.
- **Orden de operaciones por frame:**
  - Frame N: se ejecuta `_process()`
    - `if playback:` → `_fill_audio_buffer()`
      - `get_frames_available()` → ¿cuántos espacios vacíos hay? (por ejemplo, 368 a 60 fps)
      - `increment = pulse_hz / MIX_RATE` (por ejemplo, 440 / 22050 ≈ 0.01995)
      - se repite 368 veces: `push_frame()` + `phase += increment`
    - `if is_visual_ready:` → `_update_visual()`
      - se repite 400 veces: `set_point_position()` (onda en pantalla)

`_fill_audio_buffer()` es el núcleo del audio procedural:

```gdscript
func _fill_audio_buffer() -> void:
	var frames_available: int = playback.get_frames_available()
	var increment: float = pulse_hz / MIX_RATE

	for _i in range(frames_available):
		var sample: float = _get_sample(phase) * amplitude
		playback.push_frame(Vector2.ONE * sample)
		phase = fmod(phase + increment, 1.0)
```

- **`frames_available`:** cuántos espacios vacíos hay en el buffer en este momento. A 60 fps y 22050 Hz, se generan 22050 / 60 ≈ 368 frames de audio por cada frame visual. Con el buffer de 100 ms (2205 frames), `get_frames_available()` devuelve unos 370 cuando el sistema está estable.
- **`increment`:** cuánto avanza la fase en cada sample.
- **El `for`:** llena todos los espacios disponibles. En cada vuelta calcula el valor de la onda en la fase actual, lo envía al buffer y avanza la fase.
- **`push_frame(Vector2.ONE * sample)`:** `Vector2.ONE` es `Vector2(1, 1)`. Al multiplicarlo por `sample`, obtenemos `Vector2(sample, sample)`. El primer componente va al canal izquierdo y el segundo al derecho: el mismo valor en ambos es audio mono.
- **`fmod(phase + increment, 1.0)`:** mantiene la fase en [0.0, 1.0). Cuando la suma supera 1.0, `fmod` la devuelve al inicio, y así la onda se repite sin cortes.

## _get_sample(): las 4 formas de onda

```gdscript
func _get_sample(p: float) -> float:
	match wave_type:
		0:
			return sin(p * TAU)
		1:
			return 1.0 if sin(p * TAU) >= 0.0 else -1.0
		2:
			return (2.0 / PI) * asin(sin(p * TAU))
		3:
			return 2.0 * fmod(p, 1.0) - 1.0
		_:
			return 0.0
```

- **`_get_sample(p)`:** devuelve el valor de la onda, de -1.0 a +1.0, para la fase `p`. Cada tipo usa una fórmula distinta sobre la misma fase:
  - `0`, senoidal: curva suave.
  - `1`, cuadrada: escalones entre +1 y -1.
  - `2`, triangular: rampas lineales.
  - `3`, sierra (sawtooth): rampa + caída.
  - `_`, el caso por defecto: nunca debería ocurrir, porque `wave_type` siempre va de 0 a 3.
- **TAU y PI:** `TAU` = 2π ≈ 6.2832 y `PI` ≈ 3.1416 son constantes matemáticas incorporadas en GDScript. Usar `TAU` en vez de `2.0 * PI` es más legible.
- **¿Por qué `match` en vez de `if`/`elif`?** `match` es el equivalente de `switch` en GDScript. Cuando se compara una misma variable con varios valores, se lee más claro que una cadena de `if`.

## _update_visual(): el dibujo de la onda

```gdscript
func _update_visual() -> void:
	var w: float = screen_panel.size.x
	var h: float = screen_panel.size.y
	var center_y: float = h * 0.5
	var margin: float = 8.0

	var cycles: float = pulse_hz / 220.0

	for i in range(NUM_POINTS):
		var visual_phase: float = fmod((float(i) / float(NUM_POINTS)) * cycles, 1.0)
		var sample: float = _get_sample(visual_phase) * amplitude
		var x: float = (float(i) / float(NUM_POINTS - 1)) * w
		var y: float = center_y - sample * (center_y - margin)
		waveform_line.set_point_position(i, Vector2(x, y))
```

- **`w`, `h`, `center_y` y `margin`:** el ancho y el alto del panel, su línea central y un margen de 8 píxeles arriba y abajo.
- **`cycles`:** la cantidad de ciclos dibujados es proporcional a la frecuencia. A 440 Hz se ven 2 ciclos; al subir a 880 Hz se ven 4, así que la onda se ve el doble de comprimida, igual que el tono sube una octava. La pantalla no muestra los 440 ciclos reales de cada segundo (serían líneas pegadas), sino una versión a escala.
- **`visual_phase`:** en qué parte del ciclo cae cada punto.
- **`x`:** la posición horizontal del punto, de izquierda a derecha.
- **`y`, el sistema de coordenadas 2D:** en Godot 2D, `Y = 0` es arriba y la Y positiva va hacia abajo (al revés que en matemáticas). Por eso usamos `center_y - sample × escala`:
  - Cuando `sample = +1.0`: `y = center_y - 1 × escala` → el punto sube (Y disminuye) ✓
  - Cuando `sample = -1.0`: `y = center_y + 1 × escala` → el punto baja (Y aumenta) ✓
- **`set_point_position(i, Vector2(x, y))`:** mueve el punto de índice `i` a la nueva posición. Es más eficiente que `clear_points()` + `add_point()` en cada frame, porque reutiliza los puntos existentes en vez de recrear la lista completa.
- **Misma fórmula para el audio y el dibujo:** `_get_sample()` se usa en dos lugares en cada frame: en `_fill_audio_buffer()`, para el audio, y en `_update_visual()`, para el `Line2D`. Como es la misma función, la forma que se ve y la que se escucha siempre coinciden.

## Handlers de UI: sliders y botones

```gdscript
func _on_freq_changed(value: float) -> void:
	pulse_hz = value
	freq_label.text = "%.0f Hz" % pulse_hz

func _on_amp_changed(value: float) -> void:
	amplitude = value
	amp_label.text = "%.2f" % amplitude

func _set_wave_type(type: int) -> void:
	wave_type = type
	phase = 0.0
	waveform_line.default_color = WAVE_COLORS[type]
	info_label.text = WAVE_FORMULAS[type]
	_update_wave_button_highlight(type)

func _update_wave_button_highlight(active: int) -> void:
	for i in range(wave_buttons.size()):
		if i == active:
			wave_buttons[i].modulate = WAVE_COLORS[i]
		else:
			wave_buttons[i].modulate = Color(0.55, 0.55, 0.55)
```

- **`_on_freq_changed()`:** se llama cuando el usuario mueve `FreqSlider`. `value` es el nuevo valor del slider, de 50.0 a 1200.0.
- **`_on_amp_changed()`:** se llama cuando el usuario mueve `AmpSlider`, de 0.0 a 1.0.
- **`_set_wave_type()`:** se llama cuando el usuario presiona cualquier botón de onda. `type` es el número de la onda (0 a 3), y con él se cambian el color de la línea y la fórmula de `InfoLabel`.
- **`phase = 0.0` al cambiar de onda:** al elegir otra onda, la fase vuelve a `0.0` y la onda nueva empieza desde el comienzo de su ciclo. Es posible que se escuche un chasquido breve al cambiar. Imaginá que la senoidal está en `phase = 0.75`, en su punto más bajo (`-1.0`), y elegís la cuadrada: en la fase `0.0` la cuadrada vale `+1.0`. El sonido salta de golpe de `-1.0` a `+1.0`, y ese salto se escucha como un clic. Para evitarlo del todo habría que pasar de una onda a la otra de forma gradual (un fundido), algo que queda fuera del alcance de este proyecto.
- **`_update_wave_button_highlight()`:** resalta el botón activo con el color de su onda y atenúa los demás.
- **`modulate`:** es una propiedad de los nodos 2D y de interfaz (los que heredan de `CanvasItem`). Multiplica el color de todo lo que dibuja el nodo por el color asignado. `Color(0.55, 0.55, 0.55)` es un gris al 55 %.

## Código completo

Este es el script entero, con todas las partes anteriores juntas. Podés copiarlo y pegarlo en `oscilloscope.gd`, reemplazando todo su contenido:

```gdscript
extends Control

@onready var audio_player: AudioStreamPlayer = $AudioStreamPlayer
@onready var screen_panel: Panel = $MarginContainer/VBox/ScreenPanel
@onready var waveform_line: Line2D = $MarginContainer/VBox/ScreenPanel/WaveformLine
@onready var freq_slider: HSlider = $MarginContainer/VBox/FreqRow/FreqSlider
@onready var freq_label: Label = $MarginContainer/VBox/FreqRow/FreqValueLabel
@onready var amp_slider: HSlider = $MarginContainer/VBox/AmpRow/AmpSlider
@onready var amp_label: Label = $MarginContainer/VBox/AmpRow/AmpValueLabel
@onready var btn_seno: Button = $MarginContainer/VBox/WaveTypeRow/BtnSeno
@onready var btn_cuadrada: Button = $MarginContainer/VBox/WaveTypeRow/BtnCuadrada
@onready var btn_triangular: Button = $MarginContainer/VBox/WaveTypeRow/BtnTriangular
@onready var btn_sierra: Button = $MarginContainer/VBox/WaveTypeRow/BtnSierra
@onready var info_label: Label = $MarginContainer/VBox/InfoLabel

const MIX_RATE: float = 22050.0
const BUFFER_LENGTH: float = 0.1
const NUM_POINTS: int = 400

var wave_type: int = 0
var pulse_hz: float = 440.0
var amplitude: float = 0.5
var phase: float = 0.0
var playback: AudioStreamGeneratorPlayback
var is_visual_ready: bool = false
var wave_buttons: Array[Button]

const WAVE_COLORS: Array = [
	Color(0.1, 1.0, 0.5, 1.0),
	Color(1.0, 0.55, 0.1, 1.0),
	Color(0.35, 0.75, 1.0, 1.0),
	Color(1.0, 0.2, 0.6, 1.0),
]

const WAVE_FORMULAS: Array = [
	"Seno: sin(fase × TAU)",
	"Cuadrada: 1 si sin(fase × TAU) >= 0, si no -1",
	"Triangular: (2 / PI) × asin(sin(fase × TAU))",
	"Sierra: 2 × fmod(fase, 1) - 1",
]


func _ready() -> void:
	var panel_style := StyleBoxFlat.new()
	panel_style.bg_color = Color(0.01, 0.06, 0.04)
	panel_style.border_color = Color(0.1, 0.55, 0.35)
	panel_style.set_border_width_all(2)
	panel_style.set_corner_radius_all(4)
	screen_panel.add_theme_stylebox_override("panel", panel_style)

	var stream := AudioStreamGenerator.new()
	stream.mix_rate = MIX_RATE
	stream.buffer_length = BUFFER_LENGTH
	audio_player.stream = stream
	audio_player.play()
	playback = audio_player.get_stream_playback()

	freq_slider.value_changed.connect(_on_freq_changed)
	amp_slider.value_changed.connect(_on_amp_changed)
	wave_buttons = [btn_seno, btn_cuadrada, btn_triangular, btn_sierra]
	btn_seno.pressed.connect(func(): _set_wave_type(0))
	btn_cuadrada.pressed.connect(func(): _set_wave_type(1))
	btn_triangular.pressed.connect(func(): _set_wave_type(2))
	btn_sierra.pressed.connect(func(): _set_wave_type(3))
	_update_wave_button_highlight(0)
	info_label.text = WAVE_FORMULAS[0]

	await get_tree().process_frame
	_init_waveform_points()
	is_visual_ready = true

	freq_label.text = "%.0f Hz" % pulse_hz
	amp_label.text = "%.2f" % amplitude


func _init_waveform_points() -> void:
	waveform_line.clear_points()
	var center_y: float = screen_panel.size.y * 0.5
	var w: float = screen_panel.size.x
	for i in range(NUM_POINTS):
		var x: float = (float(i) / float(NUM_POINTS - 1)) * w
		waveform_line.add_point(Vector2(x, center_y))


func _process(_delta: float) -> void:
	if playback:
		_fill_audio_buffer()
	if is_visual_ready:
		_update_visual()


func _fill_audio_buffer() -> void:
	var frames_available: int = playback.get_frames_available()
	var increment: float = pulse_hz / MIX_RATE
	for _i in range(frames_available):
		var sample: float = _get_sample(phase) * amplitude
		playback.push_frame(Vector2.ONE * sample)
		phase = fmod(phase + increment, 1.0)


func _get_sample(p: float) -> float:
	match wave_type:
		0:
			return sin(p * TAU)
		1:
			return 1.0 if sin(p * TAU) >= 0.0 else -1.0
		2:
			return (2.0 / PI) * asin(sin(p * TAU))
		3:
			return 2.0 * fmod(p, 1.0) - 1.0
		_:
			return 0.0


func _update_visual() -> void:
	var w: float = screen_panel.size.x
	var h: float = screen_panel.size.y
	var center_y: float = h * 0.5
	var margin: float = 8.0
	var cycles: float = pulse_hz / 220.0
	for i in range(NUM_POINTS):
		var visual_phase: float = fmod((float(i) / float(NUM_POINTS)) * cycles, 1.0)
		var sample: float = _get_sample(visual_phase) * amplitude
		var x: float = (float(i) / float(NUM_POINTS - 1)) * w
		var y: float = center_y - sample * (center_y - margin)
		waveform_line.set_point_position(i, Vector2(x, y))


func _on_freq_changed(value: float) -> void:
	pulse_hz = value
	freq_label.text = "%.0f Hz" % pulse_hz


func _on_amp_changed(value: float) -> void:
	amplitude = value
	amp_label.text = "%.2f" % amplitude


func _set_wave_type(type: int) -> void:
	wave_type = type
	phase = 0.0
	waveform_line.default_color = WAVE_COLORS[type]
	info_label.text = WAVE_FORMULAS[type]
	_update_wave_button_highlight(type)


func _update_wave_button_highlight(active: int) -> void:
	for i in range(wave_buttons.size()):
		if i == active:
			wave_buttons[i].modulate = WAVE_COLORS[i]
		else:
			wave_buttons[i].modulate = Color(0.55, 0.55, 0.55)
```

## Flujo de Datos: Del Slider al Sonido

Esto es exactamente lo que pasa cuando el usuario mueve el slider de Frecuencia de 440 Hz a 880 Hz:

1. El usuario mueve `FreqSlider` a 880 Hz.
   - La señal `value_changed(880.0)` se emite automáticamente.
2. Se ejecuta `_on_freq_changed(880.0)`.
   - `pulse_hz = 880.0`
   - `freq_label.text = "880 Hz"`
3. En el próximo frame, `_process()` llama a `_fill_audio_buffer()`.
   - `increment = 880.0 / 22050.0 ≈ 0.03991` ← el doble que a 440 Hz.
   - Se repite unas 368 veces: `push_frame(Vector2.ONE × sin(phase × TAU) × 0.5)`.
   - La fase avanza el doble de rápido → 880 ciclos por segundo en el buffer.
4. El driver de audio reproduce el buffer.
   - El usuario escucha un tono una octava más agudo que antes.
5. `_update_visual()` también usa `pulse_hz`.
   - `cycles = 880 / 220 = 4` → se dibujan 4 ciclos en lugar de 2.
   - El `Line2D` muestra la onda el doble de comprimida → el usuario ve el cambio.

**Misma fórmula para el audio y el dibujo:** `_get_sample()` se llama en `_fill_audio_buffer()` (cientos de veces por frame, para el buffer) y en `_update_visual()` (400 veces, para los puntos). Al ser la misma función, el audio y el dibujo siempre coinciden.

## Cómo Ejecutar el Proyecto

1. **Verificar el FileSystem:** en el panel **FileSystem** (abajo a la izquierda) tienen que estar `oscilloscope.tscn`, `oscilloscope.gd` e `icon.svg`.
2. **Ejecutar:** presioná F5. La primera vez, Godot pregunta cuál es la escena principal: tocá **Select Current** para elegir `oscilloscope.tscn`. Las próximas veces la abre directamente.
3. **Interactuar:** mové el slider de Frecuencia, cambiá la Amplitud y presioná los botones de onda. El tono inicial es La4 a 440 Hz, con amplitud 0.5 y onda senoidal.

En el siguiente video se ve el resultado:

<video width="100%" controls>
  <source src="../images/imagens-AudioProcedural/resultado-audio-procedural.mp4" type="video/mp4">
  Tu navegador no soporta la reproducción de videos.
</video>

## Errores Frecuentes y Soluciones

| Error / Síntoma | Causa | Solución |
| --- | --- | --- |
| `Invalid call. Nonexistent function in base Nil` | `playback` es `null`: `get_stream_playback()` se llamó antes de `play()`. | Verificar el orden: stream → `audio_player.stream` → `play()` → `get_stream_playback()`. |
| No hay sonido al ejecutar | Stream no asignado, volumen en 0 o bus desactivado. | Verificar que `audio_player.stream = stream` se ejecuta. Ver la consola **Output**. |
| La onda visual no aparece | Falta `await get_tree().process_frame` → `screen_panel.size = (0, 0)`. | Verificar que el `await` está ANTES de `_init_waveform_points()` en `_ready()`. |
| `Node not found: "MarginContainer/VBox/..."` | El nombre de un nodo en la escena no coincide con la ruta del `$`. | Comparar los nombres: distinguen mayúsculas. `ScreenPanel` ≠ `screenPanel`. |
| El slider de amplitud solo vale 0 o 1 | El **Step** de `AmpSlider` quedó en `1`. | Poner **Step** en `0.01` (paso 7 del armado). |
| Godot pregunta qué escena ejecutar | Todavía no hay escena principal. | Tocar **Select Current** con `oscilloscope.tscn` abierta. |
| Buffer underrun / chasquidos aleatorios | GDScript es muy lento para el sample rate elegido. | Reducir `MIX_RATE` a 22050 (ya lo hacemos) o aumentar `BUFFER_LENGTH` a 0.2. |

## Extensiones Posibles del Proyecto

El osciloscopio es la base. Estas son ideas para extender el proyecto y profundizar el tema:

- **Modo Desafío:** un segundo `AudioStreamPlayer` genera un tono "misterioso". El jugador ajusta los sliders hasta que coincidan. Enseña a reconocer frecuencias de oído.
- **Modulación FM:** un segundo oscilador (modulador) modifica la frecuencia del principal. Produce timbres complejos. Es la base de los sintetizadores FM tipo Yamaha DX7.
- **Envolvente ADSR:** controles de Attack, Decay, Sustain y Release para que el sonido tenga "forma" en el tiempo, como una nota de piano que se apaga gradualmente.
- **Hilo separado (Thread):** mover `_fill_audio_buffer()` a un `Thread` dedicado. Reduce los chasquidos por falta de tiempo y muestra la solución correcta al problema de GDScript en DSP.
- **Piano / Teclado:** reemplazar el slider por teclas de piano donde cada tecla asigna la frecuencia de la nota. Enseña la relación entre notas musicales y Hz.
- **Analizador de espectro:** usar `AudioEffectSpectrumAnalyzerInstance` para mostrar el espectro de frecuencias (FFT) en tiempo real junto al osciloscopio.

## Glosario de Términos

| Término | Definición |
| --- | --- |
| `AudioStreamGenerator` | Recurso de Godot 4 que representa un stream de audio vacío para llenado procedural. |
| `AudioStreamGeneratorPlayback` | Objeto obtenido tras `play()`. Expone `push_frame()` y `get_frames_available()`. |
| Sample / Muestra | Valor numérico que representa la amplitud de la onda en un instante específico. |
| Sample Rate / Mix Rate | Número de samples por segundo. 22050 Hz = 22050 muestras por segundo. |
| Buffer | Memoria intermedia que almacena samples para el driver de audio del sistema. |
| Buffer Underrun | El driver se queda sin samples porque el software no los generó a tiempo. Produce chasquidos. |
| Fase (`phase`) | Variable 0.0-1.0 que indica qué parte del ciclo de onda se está calculando. |
| Frecuencia (Hz) | Ciclos por segundo. Determina el tono (grave = pocos Hz / agudo = muchos Hz). |
| Amplitud | Magnitud de la onda. Determina el volumen percibido. |
| Timbre | Carácter sonoro determinado por la forma de onda y su mezcla de armónicos. |
| Armónico | Frecuencia múltiple de la fundamental que aparece en ondas complejas. |
| DSP | Digital Signal Processing. Procesamiento matemático de señales de audio. |
| `TAU` | Constante matemática 2π ≈ 6.2832. Un ciclo completo expresado en radianes. |
| `fmod(x, 1.0)` | Módulo de números con decimales. Devuelve la parte decimal de x y mantiene la fase en [0.0, 1.0). |
| `Line2D` | Nodo de Godot que dibuja una línea conectando una lista de puntos 2D. |

## Resumen: Lo que Aprendiste

**Conceptos teóricos:**

- Audio procedural vs. pregrabado: generación matemática en tiempo real, sin archivos.
- Samples y sample rate: cómo se convierte en números el sonido continuo.
- Las 4 formas de onda y sus fórmulas: Seno, Cuadrada, Triangular y Sierra.
- Frecuencia, amplitud y timbre: los 3 parámetros que definen un sonido.
- La fase: el contador del ciclo, la variable más crítica del audio procedural.
- Buffer de audio y underrun: por qué el buffer no puede vaciarse.
- Limitaciones de GDScript en DSP, y cómo mitigarlas con 22050 Hz y un buffer corto.

**Habilidades prácticas:**

- Configurar `AudioStreamGenerator` desde código.
- Implementar el loop de llenado con `push_frame()`.
- Calcular el incremento de fase para cualquier frecuencia.
- Escribir las 4 fórmulas de onda en GDScript.
- Construir una interfaz con `MarginContainer` + `VBoxContainer`.
- Usar `Line2D` para dibujar desde el código.
- Conectar señales de `HSlider` y `Button`.
- Usar `await get_tree().process_frame`.
- Aplicar un `StyleBoxFlat` por código.
- Resolver errores de `null` y de "Node not found".
