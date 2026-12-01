# Proyecto: interfaz y joystick virtual

## El joystick virtual

Un joystick virtual es un control dibujado en la pantalla: el jugador apoya el dedo y lo arrastra en la dirección en la que quiere moverse. Es la alternativa cuando no se usan los sensores. Hay dos estilos:

- **Fijo:** siempre en el mismo lugar de la pantalla. Es predecible y fácil de aprender.
- **Dinámico:** aparece donde el jugador toca. Es más flexible, pero menos claro a la vista.

Godot 4.8 trae un nodo para esto, `VirtualJoystick`. En lugar de dar una dirección por código, **activa acciones del Input Map**: al arrastrar el dedo hacia la derecha, es como si se apretara la acción configurada en **Action Right**. Por eso la plataforma no necesita cambios para usarlo.

## Armar la interfaz

**1. Crear la capa de interfaz.** Agregar a `Juego` un `CanvasLayer` llamado `Interfaz`, para que los botones queden fijos en la pantalla y no se muevan con la cámara.

**2. Agregar los botones y textos.** Agregar a `Interfaz` estos nodos. Las posiciones son para la pantalla de 360 × 640 del paso 2 del archivo anterior.

| Nodo             | Tipo     | Configuración                                                                                                                                                                                                                                                                            |
| ---------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BotonReiniciar` | `Button` | **Text** `Reiniciar`. Arriba a la izquierda: **Position** `(12, 12)` y **Size** `(100, 40)`                                                                                                                                                                                              |
| `BotonPausa`     | `Button` | **Text** `Pausa`. **Anchor Preset** `Top Right`, y después **Position** `(248, 12)` y **Size** `(100, 40)`                                                                                                                                                                               |
| `LabelDebug`     | `Label`  | **Position** `(12, 60)`. En **Theme Overrides → Font Sizes**, **Font Size** `12`                                                                                                                                                                                                         |
| `LabelGanar`     | `Label`  | **Text** `¡Llegaste a la meta!`, un salto de línea y `Tocá la pantalla para reiniciar`. **Anchor Preset** `HCenter Wide`; **Horizontal Alignment** y **Vertical Alignment** en `Center`. En **Theme Overrides**: **Font Size** `20`, **Outline Size** `6` y **Font Outline Color** negro |

**3. Agregar el joystick.** Agregar a `Interfaz` un nodo `VirtualJoystick` (se busca por su nombre en **Add Child Node**). Ubicarlo abajo, al centro: **Anchor Preset** `Center Bottom`, y después **Size** `(160, 160)` y **Position** `(100, 440)`. En el **Inspector**:S

| Propiedad         | Valor             |
| ----------------- | ----------------- |
| **Joystick Mode** | `Fixed`           |
| **Action Left**   | `mover_izquierda` |
| **Action Right**  | `mover_derecha`   |
| **Action Up**     | `mover_arriba`    |
| **Action Down**   | `mover_abajo`     |

![Inspector](../images/Imagenes-Mobile/virtualjoystick-inspector.png)

Otras propiedades útiles:

- **Joystick Size** y **Tip Size:** el tamaño del círculo y de la perilla.
- **Deadzone Ratio:** cuánto hay que mover la perilla antes de que active una acción.
- **Visibility Mode:** `When Touched` lo muestra solo mientras se toca.

**4. Crear el menú de pausa.** Agregar a `Interfaz` un `PanelContainer` llamado `MenuPausa`, con **Anchor Preset** `Center`, **Size** `(240, 160)` y **Position** `(60, 240)`. Adentro, un `VBoxContainer` llamado `Opciones`, con **Alignment** `Center` y, en **Theme Overrides → Constants**, **Separation** `12`. Dentro de `Opciones`:

- un `Label` llamado `Titulo`, con **Text** `Pausa` y **Horizontal Alignment** `Center`;
- un `CheckButton` llamado `CheckSensores`, con **Text** `Usar sensores`;
- un `Button` llamado `BotonContinuar`, con **Text** `Continuar`.

No hace falta ocultar `MenuPausa` ni `LabelGanar` en el editor: el script los oculta al empezar.

![Menu Pausa](../images/Imagenes-Mobile/interfaz-usuario.png)

## El script de la interfaz

**5. Crear el script.** Agregarle a `Interfaz` un script nuevo, `res://scripts/interfaz.gd`:

```gdscript
extends CanvasLayer

var en_meta := false

@onready var plataforma: AnimatableBody3D = $"../Plataforma"
@onready var menu_pausa: PanelContainer = $MenuPausa
@onready var check_sensores: CheckButton = $MenuPausa/Opciones/CheckSensores
@onready var joystick: VirtualJoystick = $VirtualJoystick
@onready var label_ganar: Label = $LabelGanar
@onready var label_debug: Label = $LabelDebug


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	menu_pausa.visible = false
	label_ganar.visible = false
	check_sensores.button_pressed = plataforma.usar_sensores
	aplicar_modo_sensores(plataforma.usar_sensores)
	$BotonPausa.pressed.connect(pausar)
	$BotonReiniciar.pressed.connect(reiniciar)
	$MenuPausa/Opciones/BotonContinuar.pressed.connect(continuar)
	check_sensores.toggled.connect(aplicar_modo_sensores)
	plataforma.meta_cambio.connect(_on_meta_cambio)


func _process(_delta: float) -> void:
	var gyro := Input.get_gyroscope()
	var accel := Input.get_accelerometer()
	label_debug.text = "GYRO: %.2f, %.2f, %.2f\nACCEL: %.2f, %.2f, %.2f" % [
		gyro.x, gyro.y, gyro.z,
		accel.x, accel.y, accel.z,
	]


func _unhandled_input(event: InputEvent) -> void:
	if en_meta and event is InputEventScreenTouch and event.pressed:
		reiniciar()


func pausar() -> void:
	get_tree().paused = true
	menu_pausa.visible = true


func continuar() -> void:
	menu_pausa.visible = false
	get_tree().paused = false


func reiniciar() -> void:
	get_tree().paused = false
	get_tree().reload_current_scene()


func aplicar_modo_sensores(usar_sensores: bool) -> void:
	joystick.visible = not usar_sensores
	plataforma.usar_sensores = usar_sensores


func _on_meta_cambio(llego: bool) -> void:
	en_meta = llego
	label_ganar.visible = llego
```

- **`process_mode`:** `get_tree().paused = true` congela la física, la plataforma y la pelota, pero el botón **Continuar** tiene que seguir funcionando. Con `PROCESS_MODE_ALWAYS`, `Interfaz` y todos sus hijos siguen andando con el juego pausado.
- **`aplicar_modo_sensores()`:** muestra el joystick solo cuando no se usan los sensores y le avisa a la plataforma qué modo usar. Al empezar, el `CheckButton` toma el valor que eligió la plataforma: sensores en el celular y joystick en la PC.
- **`_on_meta_cambio()`:** escucha la señal `meta_cambio` de la plataforma y muestra u oculta `LabelGanar`.
- **`_unhandled_input()`:** con la pelota en la meta, un tap reinicia el nivel. Como el tap se escucha en `_unhandled_input`, tocar un botón no cuenta.
- **`_process()`:** `LabelDebug` muestra en cada frame los valores del giroscopio y del acelerómetro. En la PC marca ceros. En el celular sirve para ver qué eje cambia al inclinar el teléfono y qué valor marca una sacudida, para ajustar `umbral_salto`.
