# Proyecto: cámara táctil

## Zoom y desplazamiento con los dedos

**1. Crear el script.** Agregarle a `Juego`, el nodo raíz, un script nuevo, `res://scripts/juego.gd`:

```gdscript
extends Node3D

@export var zoom_minimo := 30.0
@export var sensibilidad_zoom := 0.08
@export var sensibilidad_pan := 0.01
@export var limite_pan := 3.0

var dedos := {}
var distancia_anterior := 0.0
var desplazamiento := Vector2.ZERO
var fov_original: float
var posicion_original: Vector3

@onready var camara: Camera3D = $Camera3D


func _ready() -> void:
	fov_original = camara.fov
	posicion_original = camara.position


func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		if event.pressed:
			dedos[event.index] = event.position
		else:
			dedos.erase(event.index)
			distancia_anterior = 0.0
	elif event is InputEventScreenDrag:
		dedos[event.index] = event.position
		if dedos.size() == 2:
			hacer_pinch()
		elif dedos.size() == 1 and camara.fov < fov_original:
			hacer_pan(event.relative)
	elif event is InputEventMouseButton and event.pressed:
		if event.button_index == MOUSE_BUTTON_WHEEL_UP:
			cambiar_zoom(-2.0)
		elif event.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			cambiar_zoom(2.0)


func hacer_pinch() -> void:
	var posiciones := dedos.values()
	var distancia: float = posiciones[0].distance_to(posiciones[1])
	if distancia_anterior > 0.0:
		cambiar_zoom(-(distancia - distancia_anterior) * sensibilidad_zoom)
	distancia_anterior = distancia


func cambiar_zoom(cambio: float) -> void:
	camara.fov = clampf(camara.fov + cambio, zoom_minimo, fov_original)
	actualizar_camara()


func hacer_pan(movimiento: Vector2) -> void:
	desplazamiento += Vector2(-movimiento.x, movimiento.y) * sensibilidad_pan
	actualizar_camara()


func actualizar_camara() -> void:
	var porcentaje := (fov_original - camara.fov) / (fov_original - zoom_minimo)
	var limite := porcentaje * limite_pan
	desplazamiento = desplazamiento.clampf(-limite, limite)
	camara.position = posicion_original + camara.basis.x * desplazamiento.x + camara.basis.y * desplazamiento.y
```

- **`dedos`:** guarda la posición de cada dedo apoyado, con su `index` como clave. Al tocar se agrega, al soltar se borra y en cada arrastre se actualiza. Así, el script sabe cuántos dedos hay en la pantalla.
- **`hacer_pinch()`:** con dos dedos, compara la distancia entre ellos con la del arrastre anterior. Si se separan, el FOV baja y la cámara se acerca. `distancia_anterior` vuelve a cero al levantar un dedo, para que el próximo pinch no compare con una distancia vieja.
- **`hacer_pan()`:** con un dedo y con zoom, suma el movimiento del dedo (`relative`) a `desplazamiento`. El signo de `x` se invierte para que el escenario siga al dedo: arrastrar hacia la derecha mueve la cámara hacia la izquierda.
- **`cambiar_zoom()`:** limita el FOV entre `zoom_minimo` y el FOV original: se puede acercar, pero no alejar más que al principio.
- **`actualizar_camara()`:** limita el desplazamiento según el zoom. Con el zoom al máximo, la cámara se puede mover hasta `limite_pan`; sin zoom, el límite es cero y vuelve sola a su lugar. Como la cámara está inclinada, se mueve sobre sus propios ejes (`camara.basis.x` y `camara.basis.y`), que son el horizontal y el vertical de la pantalla.
- **Rueda del mouse:** el pinch necesita dos dedos, y con el mouse solo se puede simular uno. Para probar el zoom en la PC, la rueda también acerca y aleja.

**2. Probar el juego en la PC.** Ejecutar con **F6** y comprobar todo lo que se armó:

- **La plataforma:** con las flechas o WASD, la plataforma se inclina y la pelota rueda. Al soltar, vuelve a quedar plana. Si la pelota se cae del laberinto, vuelve al inicio.

<div class="imagenes-dobles">
  <img src="../images/Imagenes-Mobile/juego-wasd.gif" alt="Ejecutar wasd">
  <img src="../images/Imagenes-Mobile/mobile_juego.gif" alt="Plataforma inclinada con los sensores del celular">
</div>

*A la izquierda, en la PC; a la derecha, en el celular.*

- **El joystick y la interfaz:** en la PC aparece el joystick; arrastrarlo con el mouse inclina la plataforma, igual que las flechas. Con **Pausa** se abre el menú y el juego se congela. Al llevar la pelota a la meta aparece el cartel, y un clic en cualquier parte de la pantalla reinicia.

<div class="imagenes-dobles">
  <img src="../images/Imagenes-Mobile/ejecutar-juego.gif" alt="Ejecutar juego">
  <img src="../images/Imagenes-Mobile/mobile_joystick.gif" alt="Pausa y joystick en el celular">
</div>

*A la izquierda, en la PC; a la derecha, en el celular.*

- **La cámara:** con la rueda del mouse, la cámara se acerca. Con zoom, arrastrar en una parte vacía de la pantalla mueve la vista. Arrastrar sobre el joystick no mueve la cámara, porque el joystick consume el toque y la cámara escucha en `_unhandled_input`.

<div class="imagenes-dobles">
  <img src="../images/Imagenes-Mobile/juego-zoom.gif" alt="Ejecutar Zoom">
  <img src="../images/Imagenes-Mobile/mobile_zoom.gif" alt="Zoom con pinch en el celular">
</div>

*A la izquierda, en la PC; a la derecha, en el celular.*

Los sensores y el pinch con dos dedos se prueban en el celular, como se explica en el próximo archivo.

## Problemas encontrados y soluciones

| Problema                                                           | Solución                                                                                                                                               |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Al probar en el editor, el joystick quedaba fuera de la pantalla   | Usar una pantalla vertical (paso 2 de la configuración) y ubicar el joystick con un **Anchor Preset**, para que quede en su lugar con cualquier tamaño |
| Mantener presionado para reiniciar se activaba al usar el joystick | Reiniciar con un botón                                                                                                                                 |
| Arrastrar el joystick también movía la cámara                      | Escuchar los gestos en `_unhandled_input`, que no recibe los toques que ya usó la interfaz                                                             |
| La pelota atravesaba paredes o se quedaba trabada                  | Sin rebote, poca fricción, `continuous_cd` y paredes con `BoxShape3D`                                                                                  |
| La plataforma lanzaba la pelota por el aire al inclinarse          | Girar como mucho `velocidad_giro` grados por segundo con `move_toward`                                                                                 |

## Conclusiones

- **Godot mobile:** permite combinar interfaz táctil, sensores y física 3D en un flujo relativamente simple.
- **Diseño del input:** el mayor desafío es que los modos de entrada no se pisen entre sí. El `InputMap` y `_unhandled_input` ayudan a separarlos.
- **Prueba real:** el editor ayuda, pero los sensores, el multitouch y el rendimiento hay que probarlos en un celular. Cómo hacerlo está en el próximo archivo.
