# Escena y Script del Menú (`Menu.tscn` / `Menu.gd`)

## Diseño de la Interfaz del Menú

1. Creá una nueva escena con **Scene → New Scene**.
2. En el panel **Scene**, elegí **User Interface** como nodo raíz (crea un nodo `Control`).
3. Renombrá el nodo raíz a `Menu` (seleccionalo y presioná `F2`) y guardá la escena (`Ctrl+S`) como `res://Scenes/Menu.tscn`.
4. Armá el siguiente árbol de nodos. Para agregar un hijo, seleccioná el nodo padre y presioná el botón **+** del panel Scene (o `Ctrl+A`). Después renombralos con `F2` para que queden **exactamente** con estos nombres, porque el script los busca así:

```text
Menu (Control)
|--- CenterContainer (CenterContainer)
    |--- PanelContainer (PanelContainer)
        |--- VBoxContainer (VBoxContainer)
            |--- Title (Label)
            |--- Subtitle (Label)
            |--- HSeparator (HSeparator)
            |--- BtnControls (Button)
            |--- HSeparator2 (HSeparator)
            |--- SlotsLabel (Label)
            |--- BtnSlot1 (Button)
            |--- BtnSlot2 (Button)
            |--- BtnSlot3 (Button)
            |--- HSeparator3 (HSeparator)
            |--- BtnClearSlots (Button)
```

![Arbol de Nodos](../images/img-claseSaveSlots/07-arbol-nodos.png)

El `CenterContainer` se encarga de centrar el panel en la pantalla, el `PanelContainer` le pone el fondo oscuro y se ajusta solo al tamaño de su contenido, y el `VBoxContainer` acomoda los elementos uno debajo del otro.

## Configuración de los Nodos en el Inspector

Seleccioná cada nodo y configuralo en el panel **Inspector** (a la derecha):

1. **Menu** y **CenterContainer:** Layout → Anchors Preset → **Full Rect**, para que ocupen toda la ventana de 800×600.
2. **PanelContainer:** Layout → Custom Minimum Size → `x`: `420`, para que el panel tenga un ancho cómodo.
3. **VBoxContainer:** Theme Overrides → Constants → activá **Separation** y poné `10`.
4. **Labels:**
   - `Title`: **Text** `LABERINTO 2D` y Theme Overrides → Font Sizes → **Font Size** `24`.
   - `Subtitle`: **Text** `Save Slots Demo — Godot 4` (opcional: Font Size `12`).
   - `SlotsLabel`: **Text** `Select a Save Slot:`.
5. **Botones:**
   - `BtnControls`: **Text** `Controls: WASD`.
   - `BtnSlot1`, `BtnSlot2`, `BtnSlot3`: **Text** `Slot 1  —  Level 1` (y así con 2 y 3), y Layout → Custom Minimum Size → `y`: `40`.
   - `BtnClearSlots`: **Text** `Clear All Slots`.

Los textos de `BtnControls` y de los slots son provisionales: el script los reemplaza al arrancar con los datos guardados. El menú debería verse así:

![Menú con slots y controles](../images/img-claseSaveSlots/01-menu-laberinto-2d.png)

## Script `Menu.gd`

Creá `Menu.gd` en `res://Scripts/` (clic derecho → **Create New → Script...**, con **Inherits** en `Control`) y adjuntalo al nodo raíz `Menu`: arrastrá el script desde FileSystem hasta el nodo, o seleccioná el nodo y usá el ícono de pergamino del panel Scene. Reemplazá el contenido por el siguiente código:

```gdscript
# =============================================================================
# Menu.gd — Script del Menú Principal
# Muestra los 3 slots con el nivel guardado y permite cambiar controles.
# =============================================================================
extends Control

@onready var btn_controls : Button = $CenterContainer/PanelContainer/VBoxContainer/BtnControls
@onready var btn_slot1    : Button = $CenterContainer/PanelContainer/VBoxContainer/BtnSlot1
@onready var btn_slot2    : Button = $CenterContainer/PanelContainer/VBoxContainer/BtnSlot2
@onready var btn_slot3    : Button = $CenterContainer/PanelContainer/VBoxContainer/BtnSlot3
@onready var btn_clear    : Button = $CenterContainer/PanelContainer/VBoxContainer/BtnClearSlots

var _current_controls : String = "WASD"

func _ready() -> void:
    # Cargar preferencia de controles del archivo JSON
    _current_controls = SaveManager.load_controls()
    _refresh_controls_button()
    _refresh_slot_buttons()

    # Conectar las señales de los botones por código
    btn_controls.pressed.connect(_on_controls_pressed)
    btn_slot1.pressed.connect(_on_slot_pressed.bind(1))
    btn_slot2.pressed.connect(_on_slot_pressed.bind(2))
    btn_slot3.pressed.connect(_on_slot_pressed.bind(3))
    btn_clear.pressed.connect(_on_clear_pressed)

func _refresh_controls_button() -> void:
    btn_controls.text = "Controls: " + _current_controls

func _refresh_slot_buttons() -> void:
    var slot_buttons : Array[Button] = [btn_slot1, btn_slot2, btn_slot3]
    for i : int in range(slot_buttons.size()):
        var slot_index  : int = i + 1
        # Leer el progreso guardado en formato binario para este slot
        var saved_level : int = SaveManager.load_progress(slot_index)
        slot_buttons[i].text = "Slot %d  —  Level %d" % [slot_index, saved_level]

## Alterna WASD ↔ ARROWS, guarda en JSON y refresca el texto del botón.
func _on_controls_pressed() -> void:
    _current_controls = "ARROWS" if _current_controls == "WASD" else "WASD"
    SaveManager.save_controls(_current_controls)
    _refresh_controls_button()

## Registra el slot, lee el nivel y carga la escena correspondiente.
func _on_slot_pressed(slot_index: int) -> void:
    SaveManager.current_slot = slot_index
    var target_level : int    = SaveManager.load_progress(slot_index)
    var scene_path   : String = "res://Scenes/Levels/Level_" + str(target_level) + ".tscn"
    get_tree().change_scene_to_file(scene_path)

## Borra los 3 slots y refresca los botones para mostrar "Level 1" en todos.
func _on_clear_pressed() -> void:
    SaveManager.clear_all_slots()
    _refresh_slot_buttons()
```

**Qué hace cada parte:**

- `@onready` hace que las variables se carguen recién cuando los nodos de la escena ya existen. Sin `@onready`, `$CenterContainer/...` todavía no encontraría nada.
- En `_ready()` el menú lee la configuración (JSON) y el progreso de cada slot (binario), y actualiza los textos de los botones.
- Las señales `pressed` se conectan con `.connect()` en vez de usar la pestaña **Node → Signals** del editor. Así todas las conexiones quedan a la vista en el script.
- `.bind(1)`, `.bind(2)` y `.bind(3)` le pasan el número de slot a la función. Gracias a eso, una sola función, `_on_slot_pressed(slot_index)`, atiende los tres botones.
- `_on_slot_pressed` guarda en `SaveManager.current_slot` qué slot se eligió, para que los niveles sepan dónde guardar, y carga el nivel con `change_scene_to_file`, armando la ruta con el número de nivel.
- `_on_clear_pressed` borra los slots y vuelve a refrescar los botones, que pasan a mostrar `Level 1`.

Para probar el menú sin configurar nada más, presioná `F6` (ejecuta la escena actual). El botón de controles ya debería alternar entre `WASD` y `ARROWS`, y recordar la opción al volver a ejecutar. Los botones de slot todavía van a dar error porque los niveles se crean más adelante.
