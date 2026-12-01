# UI Personalizable con ConfigFile

Una forma de permitir que el usuario personalice la interfaz en Godot es mediante el uso de la clase `ConfigFile`.

Esta clase permite guardar y cargar configuraciones en archivos de texto con formato similar a un archivo INI, facilitando la persistencia de preferencias entre distintas ejecuciones del juego.

Usando un `ConfigFile` es posible almacenar opciones de personalización como el tema de la interfaz, colores, tamaño de la fuente, resolución de pantalla o cualquier configuración definida por el desarrollador. Cuando el usuario modifica alguna de estas opciones, los nuevos valores se guardan en el archivo de configuración y pueden recuperarse automáticamente la próxima vez que se inicia el proyecto.

El funcionamiento consiste en crear un objeto `ConfigFile`, asignar los valores deseados mediante el método `set_value()`, guardar el archivo utilizando `save()` y, posteriormente, recuperar la información con `load()` y `get_value()`.

## Estructura del ConfigFile

- **Sección:** agrupa configuraciones relacionadas bajo un mismo nombre. Cada sección se identifica entre corchetes (`[ ]`).
- **Clave:** identifica un dato específico dentro de una sección. Es el nombre con el que se almacena y recupera la configuración.
- **Valor:** corresponde a la información asociada a una clave.

**Ejemplo**

![Estructura real del archivo ConfigFile](../images/img-claseUserInterfaces/95-estructura-configfile.png)

```ini
[UI]
tema_seleccionado="dark"
tamano_fuente=16
```

- `[UI]` es una sección que agrupa configuraciones relacionadas con la interfaz de usuario. Un mismo `ConfigFile` puede contener varias secciones, como `[UI]`, `[Audio]` o `[Window]`, para organizar la información.
- `tema_seleccionado="dark"` es una clave (`tema_seleccionado`) con su correspondiente valor (`"dark"`). En este caso, almacena el nombre del tema seleccionado por el usuario.
- `tamano_fuente=16` es otra clave cuyo valor es un número entero. Se utiliza para guardar el tamaño de la fuente que se aplicará a la interfaz.

## Creando el ConfigManager como Autoload

Para usar un `ConfigFile`, lo primero que se debe hacer es generar un script Autoload (Singleton) para que se pueda acceder a la configuración desde cualquier parte del juego.

Para esto, primero se debe generar un script que será usado como el script de configuración.

Para configurar el Autoload, debemos ir a `Project > Project Settings > Globals > Autoload`. En `Path`, debemos buscar al archivo generado (en este caso, se le puso de nombre `ConfigManager.gd`). Hacer clic en `Add`.

Ahora se puede llamar a ese script desde cualquier otro script del juego.

![Carpeta scripts con ConfigManager.gd](../images/img-claseUserInterfaces/96-configfile-carpeta-scripts.png)

![Configuración del Autoload ConfigManager](../images/img-claseUserInterfaces/97-configfile-autoload-config.png)

### Script ConfigManager: Inicialización

En el `ConfigManager`, primero definimos la ubicación donde se guardará el ConfigFile. En este caso, quedará guardado en `"user://config_interfaz.cfg"`. Con eso definido, generamos el ConfigFile con el método `ConfigFile.new()`.

Dentro de la función `_ready()` (que se ejecuta de forma automática una sola vez cuando el juego arranca), usamos `config.load()` con la ubicación de guardado que definimos antes para que se cargue el ConfigFile.

Si no encuentra el ConfigFile (en caso de que sea la primera partida), se genera uno nuevo usando valores definidos por el desarrollador. En este ejemplo, dichos valores corresponden al Theme usado por la interfaz ("ninguno") y al tamaño de la fuente (que será 16px). Este nuevo ConfigFile queda guardado para ser usado por el usuario.

![Código de inicialización de ConfigManager](../images/img-claseUserInterfaces/98-configmanager-ready-codigo.png)

