# Entrada táctil y gestos

## Modelo de entrada en Godot

Godot separa los eventos puntuales, las acciones y el estado global:

- **`InputEvent`:** objeto que describe un evento concreto: toque, arrastre, mouse, teclado o gamepad. Se recibe en `_input` o `_unhandled_input`.
- **`InputMap`:** agrupa teclas, botones y joysticks bajo un nombre de acción, como `mover_izquierda` o `mover_derecha`. El código pregunta por la acción y no le importa qué la activó, así que sirve igual para el teclado y para el joystick virtual.
- **`Input`:** permite consultar el estado en cualquier momento: `Input.get_vector()`, `Input.get_gyroscope()` e `Input.get_accelerometer()`.

## Eventos touch

Los gestos se construyen con eventos de toque y arrastre:

- **`InputEventScreenTouch`:** detecta cuando un dedo toca la pantalla y cuando se levanta. Sus propiedades clave son `pressed` (`true` al tocar y `false` al soltar), `position` e `index`.
- **`InputEventScreenDrag`:** detecta el movimiento de un dedo que ya está apoyado. Entrega la posición, el movimiento desde el evento anterior (`relative`), la velocidad y el índice.
- **Multitouch:** el `index` distingue los dedos: el primero que toca es el 0, el segundo el 1, etc. Guardando la posición de cada índice se arman gestos de dos dedos, como el pinch.

## Orden en que llega el input

Cuando se toca la pantalla, el evento recorre este camino:

```text
Pantalla → _input() → nodos de interfaz (Control) → _unhandled_input()
```

Un `Control` que recibe el toque, como un botón o el joystick virtual, lo **consume**: el evento no sigue hasta `_unhandled_input`. Por eso, en el proyecto, la cámara y el reinicio escuchan en `_unhandled_input`. Así, arrastrar el dedo sobre el joystick no mueve la cámara, y tocar el botón de pausa no reinicia el nivel.

## Gestos

Un gesto es una interpretación del input, no siempre un evento directo de Godot:

| Gesto | Qué es | Para qué se usa |
| --- | --- | --- |
| **Tap** | Un toque corto | Confirmar acciones y activar botones |
| **Long press** | Mantener el dedo apoyado | Acciones que no deben dispararse por accidente |
| **Swipe** | Arrastrar un dedo | Mover la cámara, desplazar la interfaz o dar una dirección |
| **Pinch** | Juntar o separar dos dedos | Zoom |

### Tap

Es el gesto más directo: ocurre cuando el usuario toca una vez la pantalla. En Godot se detecta con `InputEventScreenTouch` cuando `pressed` es `true`. Conviene usarlo para acciones simples, porque el usuario espera una respuesta inmediata.

![Gesto tap](../images/Imagenes-Mobile/gesto-tap.gif)

En el proyecto, cuando la pelota llega a la meta, un tap en cualquier parte de la pantalla reinicia el nivel.

### Long press

Mantener presionado no es un evento propio de Godot: se calcula. Se guarda si el dedo está apoyado y se suma `delta` frame a frame. Al superar un tiempo límite, se ejecuta la acción.

![Gesto long press](../images/Imagenes-Mobile/gesto-long-press.gif)

En una versión anterior del proyecto, mantener presionado reiniciaba el nivel. Se descartó porque el dedo que manejaba el joystick también contaba como long press, y el nivel se reiniciaba sin querer. Se reemplazó por un botón.

### Swipe

Se implementa con `InputEventScreenDrag`. Su propiedad `relative` indica cuánto se movió el dedo desde el evento anterior.

![Gesto swipe](../images/Imagenes-Mobile/gesto-swipe.gif)

En una cámara, ese desplazamiento puede traducirse a movimiento, siempre que haya límites para no perder de vista el escenario. En el proyecto, el swipe mueve la cámara solo cuando hay zoom.

### Pinch

Se obtiene guardando la posición de los dos dedos activos. En cada arrastre se calcula la distancia entre ellos y se compara con la distancia anterior:

- `distancia = dedo_a.distance_to(dedo_b)`
- `diferencia = distancia - distancia_anterior`

![Gesto pinch](../images/Imagenes-Mobile/gesto-pinch.gif)

Si los dedos se separan, la diferencia es positiva y la cámara se acerca. En el proyecto se baja el FOV de la cámara, que es su ángulo de visión: un FOV más chico se ve más cerca.
