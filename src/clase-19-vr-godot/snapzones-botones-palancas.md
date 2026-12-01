# Snapzones, Botones y Palancas

## Snapzones

Una **snapzone** (zona de encaje) es un área interactiva que permite a los jugadores fijar objetos agarrables en posiciones, orientaciones y ranuras predeterminadas.

Es una mecánica indispensable para crear inventarios, armarios de armas, ranuras de mochila o rompecabezas, por citar algunos ejemplos.

Con los snapzones, garantizamos que los objetos encajen en el lugar exacto y con la orientación correcta, en lugar de quedar tirados de forma imprecisa.

En nuestro tutorial, vamos a crear una snapzone para el palo que creamos recién, pero aplica a cualquier objeto agarrable.

Primero, el tablero donde vamos a dejar el palo: creá una nueva escena con un `Node3D` como raíz, llamalo **StickBoard** y agregale un `MeshInstance3D` con un **BoxMesh** de 0.5 × 1.25 × 0.01. Guardala como `res://scenes/stick_board.tscn`.

![Crear el tablero StickBoard](../images/img-claseVR/101-crear-palo-stick.png)

En `stick.tscn`, seleccioná `Stick`, apretá **Ctrl + Shift + A** y agregá `grab_point_snap.tscn`. Revisá que los otros grab points no se hayan movido sin querer.

![grab_point_snap en el objeto](../images/img-claseVR/102-grab-point-snap.png)

Los **grupos** funcionan como etiquetas para agrupar objetos parecidos. La snapzone va a aceptar solo los objetos de un grupo, así que ponemos el palo en uno: con `Stick` seleccionado, andá a la pestaña **Groups**, apretá **+**, escribí `Stick`, activá **Global** y apretá **OK**.

![Agrupar objetos en grupos](../images/img-claseVR/103-agrupar-objetos-grupos.png)

Ahora creamos la snapzone: **Scene → New Inherited Scene** y elegimos `res://addons/godot-xr-tools/objects/snap_zone.tscn`. Renombrá la raíz a **StickSnapZone** y guardala como `res://scenes/stick_snap_zone.tscn`.

![Instanciar snap_zone](../images/img-claseVR/104-instanciar-snap-zone.png)

Agregale `highlight_ring.tscn` (**Ctrl + Shift + A**) y un `MeshInstance3D` con la misma forma y tamaño que el palo. En la raíz, poné **Snap Mode** en **Range** y **Snap Require** en `Stick` (el nombre del grupo).

![Crear la snapzone](../images/img-claseVR/105-snapzone-highlight-range.png)

Al mesh dale un **New StandardMaterial3D**, con **Shading Mode** en **Unshaded** y color negro en **Albedo**.

![StandardMaterial unshaded, color negro](../images/img-claseVR/106-material-mesh-snapzone.png)

Por último, en **Transform → Scale** del mesh, desactivá el candado (lock ratio) y poné **z = 0.01** para aplanarlo: queda como una silueta del palo.

![Escala del mesh, desactivar lock ratio](../images/img-claseVR/107-standardmaterial-unshaded-negro.png)

Instanciá `stick_snap_zone.tscn` dentro de `StickBoard`, delante del tablero, como en la imagen, y arrastrá `stick_board.tscn` a tu nivel. Revisá que el `Stick` del nivel tenga marcado el grupo **Stick** (pestaña Groups → Global Groups).

![StickBoard en el nivel y grupo Stick](../images/img-claseVR/108-scale-transform-mesh.png)

Cuando pruebes el juego, vas a ver que al tirar el palo al snapzone, se va a anclar al mismo. Agarrá el objeto nuevamente para desvincularlo del mismo.

## Botones

Vamos a crear un botón que puedas apretar con las manos: **Scene → New Inherited Scene** y elegimos `res://addons/godot-xr-tools/interactables/interactable_area_button.tscn`. Renombrá la raíz a **Button**.

![Crear interactable_area_button](../images/img-claseVR/109-interactable-area-button.png)

Agregale:

