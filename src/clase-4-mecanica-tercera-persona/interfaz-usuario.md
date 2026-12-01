# Interfaz de usuario

Creá un nodo `Control` como raíz de la interfaz. Este nodo te permite organizar los elementos de UI en pantalla. Si no querés que la interfaz se vea afectada por la cámara, podés usar un nodo `CanvasLayer` como contenedor del `Control`.

Agregale dos nodos `Label`, llamados `TextoObjetosRecolectados` y `TextoGanaste`.

Usá el Inspector y las herramientas de diseño 2D para posicionar los textos dentro del nodo `Control`.

En cada `Label`, configurá **Autowrap Mode** en `Word` o `Word (smart)` para que el texto se ajuste a varias líneas si hace falta.

- **Anchors** y **Offsets** sirven para controlar el posicionamiento y el escalado de los elementos de UI.
- **Size Flags** son propiedades que le indican al layout cómo se quiere comportar un elemento dentro del espacio disponible: si se expande, se queda fijo o se alinea dentro de su contenedor.

El texto se actualiza desde GDScript con `label.text = "..."`.

![Interfaz de usuario](../images/img-clase4/image16.png)

## Controles UI

Generá una escena aparte, instanciándola en la principal, con un Control como raíz. Agregale dos nodos Label y configuralos.
![Controles UI](../images/img-clase4/image17.png)

Encuadrá y configurá los textos en el Inspector..
![Controles UI2](../images/img-clase4/image18.png)

## ControlJugador.gd

Este script se agrega al Jugador.

```gdscript
extends RigidBody3D

@export var rapidez: float = 10.0

@onready var texto_recolectados = $"../UI/TextoObjetosRecolectados"
@onready var texto_ganaste = $"../UI/TextoGanaste"

var cont: int = 0

func _ready():
    cont = 0
    texto_ganaste.text = ""
    setear_textos()

func _physics_process(delta):
    var movimiento_horizontal = Input.get_action_strength("ui_right") - Input.get_action_strength("ui_left")
    var movimiento_vertical = Input.get_action_strength("ui_down") - Input.get_action_strength("ui_up")

    var direccion = Vector3(movimiento_horizontal, 0, movimiento_vertical)

    if direccion.length() > 0:
        direccion = direccion.normalized()
        apply_central_force(direccion * rapidez)

func recolectar():
    cont += 1
    setear_textos()

func setear_textos():
    texto_recolectados.text = "Cantidad recolectados: %d" % cont

    if cont >= 1:
        texto_ganaste.text = "¡Ganaste!"
```

- **`texto_recolectados` y `texto_ganaste`:** las referencias a los dos `Label` de la interfaz.
- **`_ready()`:** inicializa el contador y los textos.
- **`recolectar()`:** suma uno al contador y actualiza los textos.
- **`setear_textos()`:** muestra cuántos objetos se recolectaron y, al llegar a 1, el cartel de «¡Ganaste!».

## Agregar recolectar al body_entered

Agregar al body_entered() de la colisión la función recolectar() para que el jugador registre el lingote colisionado.

```gdscript
func _on_body_entered(body):
    if body.name == "JUGADOR":
        print("¡Lingote recogido!")
        body.recolectar()
        get_parent().queue_free()
```

Body es equivalente al Other o Colisión de Unity y puede acceder automáticamente a sus funciones.

Tip: cuando se quiera eliminar un nodo, siempre referirse al padre o raíz si el script no se encuentra en el nodo principal.

## Pasos importantes para principiantes

1. En el editor de Godot, seleccioná el nodo al que le asignaste este script (por ejemplo, `Jugador`).

2. En el Inspector van a aparecer estos campos:
   - Rapidez
   - Texto Recolectados
   - Texto Ganaste

3. Para asignar cada nodo, hacé clic en el ícono de rompecabezas al lado del campo **Texto Recolectados**.

4. Se abre un explorador de nodos: seleccioná ahí el `Label` llamado `TextoObjetosRecolectados`.

5. Repetí el proceso para **Texto Ganaste**, seleccionando el `Label` `TextoGanaste`.

Ahora, dentro del script hacer:

```gdscript
func setear_textos():
    texto_recolectados.text = "Cantidad recolectados: %d" % cont

    if cont >= 5:
        texto_ganaste.text = "¡Ganaste!"
```