```gdscript
extends Node

# Ruta donde se guardara el archivo en el dispositivo del usuario
const SAVE_PATH = "user://config_interfaz.cfg"
var config = ConfigFile.new()

func _ready() -> void:
    # Intentamos abrir y cargar el archivo .cfg
    var error = config.load(SAVE_PATH)
    # Si el resultado de la carga NO es exitosa, significa que el archivo no existe
    # (Primera partida)
    if error != OK:
        print("Generando archivo inicial...")
        # Por defecto, guardamos que el tema sea "ninguno" o "light"
        config.set_value("UI", "tema_seleccionado", "ninguno")
        config.set_value("UI", "tamano_fuente", 16)
        # Generamos archivo .cfg inicial
        config.save(SAVE_PATH)
```

### Script ConfigManager: Funciones auxiliares

Agregamos una función que se usará para obtener temas a partir del nombre y, si no encuentra el archivo, devuelve `null` para evitar crasheos. En este ejemplo, tenemos 2 temas disponibles: "mi_tema" y "dark".

Finalmente, se implementan las funciones `guardar_seleccion_tema()` y `guardar_tamano_fuente()`, responsables de almacenar en el ConfigFile el tema y el tamaño de fuente seleccionados por el usuario.

De este modo, la próxima vez que se inicie el juego, la configuración guardada se cargará automáticamente y se aplicará a la interfaz, manteniendo las preferencias del usuario entre distintas ejecuciones.

![Funciones completas de ConfigManager](../images/img-claseUserInterfaces/99-configmanager-funciones-completo.png)

```gdscript
# Funcion para cargar el tema segun el nombre
func obtener_tema_por_nombre(nombre: String) -> Theme:
    var ruta = ""
    # Traducimos el nombre plano a la ruta fisica del archivo .tres
    if nombre == "mi_tema":
        ruta = "res://assets/themes/mi_tema.tres"
    elif nombre == "dark":
        ruta = "res://assets/themes/dark.tres"
    # Se revisa si ruta es valida y el archivo .tres existe en la carpeta
    if ruta != "" and ResourceLoader.exists(ruta):
        return load(ruta) as Theme
    # Si el archivo no fue encontrado, devuelve 'null' para evitar caidas
    return null

# Guarda el nombre del tema (mi_tema, dark o ninguno)
func guardar_seleccion_tema(nombre: String) -> void:
    config.set_value("UI", "tema_seleccionado", nombre)
    config.save(SAVE_PATH)

# Guarda el tamano de la fuente actual en el disco
func guardar_tamano_fuente(nuevo_tamano: int) -> void:
    config.set_value("UI", "tamano_fuente", nuevo_tamano)
    config.save(SAVE_PATH)
```

## Implementando el ConfigFile en la interfaz

Ahora que ya se explicó cómo crear y configurar el ConfigFile, es momento de implementarlo en la interfaz de usuario.

Para este ejemplo hacen falta dos temas guardados en `res://assets/themes/`: `mi_tema.tres` (el que creamos en [Theme System](theme-system.md)) y `dark.tres` (otro tema creado de la misma forma, por ejemplo con colores oscuros).

Es recomendable hacer esta implementación directamente en el nodo `Control` que actúa como contenedor principal de la interfaz, ya que los cambios aplicados al Theme y a otras propiedades serán heredados automáticamente por los controles hijos.

En este ejemplo, implementaremos el ConfigFile en el nodo `Control` que es contenedor de 2 `HBoxContainers`. Uno de ellos contiene 2 botones que permiten cambiar entre los temas disponibles. El otro tiene 2 botones que permiten aumentar y reducir el tamaño del font.

![Jerarquía de nodos del ejemplo](../images/img-claseUserInterfaces/101-configfile-jerarquia-nodos.png)

![Ejemplo con botones para cambiar Theme y tamaño de letras](../images/img-claseUserInterfaces/100-configfile-ui-ejemplo-botones.png)

> **Nota:** Los cambios realizados por el jugador quedarán guardados en el ConfigFile, para que se apliquen automáticamente la próxima vez que ejecute el juego.

## Script del Control: Cargando la configuración al iniciar

Agregamos un script al nodo `Control` para poder manejar los botones desde ahí.

Dentro del script, llamamos al `ConfigManager` con `ConfigManager.config.get_value()` para leer tanto el tema que está guardado como el tamaño de la fuente.

