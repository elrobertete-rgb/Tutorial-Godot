# Proyecto: configuración, pelota y plataforma

## Preparar el proyecto

**1. Abrir el proyecto base.** Descargar el [proyecto base](https://drive.google.com/file/d/1jHrTGq0y42G-nvupeGKGNL2e_cuWQrpR/view?usp=sharing), descomprimirlo, abrir Godot 4.8, tocar **Import** y elegir la carpeta. El proyecto usa el renderer **Mobile**, pensado para celulares. Abrir `juego.tscn` y ejecutarlo con **F6**: se ve el laberinto desde arriba, pero todavía no se mueve nada.

**2. Configurar la pantalla para celular.** En **Project → Project Settings**, activar **Advanced Settings** (arriba a la derecha) y, en **Display → Window**, cambiar:

- **Size → Viewport Width** y **Viewport Height:** `360` y `640`. Es el tamaño de la pantalla del juego: vertical, como un celular.

![Size Viewport](../images/Imagenes-Mobile/size-viewport.png)

- **Size → Window Width Override** y **Window Height Override:** `405` y `720`. Es el tamaño de la ventana al probar en la PC, para que entre en el monitor.

![Size Window](../images/Imagenes-Mobile/size-window.png)

- **Stretch → Mode:** `canvas_items`. Escala el juego para que ocupe toda la pantalla del celular, sea cual sea su resolución.
- **Handheld → Orientation:** `Portrait`. En el celular, el juego se muestra en vertical.

![Strech y Handheld](../images/Imagenes-Mobile/strech-handheld.png)

**3. Configurar el input.** En el mismo **Project Settings**, en **Input Devices**:

- **Pointing → Emulate Touch From Mouse:** activado. El clic y el arrastre del mouse llegan como toques (`InputEventScreenTouch` y `InputEventScreenDrag`), así que se pueden probar el joystick y el tap en la PC.
- **Sensors → Enable Accelerometer** y **Enable Gyroscope:** activados. Vienen apagados, y sin ellos los sensores marcan `(0, 0, 0)` también en el celular.

Después, en la pestaña **Input Map**, crear cuatro acciones y asignarle a cada una una flecha y una letra:

| Acción            | Teclas        |
| ----------------- | ------------- |
| `mover_izquierda` | **←** y **A** |
| `mover_derecha`   | **→** y **D** |
| `mover_arriba`    | **↑** y **W** |
| `mover_abajo`     | **↓** y **S** |

![Input Map Acciones](../images/Imagenes-Mobile/inputmap.png)

El joystick virtual va a activar estas mismas acciones, así que la plataforma no necesita saber si el jugador usa el teclado o el joystick.

## La pelota

**4. Script de la pelota.** Agregarle a `Pelota` un script nuevo, `res://scripts/pelota.gd`:

```gdscript
extends RigidBody3D

@export var velocidad_maxima := 8.0
@export var friccion := 0.05

var posicion_inicial: Vector3


func _ready() -> void:
	posicion_inicial = global_position
	continuous_cd = true
	can_sleep = false
	var material_fisico := PhysicsMaterial.new()
	material_fisico.bounce = 0.0
	material_fisico.friction = friccion
	physics_material_override = material_fisico


func _physics_process(_delta: float) -> void:
	if linear_velocity.length() > velocidad_maxima:
		linear_velocity = linear_velocity.normalized() * velocidad_maxima
	if global_position.y < -10.0:
		reiniciar()


func reiniciar() -> void:
	global_position = posicion_inicial
	linear_velocity = Vector3.ZERO
	angular_velocity = Vector3.ZERO
```

La pelota es un `RigidBody3D`: la mueve el motor de físicas, con la gravedad y la inclinación de la plataforma. El script no la empuja; solo ajusta cómo se comporta:

- **`continuous_cd`:** activa la detección continua de colisiones. Sin ella, si la pelota va rápido, puede pasar de un lado al otro de una pared fina entre un frame y el siguiente.
- **`can_sleep = false`:** Godot «duerme» los cuerpos que quedan quietos para ahorrar cálculos. Una pelota dormida no reaccionaría cuando la plataforma empieza a inclinarse.
- **`PhysicsMaterial`:** sin rebote y con poca fricción, para que ruede suave.
- **Velocidad máxima y caída:** si va más rápido que `velocidad_maxima`, se la frena. Si cae por debajo de `y = -10`, vuelve al inicio.

## La plataforma

**5. Script de la plataforma.** Agregarle a `Plataforma` un script nuevo, `res://scripts/plataforma.gd`:

```gdscript
extends AnimatableBody3D

signal meta_cambio(en_meta: bool)

@export var sensibilidad_gyro := 120.0
@export var rotacion_maxima := 20.0
@export var zona_muerta := 0.08
@export var velocidad_giro := 30.0
@export var fuerza_salto := 3.0
@export var umbral_salto := 20.0
@export var cooldown_salto := 0.8

var usar_sensores := OS.has_feature("mobile")
var inclinacion_objetivo := Vector2.ZERO
var inclinacion := Vector2.ZERO
var puede_saltar := true

@onready var pelota: RigidBody3D = $"../Pelota"


func _ready() -> void:
	$Meta.body_entered.connect(_on_meta_body_entered)
	$Meta.body_exited.connect(_on_meta_body_exited)


func _physics_process(delta: float) -> void:
	if usar_sensores:
		leer_giroscopio(delta)
		detectar_salto()
	else:
		leer_joystick()
	inclinacion_objetivo = inclinacion_objetivo.clampf(-rotacion_maxima, rotacion_maxima)
	inclinacion = inclinacion.move_toward(inclinacion_objetivo, velocidad_giro * delta)
	rotation_degrees = Vector3(inclinacion.x, 0.0, inclinacion.y)


func leer_giroscopio(delta: float) -> void:
	var gyro := Input.get_gyroscope()
	if absf(gyro.x) < zona_muerta:
		gyro.x = 0.0
	if absf(gyro.y) < zona_muerta:
		gyro.y = 0.0
	inclinacion_objetivo.x += gyro.x * sensibilidad_gyro * delta
	inclinacion_objetivo.y += -gyro.y * sensibilidad_gyro * delta


func leer_joystick() -> void:
	var direccion := Input.get_vector("mover_izquierda", "mover_derecha", "mover_arriba", "mover_abajo")
	inclinacion_objetivo.x = direccion.y * rotacion_maxima
	inclinacion_objetivo.y = -direccion.x * rotacion_maxima


func detectar_salto() -> void:
	if not puede_saltar:
		return
	if Input.get_accelerometer().length() > umbral_salto:
		puede_saltar = false
		pelota.apply_central_impulse(Vector3.UP * fuerza_salto)
		await get_tree().create_timer(cooldown_salto).timeout
		puede_saltar = true


func _on_meta_body_entered(body: Node3D) -> void:
	if body == pelota:
		meta_cambio.emit(true)


func _on_meta_body_exited(body: Node3D) -> void:
	if body == pelota:
		meta_cambio.emit(false)
```

- **`AnimatableBody3D`:** se mueve solo cuando el código lo ordena y empuja a los cuerpos que tiene encima. Un `StaticBody3D` no está pensado para moverse, y un `RigidBody3D` se caería con la gravedad.
- **`inclinacion` e `inclinacion_objetivo`:** guardan el giro en grados en un `Vector2`. `x` es el giro sobre el eje X (adelante y atrás) e `y`, sobre el eje Z (a los costados).
- **`_physics_process()`:** calcula `inclinacion_objetivo` con los sensores o con el joystick y la limita a `rotacion_maxima` grados con `clampf`. Después, `move_toward` acerca la inclinación al objetivo, como mucho `velocidad_giro` grados por segundo, y la aplica con `rotation_degrees`. Si la plataforma girara de golpe, la pelota saldría volando como en una catapulta.
- **`leer_giroscopio()`:** el giroscopio mide la velocidad de giro del teléfono, así que se **suma** frame a frame (por `delta`) para saber cuánto giró. La plataforma copia ese giro. Los valores menores a `zona_muerta` se ignoran, porque son ruido del sensor.
- **`leer_joystick()`:** `Input.get_vector` devuelve una dirección de -1 a 1, que se **convierte** directamente en inclinación. Al soltar el joystick, la dirección vuelve a cero y la plataforma queda plana.
- **`detectar_salto()`:** quieto, el acelerómetro marca la gravedad (unos 9.8). Si supera `umbral_salto`, hubo una sacudida y la pelota recibe un impulso hacia arriba con `apply_central_impulse`. `puede_saltar` y el `await` del timer impiden volver a saltar durante `cooldown_salto` segundos. El salto es chico: no alcanza para pasar por encima de las paredes.
- **`usar_sensores`:** `OS.has_feature("mobile")` es `true` en un celular. Así, el juego arranca con sensores en el teléfono y con joystick en la PC, donde no hay sensores.
- **`meta_cambio`:** la plataforma conecta por código las señales de `Meta` y, cuando la pelota entra o sale, emite su propia señal. El cartel de «llegaste» lo muestra `interfaz.gd`, que escucha esa señal.