- Un `MeshInstance3D` con un cilindro chato, como en la imagen, y un `CollisionShape3D` de la misma forma y tamaño.
- Dos `AudioStreamPlayer3D`: **PressSound** (al apretar) y **ReleaseSound** (al soltar). Para los sonidos podés usar `Audio/click_001.ogg` y `Audio/click_002.ogg` de [Interface Sounds de Kenney](https://kenney.nl/assets/interface-sounds), el mismo pack de la pelota (en las capturas se llaman `button_press.mp3` y `button_release.mp3`).

En la raíz, en **Button** hacé clic en **Assign** y elegí el `MeshInstance3D`. Bajá **Displacement** en y a -0.02 (cuánto se hunde el botón al tocarlo) y **Duration** a 0.1 (cuánto tarda la animación). Guardá la escena como `res://scenes/button.tscn`.

![Configurar el botón: mesh, colisión, sonidos y displacement](../images/img-claseVR/110-boton-interactuar-vista.png)

Ahora hacé clic en el ícono de script de `Button`, y en la pestaña **Signals** conectá `button_pressed` y `button_released` a `Button`.

> **Ojo:** este script es `interactable_area_button.gd`, del plugin. Por eso cualquier botón de este tipo que crees necesita los nodos **PressSound** y **ReleaseSound**.

![Código de sonidos del botón](../images/img-claseVR/111-script-boton-codigo.png)

***Código listo para copiar***

```gdscript
@onready var press_sound: AudioStreamPlayer3D = $PressSound
@onready var release_sound: AudioStreamPlayer3D = $ReleaseSound

func _on_button_pressed(button: Variant) -> void:
    press_sound.play()

func _on_button_released(button: Variant) -> void:
    release_sound.play()
```

Ya tenés un botón reutilizable. Instancialo en tu nivel, agregale un script a `Main` y conectá la señal `button_pressed` del botón a `Main`: en esa función podés darle la lógica que quieras.

![Conectar la señal button_pressed a una función del nivel](../images/img-claseVR/112-script-boton-codigo-2.png)

## Palanca

Para crear una palanca, vamos a usar dos componentes de Godot XR Tools.

El primero, es `XRToolsInteractableHinge`, un componente que permite agarrar e interactuar con objetos giratorios (como puertas, válvulas, volantes, o palancas como en nuestro caso).

Y el segundo es `XRToolsInteractableHandle`, que es el controlador el cual vamos a agarrar con nuestra mano para girar el objeto, como el picaporte si se tratara de una puerta.

Creá una nueva escena con un `Node3D` como raíz, llamado **Lever**, y armá este árbol (las formas y tamaños, como en la imagen):

- `Frame` (`StaticBody3D`): la base, con su `CollisionShape3D` y su `MeshInstance3D`.
- `HingeOrigin` (`Node3D`): el punto donde gira la palanca.
  - `InteractableHinge`: instancia de `res://addons/godot-xr-tools/interactables/interactable_hinge.tscn`.
    - `HingeBody` (`StaticBody3D`): las formas y meshes de la barra.
    - `HandleOrigin` (`Node3D`).
      - `InteractableHandle`: instancia de `res://addons/godot-xr-tools/interactables/interactable_handle.tscn`, con su `CollisionShape3D`, para poder agarrarla.
- `LeverSound` (`AudioStreamPlayer3D`): el sonido al activarla, por ejemplo `Audio/switch_001.ogg` de Interface Sounds.

En `InteractableHinge`, **Hinge Limit Min** y **Hinge Limit Max** (-45 y 45) definen cuánto sube y baja la palanca. **Hinge Steps** en 0 hace que se mueva de forma continua; con un valor mayor, se mueve de a saltos.

![Hinge y Handle de la palanca](../images/img-claseVR/113-palanca-hinge-handle.png)

Con el siguiente código, podés emitir una signal personalizada cuando bajás la palanca, con `one_time` como propiedad por si solo querés que se pueda activar una vez:

```gdscript
extends Node3D
signal pulled
@export var one_time := true
@onready var hinge = $HingeOrigin/InteractableHinge
@onready var click_sound: AudioStreamPlayer3D = $LeverSound
@onready var interactable_handle: XRToolsInteractableHandle = $HingeOrigin/InteractableHinge/HandleOrigin/InteractableHandle
@onready var trigger_angle : float = hinge.hinge_limit_max
var activated := false

func _on_interactable_hinge_hinge_moved(angle: Variant) -> void:
    if not activated and angle >= trigger_angle:
        activated = true
        click_sound.play()
        pulled.emit()
        if one_time:
            interactable_handle.drop()
            interactable_handle.enabled = false
    elif activated and not one_time and angle < (trigger_angle - 5.0):
        activated = false
```

Agregá este script a `Lever` y conectá la señal `hinge_moved` de `InteractableHinge` a `Lever`. Guardá la escena como `res://scenes/lever.tscn` e instanciala en tu nivel.

### Variante para la palanca

También podés crear un control deslizante (slider) para posiciones intermedias, en vez de solo estados de encendido/apagado como la palanca.

Se arma igual que la palanca, pero en lugar del hinge se usa `res://addons/godot-xr-tools/interactables/interactable_slider.tscn`, y el sonido se llama **SliderSound** (por ejemplo, `Audio/tick_001.ogg`). En `InteractableSlider`, **Slider Limit Min** 0, **Slider Limit Max** 0.4 y **Slider Steps** 0.1 le dan cinco posiciones.

![Configuración del XRToolsInteractableSlider](../images/img-claseVR/114-slider-intro-vista.png)

Con este código, podés emitir una signal que además indica la posición específica del slider. Agregalo a la raíz `Slider` y conectá la señal `slider_moved` de `InteractableSlider` a `Slider`:

```gdscript
extends Node3D
signal position_changed(position : int)
@onready var slider = $SliderOrigin/InteractableSlider
@onready var slider_sound: AudioStreamPlayer3D = $SliderSound
var current_step := -1

func _ready() -> void:
    pass

func _on_interactable_slider_slider_moved(position: Variant) -> void:
    var step := roundi(position / 0.1)
    if step == current_step:
        return
    current_step = step
    slider_sound.pitch_scale = 1.0 + (step * 0.1)
    slider_sound.play()
    position_changed.emit(step)
```

## Créditos de Assets

- **Interface Sounds**, de [Kenney](https://kenney.nl/assets/interface-sounds). Licencia CC0. Archivos usados: `Audio/click_001.ogg`, `Audio/click_002.ogg`, `Audio/switch_001.ogg` y `Audio/tick_001.ogg`.
