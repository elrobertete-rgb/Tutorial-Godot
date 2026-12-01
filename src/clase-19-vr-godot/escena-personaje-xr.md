# Escena del Personaje XR

## Organización del Proyecto

Antes de empezar, organizamos el espacio de trabajo. En el panel **FileSystem**, hacemos clic derecho en `res://` → **Create New → Folder** y creamos tres carpetas: `assets`, `scenes` y `scripts`. Con clic derecho → **Set Folder Color…** también les podemos dar color.

![Crear carpetas nuevas](../images/img-claseVR/22-set-folder-color.png)

![Crear carpetas de organización](../images/img-claseVR/21-crear-carpetas-organizacion.png)

## Nodos del Personaje

Sin entrar aún en la explicación de cada nodo, nuestro personaje debe tener un **"XR Origin 3D"** como nodo principal, y como nodos hijos del origen, un **"XR Camera 3D"**, y dos **"XR Controller 3D"**.

Cada control corresponde a una mano específica, les agregamos **"Left"**, y **"Right"** al final de sus nombres (o como vos quieras identificarlos).

A continuación vas a ver como armar este árbol de nodos.

1. Le cambiamos el nombre al nodo raíz por **Player** y guardamos la escena (**Ctrl + S**) en la carpeta `scenes` como `player.tscn`.

![Crear la carpeta Scenes](../images/img-claseVR/24-crear-carpeta-scenes.png)

2. Con **Player** seleccionado, apretamos **Ctrl + A** (o clic derecho → **Add Child Node**), buscamos `XROrigin3D` y hacemos clic en **Create**.

![Agregar el nodo XROrigin3D](../images/img-claseVR/23-renombrar-nodo-player.png)

3. Como hijos de `XROrigin3D` agregamos un `XRCamera3D` y dos `XRController3D`, y renombramos los controles como `XRController3DLeft` y `XRController3DRight`.

![XR Controller 3D para la mano](../images/img-claseVR/26-xr-controller-tracker-mano.png)

4. Los controles muestran una advertencia porque todavía no tienen una mano asignada. Seleccionamos `XRController3DLeft` y, en el **Inspector**, en **Tracker**, elegimos `left_hand`.

![Asignar left_hand en Tracker](../images/img-claseVR/25-agregar-xr-origin-camera.png)

Repetí el mismo proceso para la mano derecha. No te olvides de poner `right_hand` para esta.

## Script principal

A continuación, agregaremos un script a nuestro nodo raíz.

Un script es un fragmento de código con una serie de instrucciones secuenciales para llevar a cabo alguna tarea. Godot usa su propio lenguaje, el cual es GDScript.

Un lenguaje de programación es un conjunto de reglas, símbolos y palabras que permite dar instrucciones a una computadora.

Este script que usaremos activa la realidad virtual en el juego apenas arranca la escena.

Su trabajo es detectar si el casco está conectado mediante OpenXR, y si lo encuentra, desvía las imágenes de la pantalla hacia los lentes del visor.

Seleccionamos **Player**, hacemos clic en el ícono de agregar script (arriba del árbol de nodos), elegimos como **Path** `res://scripts/player.gd` y hacemos clic en **Create**.

![Crear script en el nodo raíz](../images/img-claseVR/27-crear-script-nodo-raiz.png)

En el editor de texto del script, reemplazá lo que aparezca por el siguiente script (respetá las tabulaciones):

```gdscript
extends Node3D
var xr_interface: XRInterface
func _ready():
    xr_interface = XRServer.find_interface("OpenXR")
    if xr_interface and xr_interface.is_initialized():
        print("OpenXR initialized successfully")
        # Turn off v-sync!
        DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
        # Change our main viewport to output to the HMD
        get_viewport().use_xr = true
    else:
        print("OpenXR not initialized, please check if your headset is connected")
```

> **Nota:** si no tenés un casco conectado, al ejecutar vas a ver en **Output** el mensaje "OpenXR not initialized…". Es normal: en la sección siguiente lo probamos con el simulador.
