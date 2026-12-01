# Script `SaveManager.gd`

Este script concentra todo lo que tiene que ver con leer y escribir archivos. Vamos a armarlo por partes: cada bloque de código de esta página **se agrega debajo del anterior, en el mismo archivo**.

## Estructura Base

En el dock **FileSystem**, hacé clic derecho sobre la carpeta `Scripts` → **Create New → Script...**. En el diálogo, dejá **Inherits** en `Node`, poné como nombre `SaveManager.gd` y hacé clic en **Create**. Borrá el código que Godot genera por defecto y escribí este:

```gdscript
# =============================================================================
# SaveManager.gd
# Autoload/Singleton — Gestor centralizado de persistencia
# =============================================================================
extends Node

# -----------------------------------------------------------------------------
# CONSTANTES DE RUTAS
# "user://" apunta a la carpeta de datos de usuario segura del SO.
# -----------------------------------------------------------------------------
const CONFIG_PATH : String = "user://config.json"
const SAVE_PREFIX : String = "user://save_"
const SAVE_SUFFIX : String = ".dat"

# -----------------------------------------------------------------------------
# LÍMITES DEL PROYECTO
# -----------------------------------------------------------------------------
const SLOT_COUNT : int = 3   # Cantidad de slots de guardado disponibles
const MAX_LEVEL  : int = 3   # Cantidad de niveles del laberinto

# -----------------------------------------------------------------------------
# ESTADO DE SESIÓN (En memoria RAM)
# Recuerda qué slot eligió el jugador en el menú principal.
# -----------------------------------------------------------------------------
var current_slot : int = 1   # Rango válido: 1 | 2 | 3
```

- `CONFIG_PATH`: ruta del archivo JSON con la configuración de controles.
- `SAVE_PREFIX` y `SAVE_SUFFIX`: las dos partes fijas del nombre de cada slot. En el medio va el número: slot 2 → `"user://save_2.dat"`.
- `SLOT_COUNT` y `MAX_LEVEL`: hoy valen lo mismo (3), pero representan cosas distintas (cantidad de slots y cantidad de niveles), por eso van separadas.
- `current_slot`: recuerda en RAM qué slot está jugando el jugador durante la partida.

## Configuración de Controles (JSON)

Primero, la función que **guarda** el esquema de controles:

```gdscript
# =============================================================================
# SECCIÓN A — CONFIGURACIÓN GLOBAL (JSON)
# =============================================================================

## Guarda el esquema de controles ("WASD" o "ARROWS") en un archivo JSON.
## @param scheme  Esquema seleccionado por el usuario
func save_controls(scheme: String) -> void:
    var config_data : Dictionary = {
        "controls": scheme
    }
    # Convertir diccionario a texto JSON estructurado
    var json_string : String = JSON.stringify(config_data, "\t")

    # Abrir archivo para escritura
    var file : FileAccess = FileAccess.open(CONFIG_PATH, FileAccess.WRITE)
    if file == null:
        push_error("[SaveManager] Error al abrir config.json para escribir.")
        return

    file.store_string(json_string)
    file.close()
    print("[SaveManager] Configuración de controles guardada: ", scheme)
```

1. Armamos un `Dictionary` con la clave `"controls"`.
2. `JSON.stringify(config_data, "\t")` lo convierte en texto JSON, con tabulaciones para que sea fácil de leer.
3. `FileAccess.open(CONFIG_PATH, FileAccess.WRITE)` crea el archivo, o lo sobrescribe si ya existía. Si no se puede abrir, devuelve `null` y cortamos ahí.
4. `file.store_string(json_string)` escribe el texto en el archivo.
5. `file.close()` cierra el archivo y asegura que lo escrito quede en disco en ese momento. Godot igual lo cierra solo cuando la variable deja de usarse, pero cerrarlo a mano es una buena costumbre.

Después, la función que lo **lee**:

```gdscript
## Lee el esquema de controles desde config.json.
## Retorna "WASD" por defecto si el archivo no existe o contiene errores.
func load_controls() -> String:
    const DEFAULT_SCHEME : String = "WASD"

    # Validar existencia física del archivo
    if not FileAccess.file_exists(CONFIG_PATH):
        return DEFAULT_SCHEME

    # Abrir para lectura
    var file : FileAccess = FileAccess.open(CONFIG_PATH, FileAccess.READ)
    if file == null:
        return DEFAULT_SCHEME

    var content : String = file.get_as_text()
    file.close()

    # Convertir texto JSON de vuelta a tipos de datos de GDScript
    var parsed = JSON.parse_string(content)
    if typeof(parsed) != TYPE_DICTIONARY:
        push_warning("[SaveManager] Archivo config.json corrupto o inválido.")
        return DEFAULT_SCHEME

    # Extraer la opción de controles
    if parsed.has("controls") and typeof(parsed["controls"]) == TYPE_STRING:
        return parsed["controls"]

    return DEFAULT_SCHEME
```