Si el archivo de configuración no existe o no contiene un valor para el tema, `get_value()` devolverá el valor predeterminado `"ninguno"`, lo que hará que la interfaz use el tema gris predeterminado de Godot. Del mismo modo, si no se encuentra un valor para el tamaño de la fuente, se usará `16` como valor de respaldo (default).

![Script completo de _ready() en el Control](../images/img-claseUserInterfaces/102-control-script-ready-completo.png)

```gdscript
extends Control

# tamano_actual_fuente lleva el control numérico del tamaño de la letra en la memoria RAM
var tamano_actual_fuente: int = 16

func _ready() -> void:
    # Al iniciar, leemos qué tema quedo guardado
    var tema_guardado = ConfigManager.config.get_value("UI", "tema_seleccionado", "ninguno")
    # Si el archivo esta vacio o no existe, usara "ninguno" como valor de respaldo
    if tema_guardado != "ninguno":
        # Se usa metodo obtener_tema_por_nombre que transforme ese texto ("dark" o "mi_tema")
        # en el archivo .tres real.
        var recurso = ConfigManager.obtener_tema_por_nombre(tema_guardado)
        if recurso != null:
            # Si el archivo .tres se encontro con exito, se aplica al nodo Control
            self.theme = recurso
    else:
        # Si el tema es "ninguno", creamos un contenedor de tema vacio.
        # Evita que el juego se rompa al intentar cambiar el tamaño de letra.
        self.theme = Theme.new()
        print("Iniciando con el tema gris por defecto de Godot.")
    # Se busca en el ConfigFile el numero del tamaño de la letra
    # Si no encuentra nada guardado, por defecto usara de tamaño el numero 16
    tamano_actual_fuente = ConfigManager.config.get_value("UI", "tamano_fuente", 16)
    # Se aplica el tamaño encontrado en el archivo.
    self.theme.default_font_size = tamano_actual_fuente
```

### Estructura de get_value()

**_Ejemplo:_** `ConfigManager.config.get_value("UI", "tema_seleccionado", "ninguno")`

- **Parámetro `"UI"` (Sección):** Es el contenedor principal o encabezado dentro del archivo `.cfg` (en el archivo de texto se ve como `[UI]`). Sirve para agrupar configuraciones relacionadas.
- **Parámetro `"tema_seleccionado"` (Clave / Key):** Es el nombre específico de la variable que se busca leer dentro de la sección.
- **Parámetro `"ninguno"` (Valor de Respaldo / Fallback):** Parámetro que define qué valor devolverá la función si la clave o el archivo no existen (por ejemplo, en la primera partida), evitando que el programa tenga un error crítico por intentar leer un dato vacío.

## Conectando los botones de tema

Ahora que hicimos que el nodo `Control` se configure automáticamente cuando abrimos el juego, es hora de configurar los botones para que nos permitan cambiar el estilo visual de la UI.

![Iconos de los botones de tema](../images/img-claseUserInterfaces/107-botones-tema-iconos.png)

Para ello, se conectan los signals de los botones correspondientes a cada tema. Cuando el usuario presiona uno de estos botones, se llama al método `obtener_tema_por_nombre()` del `ConfigManager`, que devuelve el recurso Theme asociado al nombre indicado. Si no devuelve un valor `null`, aplicamos el tema con `self.theme = tema`, y después aplicamos el tamaño de la fuente guardado en la variable `tamano_actual_fuente` para que el tamaño no se reinicie cada vez que se cambia el Theme.

Finalmente, se llama a la función `guardar_seleccion_tema()` del `ConfigManager` para que la selección de tema quede guardada en el ConfigFile.

![Función _on_button_mitema_pressed](../images/img-claseUserInterfaces/106-boton-mitema-pressed.png)

![Función _on_button_dark_pressed](../images/img-claseUserInterfaces/105-boton-dark-pressed.png)

