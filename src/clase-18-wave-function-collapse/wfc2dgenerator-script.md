# Configurando el WFC2DGenerator

Por último vamos a configurar el `WFC2DGenerator`.

## Propiedad Target y Positive Sample

En la propiedad **"Target"** vamos a elegir el **"Destino"**. Para **"Positive Sample"** vamos a agregar **"Ejemplo"**.

La propiedad **Rect** define dónde empieza y qué tamaño tiene el mapa que se genera, en celdas: `x = 0`, `y = 0` (posición), `w = 20` (ancho) y `h = 15` (alto). Si el ancho o el alto queda en 0, el generador da un error al ejecutar.

> **Importante:** desmarcá **Use Multithreading** (viene activado por defecto). Si queda activado, el mapa se genera de forma incompleta (por ejemplo, una sola fila).

![Seleccionar la propiedad Target del WFC2DGenerator](../images/img-claseWFC/21-wfc2dgenerator-target.png)

> **Dato importante:** para que no se vean las imágenes superpuestas, hay que cambiar la posición del Destino (por ejemplo, Position `(700, 50)`).

![Cambiar la posición (Transform) del nodo Destino](../images/img-claseWFC/24-cambiar-posicion-destino.png)

## Script para regenerar el mapa

Como último detalle, podemos agregar un script para que, cada vez que presionemos la barra espaciadora, se cree un nuevo mapa. Seleccionamos el `Node2D` raíz y le agregamos un script (botón de script), por ejemplo `wfc_controller.gd`.

![Adjuntar el script al nodo Node2D](../images/img-claseWFC/25-scripts-jerarquia.png)

```gdscript
extends Node2D
@onready var wfc_2d_generator: WFC2DGenerator = $WFC2DGenerator

@onready var destino: TileMapLayer = $Destino

func _ready():
    wfc_2d_generator.start()

func _input(event):
    if event is InputEventKey and event.pressed:
        if event.keycode == KEY_SPACE:
            destino.clear()
            wfc_2d_generator.reset()
            await get_tree().process_frame
            wfc_2d_generator.start()
```

## Resultado

Ahora reproducimos el proyecto y nos quedaría algo así:

![Demo: generar un nuevo mapa presionando Espacio](../images/img-claseWFC/27-demo-generar-mapa-espacio.gif)

> **Nota:** Cada vez que presionamos el **"Espacio"**, se genera un nuevo mapa.