La idea es que esta función **nunca rompa el juego**: ante cualquier problema, devuelve `"WASD"`.

- `FileAccess.file_exists()`: la primera vez que se abre el juego el archivo todavía no existe, así que devolvemos el valor por defecto.
- `JSON.parse_string()`: convierte el texto de vuelta en datos de GDScript. Si el texto no es un JSON válido, devuelve `null`.
- `typeof(parsed) != TYPE_DICTIONARY`: cubre el caso de que el jugador haya editado el archivo a mano y lo haya roto.

## Progreso de los Slots (Binario)

Ahora la parte binaria. Primero, una función auxiliar que arma la ruta de cada slot, y la función que **guarda** el progreso:

```gdscript
# =============================================================================
# SECCIÓN B — SLOT DE PROGRESO DE JUEGO (BINARIO)
# =============================================================================

# Helper para construir la ruta física del archivo según el slot
func _get_save_path(slot_index: int) -> String:
    return SAVE_PREFIX + str(slot_index) + SAVE_SUFFIX

## Guarda el nivel actual en el archivo binario del slot activo (current_slot).
## @param level_num  Nivel a persistir (1, 2 o 3)
func save_progress(level_num: int) -> void:
    var path : String     = _get_save_path(current_slot)
    var file : FileAccess = FileAccess.open(path, FileAccess.WRITE)
    if file == null:
        push_error("[SaveManager] No se pudo escribir el slot %d." % current_slot)
        return
    # Serialización binaria directa de Godot
    file.store_var(level_num)
    file.close()
    print("[SaveManager] Progreso guardado en Slot %d -> Level %d" % [current_slot, level_num])
```

- `file.store_var(level_num)` guarda el valor en el formato binario propio de Godot. Son los bytes que vimos en la introducción: el largo, el tipo (`int`) y el valor.
- `store_var` tiene un segundo parámetro opcional, `full_objects`, para guardar objetos completos. Acá no hace falta, así que lo dejamos en `false` (el valor por defecto).

Y la función que **lee** el progreso de un slot:

```gdscript
## Lee el nivel guardado del slot indicado.
## Retorna 1 si el slot es nuevo o los datos son inválidos.
## @param slot_index  1, 2 o 3
func load_progress(slot_index: int) -> int:
    const DEFAULT_LEVEL : int = 1
    var path : String = _get_save_path(slot_index)

    if not FileAccess.file_exists(path):
        return DEFAULT_LEVEL

    var file : FileAccess = FileAccess.open(path, FileAccess.READ)
    if file == null:
        return DEFAULT_LEVEL

    # Deserializar el valor binario
    var value = file.get_var()
    file.close()

    # Validación de sanidad de los datos leídos
    if typeof(value) != TYPE_INT or value < 1 or value > MAX_LEVEL:
        push_warning("[SaveManager] Dato inválido en slot %d. Reiniciando." % slot_index)
        return DEFAULT_LEVEL

    return value
```

`get_var()` puede devolver cualquier tipo de dato, así que no podemos confiar en lo que viene del disco. La validación final controla que sea un entero entre `1` y `MAX_LEVEL`. Si el archivo se corrompió o alguien lo modificó, el slot vuelve al Nivel 1 en vez de romper el juego.

## Función para Limpiar Slots

La última función del script borra el progreso de los tres slots:

```gdscript
## Borra los archivos .dat de todos los slots (reinicio completo del progreso).
## config.json no se toca: las preferencias de controles se conservan.
func clear_all_slots() -> void:
    for i : int in range(1, SLOT_COUNT + 1):
        var path : String = _get_save_path(i)
        if FileAccess.file_exists(path):
            DirAccess.remove_absolute(path)

    print("[SaveManager] Todos los slots limpiados de disco.")
```

- `range(1, SLOT_COUNT + 1)` recorre los slots 1, 2 y 3. Reusamos `_get_save_path()` para no escribir el nombre de archivo a mano otra vez.
- `DirAccess.remove_absolute(path)` borra el archivo que está en esa ruta.
- `config.json` no se borra, así que el jugador conserva su configuración de controles.

## Registro del Autoload en el Editor

Con `SaveManager.gd` terminado, falta registrarlo como Autoload para que esté disponible en todo el juego:

1. En el menú superior, hacé clic en **Project → Project Settings**.
2. Andá a la pestaña **Globals** y, adentro, a la sub-pestaña **Autoload**.
3. Hacé clic en **Select Script/Scene** y elegí `res://Scripts/SaveManager.gd`.
4. El script aparece en la lista. Fijate que en la columna **Name** diga `SaveManager` y que en **Global Variable** esté marcada la casilla **Enable** (viene marcada por defecto).
5. Cerrá la ventana con **Close**.

![Autoload](../images/img-claseSaveSlots/06-autoload.png)

A partir de ahora, cualquier script del proyecto puede usarlo escribiendo `SaveManager`. Por ejemplo: `SaveManager.save_progress(2)`.