```gdscript
# ------------------ BOTONES DE TEMA ------------------
func _on_button_mitema_pressed() -> void:
    # Usa metodo obtener_tema_por_nombre en ConfigManager para buscar Theme
    var tema = ConfigManager.obtener_tema_por_nombre("mi_tema")
    if tema != null:
        # asignamos tema
        self.theme = tema
        # aplicamos el tamaño de la variable al recurso limpio
        tema.default_font_size = tamano_actual_fuente
        ConfigManager.guardar_seleccion_tema("mi_tema")

func _on_button_dark_pressed() -> void:
    # Usa metodo obtener_tema_por_nombre en ConfigManager para buscar Theme
    var tema = ConfigManager.obtener_tema_por_nombre("dark")
    if tema != null:
        # Asignamos tema
        self.theme = tema
        # aplicamos tamaño de la variable al recurso limpio
        tema.default_font_size = tamano_actual_fuente
        ConfigManager.guardar_seleccion_tema("dark")
```

## Conectando los botones de tamaño de fuente

Ahora se conectan los signals de los botones para aumentar y reducir el tamaño de la fuente.

![Etiquetas de los botones Aumentar/Achicar Font](../images/img-claseUserInterfaces/108-botones-fuente-labels.png)

Cuando el usuario presiona uno de estos botones, se verifica primero que el nuevo tamaño se encuentre dentro de los límites establecidos. En este ejemplo, se define un tamaño mínimo de 10 px y un tamaño máximo de 40 px.

Si el nuevo valor es válido, la variable `tamano_actual_fuente` se incrementa o disminuye en 2 píxeles, según el botón presionado. Posteriormente, el nuevo tamaño se aplica al tema actual mediante la propiedad `self.theme.default_font_size`, actualizando el tamaño del texto.

Finalmente, se llama a la función `guardar_tamano_fuente()` del `ConfigManager`, que almacena el nuevo tamaño de fuente en el ConfigFile. Así, la preferencia del usuario queda guardada y se restaura automáticamente la próxima vez que se inicie el juego.

![Función _on_button_agrandar_font_pressed](../images/img-claseUserInterfaces/109-boton-agrandar-font.png)

![Función _on_button_achicar_font_pressed](../images/img-claseUserInterfaces/110-boton-achicar-font.png)

```gdscript
# ------------------ BOTONES DE TAMAÑO ------------------
func _on_button_agrandar_font_pressed() -> void:
    # Se setea un tamaño maximo para la fuente de 40px
    if tamano_actual_fuente < 40:
        tamano_actual_fuente += 2
        # Modificamos la interfaz actual, no el recurso en caché
        self.theme.default_font_size = tamano_actual_fuente
        # Guardamos directamente el NUMERO en el ConfigManager
        ConfigManager.guardar_tamano_fuente(tamano_actual_fuente)

func _on_button_achicar_font_pressed() -> void:
    # Se setea un tamaño minimo para la fuente de 10px
    if tamano_actual_fuente > 10:
        tamano_actual_fuente -= 2
        # Modificamos la interfaz actual
        self.theme.default_font_size = tamano_actual_fuente
        # Guardamos directamente el NUMERO en el ConfigManager
        ConfigManager.guardar_tamano_fuente(tamano_actual_fuente)
```

## Resultado

Como se puede ver en el ejemplo, el jugador puede seleccionar el Theme y modificar el tamaño de la fuente con los botones en pantalla. Cada cambio se almacena automáticamente en el ConfigFile, permitiendo conservar las preferencias del usuario.

Esto permite que, la próxima vez que se ejecute el juego, las preferencias se cargarán automáticamente desde el archivo de configuración (ConfigFile) y se aplicarán a la interfaz.

![Demo del resultado con Theme y tamaño de fuente](../images/img-claseUserInterfaces/111-demo-resultado-theme-fuente.gif)

## Para seguir aprendiendo

- [Godot Controls & UI Guide](https://qaqelol.itch.io/gui), de Christophe: una guía interactiva y gratuita, que se usa desde el navegador, sobre los nodos Control, los anchors y los themes. También muestra cómo armar un inventario, arrastrar y soltar elementos, y menús de inicio y pausa. Está pensada para Godot 4.5 en adelante.

## Proyecto terminado

El proyecto de ejemplo de este capítulo, con el Theme y el tamaño de fuente guardados en ConfigFile: [Proyecto terminado](https://drive.google.com/file/d/1rc6rFobbb9ywUfttKtNj_3guU3GUCLgf/view?usp=sharing).
