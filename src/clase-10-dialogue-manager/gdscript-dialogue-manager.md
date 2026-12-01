# GDScript: Dialogue Manager

## Incorporación del Script

1. Seleccionamos el nodo `main`, oprimimos clic derecho sobre este y luego oprimimos el botón `Attach Script`.
2. Oprimimos el botón `Create` para poder trabajar el Script.

<div class="imagenes-dobles">
  <img src="../images/img-claseDialogue/09-attach-script.png" alt="Attach Script">
  <img src="../images/img-claseDialogue/10-create-script.png" alt="Crear script">
</div>

## Código 1: Variables y Referencias de Nodos

Dentro del Script, seleccionar y borrar todo para pegar el siguiente código:

```gdscript
extends Node2D

# 1. CAPTURA DE LOS SPRITES
@onready var chico_sprite = get_node_or_null("ChicoSprite")
@onready var chica_sprite = get_node_or_null("ChicaSprite")
@onready var villano_sprite = get_node_or_null("VillanoSprite")

# 2. REFERENCIAS DE LA UI
@onready var texto_ui = get_node_or_null("Panel/LabelDialogo")
@onready var label_opcion_1 = get_node_or_null("Panel/LabelOpcion1")
@onready var label_opcion_2 = get_node_or_null("Panel/LabelOpcion2")

var base_dialogos: Dictionary = {}
var id_actual: String = "1"
var progreso_jugador: int = 85

func _ready():
    cargar_dialogos_csv("res://dialogue.csv")
    ejecutar_nodo_dialogo(id_actual)
```

## Código 2: Parsing del CSV

El archivo `dialogue.csv` tiene que tener, en cada fila, estas columnas en este orden:

| #   | Columna      | Contenido                                                                                                   |
| --- | ------------ | ----------------------------------------------------------------------------------------------------------- |
| 0   | `id`         | Identificador único del nodo de diálogo (por ejemplo `"1"`, `"2"`, `"FIN"`)                                 |
| 1   | `personaje`  | Quién habla (`chico`, `chica` o `villano`)                                                                  |
| 2   | `texto`      | El texto del diálogo                                                                                        |
| 3   | `retrato`    | La emoción/expresión del personaje, usada para buscar la imagen `personaje_retrato.png`                     |
| 4   | _(sin usar)_ | Reservada; el script actual no la utiliza                                                                   |
| 5   | `elecciones` | Las opciones que puede elegir el jugador, separadas por `;` (cada una con el formato `texto->id_siguiente`) |
| 6   | `siguiente`  | El id del próximo nodo de diálogo, cuando no hay elecciones                                                 |

> ⚠️ **Importante:** la columna `retrato` se usa para armar el nombre del archivo de imagen (`personaje_retrato.png`, lo vemos en el Código 4). Para que esto funcione, los nombres de los archivos de textura tienen que coincidir exactamente con `personaje` + `_` + el valor de esta columna. Si en la escena usaste `chica_normal.png` en vez de `chica_neutral.png`, o `villano_treason.png` en inglés, vas a tener que unificar esos nombres de archivo (o los valores que pongas en el CSV) para que coincidan — si no, la imagen simplemente no se actualiza y nadie avisa por qué.

La siguiente función lee el archivo línea por línea y arma `base_dialogos`:

```gdscript
# 3. PARSING
func cargar_dialogos_csv(ruta: String):
    if not FileAccess.file_exists(ruta):
        return
    var archivo = FileAccess.open(ruta, FileAccess.READ)
    archivo.get_csv_line()

    while not archivo.eof_reached():
        var columnas = archivo.get_csv_line(",")
        if columnas.size() < 7 or columnas[0].strip_edges() == "":
            continue

        var id_nodo = columnas[0].strip_edges()
        base_dialogos[id_nodo] = {
            "personaje": columnas[1].strip_edges(),
            "texto":     columnas[2].strip_edges(),
            "retrato":   columnas[3].strip_edges(),
            "elecciones": columnas[5].strip_edges(),
            "siguiente": columnas[6].strip_edges()
        }
    archivo.close()
```

Primero saltamos la primera línea del CSV (el encabezado), y después recorremos el resto con `get_csv_line()`, que ya separa los valores por comas automáticamente (si algún texto de diálogo necesita una coma, hay que encerrarlo entre comillas dentro del CSV). `.strip_edges()` saca espacios de más al principio/final de cada valor, para que no rompan las comparaciones. Si una fila viene incompleta o sin `id`, la salteamos con `continue`.

## Código 3: Intérprete de Diálogos

Esta es la función principal: dado un `id`, busca ese nodo en `base_dialogos`, actualiza quién está hablando, muestra el texto con el efecto typewriter y, al terminar, decide si hay que mostrar opciones o esperar a que el jugador continúe.

```gdscript
# 4. INTÉRPRETE
func ejecutar_nodo_dialogo(id: String):
    if not base_dialogos.has(id) or id == "FIN" or id == "None" or id == "":
        id_actual = "FIN"
        texto_ui.text = "=== FIN DE LA AVENTURA ==="
        chico_sprite.modulate = Color(0.35, 0.35, 0.35)
        chica_sprite.modulate = Color(0.35, 0.35, 0.35)
        villano_sprite.modulate = Color(0.35, 0.35, 0.35)

        label_opcion_1.text = "▼ (Presiona Espacio para salir)"
        label_opcion_1.show()
        label_opcion_2.hide()
        return

    id_actual = id
    var nodo = base_dialogos[id]

    actualizar_elenco_visual(nodo["personaje"], nodo["retrato"])

    texto_ui.text = nodo["texto"]
    label_opcion_1.hide()
    label_opcion_2.hide()

    texto_ui.visible_ratio = 0.0
    var tween = create_tween()
    tween.tween_property(texto_ui, "visible_ratio", 1.0, 1.0)

    await tween.finished

    if nodo["elecciones"] != "None" and nodo["elecciones"] != "":
        var lista_opciones = nodo["elecciones"].split(";")

        if lista_opciones.size() > 0:
            label_opcion_1.text = "[1] " + lista_opciones[0].split("->")[0].strip_edges()
            label_opcion_1.show()

        if lista_opciones.size() > 1:
            label_opcion_2.text = "[2] " + lista_opciones[1].split("->")[0].strip_edges()
            label_opcion_2.show()
    else:
        label_opcion_1.text = "▼ (Presiona Espacio)"
        label_opcion_1.show()
```

Si el `id` no existe en `base_dialogos` (o es `"FIN"`), mostramos directamente la pantalla de cierre: `Color(0.35, 0.35, 0.35)` oscurece a los tres personajes, y dejamos un solo mensaje esperando Espacio.

Si el nodo existe, primero actualizamos qué personaje está "activo" (lo vemos en el Código 4), cargamos el texto y reseteamos `visible_ratio` a `0.0` — arrancamos con el texto invisible. El `Tween` anima esa propiedad de `0.0` a `1.0` en un segundo, y como el `Label` va mostrando solo el porcentaje de caracteres que indica `visible_ratio`, el resultado visual es el clásico efecto de texto que aparece letra por letra. `await tween.finished` hace que el resto de la función espere a que esa animación termine antes de decidir qué opciones mostrar.

Por último: si hay `elecciones`, las separamos por `;` y mostramos hasta dos como texto de `LabelOpcion1`/`LabelOpcion2`; si no hay, mostramos un simple "seguir" con Espacio.

## Código 4: Control Visual Dinámico y Selección de Opciones

```gdscript
# 5. CONTROL VISUAL DINÁMICO
func actualizar_elenco_visual(hablante: String, emocion: String):
    var hablante_limpio = hablante.to_lower()
    var emocion_limpia = emocion.to_lower()
    var mapa_sprites = {
        "chico":   chico_sprite,
        "chica":   chica_sprite,
        "villano": villano_sprite
    }

    for nombre_personaje in mapa_sprites.keys():
        var sprite_nodo = mapa_sprites[nombre_personaje]

        if nombre_personaje == hablante_limpio:
            sprite_nodo.modulate = Color(1.0, 1.0, 1.0)

            var ruta_imagen = "res://assets/" + nombre_personaje + "_" + emocion_limpia + ".png"
            if ResourceLoader.exists(ruta_imagen):
                sprite_nodo.texture = load(ruta_imagen)
        else:
            sprite_nodo.modulate = Color(0.35, 0.35, 0.35)

# SELECCIÓN DE OPCIONES
func _on_opcion_seleccionada(indice_opcion: int):
    var nodo = base_dialogos[id_actual]
    var lista = nodo["elecciones"].split(";")
    if indice_opcion < lista.size():
        var siguiente_id = lista[indice_opcion].split("->")[1].strip_edges()
        ejecutar_nodo_dialogo(siguiente_id)
```

`actualizar_elenco_visual` recorre los tres personajes: al que está hablando lo deja con color normal (`Color(1.0, 1.0, 1.0)`) y, si existe una imagen que combine su nombre con la emoción indicada, se la asigna como retrato; a los otros dos los oscurece, para que quede claro visualmente quién tiene la palabra. Si `ResourceLoader.exists()` no encuentra la imagen (ver el aviso del Código 2), el sprite se queda con la textura anterior, sin avisar del error.

`_on_opcion_seleccionada` toma el índice de la opción elegida (0 para la primera, 1 para la segunda), busca el `id` al que apunta esa opción (después del `->`) y le pide al intérprete que siga por ese camino: acá es donde el branching de la teoría se vuelve código.

## Código 5: Input y Cierre

```gdscript
# 6. CAPTURA DE TECLADO
func _input(event):
    if texto_ui.visible_ratio < 1.0: return

    # LÓGICA DE CIERRE: Si ya estamos en FIN, esperamos el espacio para apagar el motor
    if id_actual == "FIN":
        if event is InputEventKey and event.pressed:
            if event.keycode == KEY_SPACE or event.keycode == KEY_ENTER:
                get_tree().quit()
        return

    var nodo = base_dialogos[id_actual]

    if event is InputEventKey and event.pressed:
        if nodo["elecciones"] == "None" or nodo["elecciones"] == "":
            if event.keycode == KEY_SPACE or event.keycode == KEY_ENTER:
                if nodo["siguiente"] != "None" and nodo["siguiente"] != "":
                    ejecutar_nodo_dialogo(nodo["siguiente"])
                else:
                    ejecutar_nodo_dialogo("FIN")
        else:
            var lista = nodo["elecciones"].split(";")
            if event.keycode == KEY_1 or event.keycode == KEY_KP_1:
                _on_opcion_seleccionada(0)
            elif (event.keycode == KEY_2 or event.keycode == KEY_KP_2) and lista.size() > 1:
                _on_opcion_seleccionada(1)
```
