# Persistencia: guardado de slots

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Comprender qué es la persistencia y para qué sirve.
> - Implementar un `SaveManager` con el patrón Singleton (Autoload).
> - Guardar y cargar partidas en formato binario y configuración en JSON.
> - Construir un menú de slots y niveles de laberinto con persistencia.
>
> **Requisitos previos:** Godot 4.8 instalado (ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)), GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y manejo de nodos 2D (ver [Nodos base y estructura](../clase-34-sistema-nodos/nodos-base-estructura.md)).

Este capítulo es 100% práctico: cada sección mezcla una explicación corta con pasos que vas haciendo en tu computadora. Al final vas a tener un pequeño juego de laberinto 2D con un menú de 3 slots de guardado, donde el progreso de cada slot se guarda en binario y la configuración de controles en JSON.

![Nivel 1 terminado](../images/img-claseSaveSlots/JuegoNivel1.gif)

## ¿Qué es la Persistencia de Datos?

Mientras un videojuego se ejecuta, todas sus variables (nivel actual, vida del jugador, configuración de controles) viven en la memoria **RAM**. La RAM es muy rápida, pero tiene un problema: **es volátil**, es decir, se borra cuando el juego se cierra.

```text
Juego en ejecución  --->  RAM (variables vivas)  --->  Rápido y activo
Juego cerrado       --->  RAM liberada           --->  ¡Datos perdidos!
```

Para que el progreso no se pierda al cerrar el juego, hay que copiar esos datos de la RAM al disco en forma de archivos. A esto se le llama **persistencia**.

| Característica     | Memoria RAM                | Almacenamiento (disco)               |
| ------------------ | -------------------------- | ------------------------------------ |
| **Velocidad**      | Muy rápida                 | Más lenta                            |
| **Volatilidad**    | Sí (se borra al cerrar)    | No (los datos quedan guardados)      |
| **Cómo se accede** | Con variables en el código | Leyendo y escribiendo archivos (I/O) |

La persistencia sirve para:

- Guardar y cargar configuraciones (resolución, volumen, nivel de detalle).
- Guardar y cargar el progreso del jugador.
- Guardar información de la máquina o de las sesiones de juego.
- Modificar la experiencia de juego a partir de archivos.

## JSON, ConfigFile y Binario: Cuándo usar cada uno

No todos los datos se guardan igual: según qué información sea, conviene un formato u otro.

**JSON (JavaScript Object Notation)** es un formato de texto plano, fácil de leer y editar por una persona. Así se va a ver el archivo de configuración de este proyecto:

```json
{
  "controls": "WASD"
}
```

- **Ideal para:** configuración gráfica, controles, opciones de accesibilidad, idioma.
- **¿Por qué?** Si una opción deja el juego en mal estado (por ejemplo, una resolución que tu monitor no soporta), el jugador puede abrir el archivo con el Bloc de notas y corregirla a mano.

**ConfigFile** es una clase de Godot para guardar opciones en un archivo de texto ordenado en **secciones** y **claves**. Es el equivalente a `PlayerPrefs` de Unity: guardás un valor con un nombre y después lo recuperás con ese mismo nombre. Un archivo de configuración se vería así:

```ini
[controles]
esquema="WASD"

[audio]
volumen=0.8
```

Para guardar y cargar ese valor:

```gdscript
func guardar_esquema(esquema: String) -> void:
    var config := ConfigFile.new()
    config.set_value("controles", "esquema", esquema)
    config.save("user://settings.cfg")

func cargar_esquema() -> String:
    var config := ConfigFile.new()
    config.load("user://settings.cfg")
    # Si el archivo o la clave no existen, devuelve "WASD"
    return config.get_value("controles", "esquema", "WASD")
```

- **Ideal para:** opciones y preferencias del jugador (volumen, resolución, controles, idioma).
- **¿Por qué?** Godot lo trae listo: no hay que convertir datos a texto ni interpretarlos al leer. `get_value()` acepta un valor por defecto para la primera vez que se abre el juego, y a diferencia de JSON conserva tipos de Godot como `Vector2` o `Color`. Además, sigue siendo un archivo que se puede abrir y corregir a mano. Ojo: los nombres de sección y clave no pueden tener espacios.
- Su uso completo, con un `ConfigManager` como Autoload, se ve en [UI personalizable con ConfigFile](../clase-17-ui-godot/configfile-ui.md).

**Binario (serialización de variables de Godot)** es una secuencia de bytes que una persona no puede leer directamente. Serializar es convertir los datos en bytes para guardarlos; deserializar es el camino inverso. Por ejemplo, guardar el número `2` (el nivel alcanzado) genera estos bytes:

```text
08 00 00 00   02 00 00 00   02 00 00 00
  (largo)       (tipo: int)   (valor: 2)
```

- **Ideal para:** progreso del juego, inventarios, niveles desbloqueados, estadísticas.
- **¿Por qué?**
  1. Dificulta las trampas fáciles: el jugador común no puede abrir el archivo con un editor de texto y ponerse en el nivel 99. Ojo: **no es una protección real**, porque con un editor hexadecimal se puede modificar igual.
  2. Es más compacto y rápido de procesar cuando los datos son complejos.
  3. Conserva exactos los tipos de datos propios de Godot (por ejemplo `Vector2` o `Color`), cosa que JSON no hace porque solo entiende texto, números, listas y diccionarios.
- **Qué puede guardar:** `store_var()` guarda `int`, `bool`, `String`, `float`, `Vector2`, `Vector3`, arrays y diccionarios. No guarda objetos de una clase propia: esos se convierten primero en un `Dictionary` con sus propiedades, y al cargar se hace el camino inverso.

## La ruta virtual `user://`

En Godot, `res://` es la carpeta de tu proyecto, donde están las escenas, los scripts y las texturas. Parece el lugar obvio para guardar partidas, pero **nunca guardes datos del jugador en `res://`**: cuando exportás el juego, todo `res://` se empaqueta en un archivo de solo lectura (`.pck` o `.apk`), así que cualquier intento de escribir ahí va a fallar en el juego exportado.

Para eso existe `user://`, una ruta virtual pensada para guardar datos del jugador. Godot la traduce sola a la carpeta adecuada de cada sistema operativo.

| Sistema operativo | Ruta real                                                          |
| ----------------- | ------------------------------------------------------------------ |
| **Windows**       | `%APPDATA%\Godot\app_userdata\<project_name>\`                     |
| **macOS**         | `~/Library/Application Support/Godot/app_userdata/<project_name>/` |
| **Linux**         | `~/.local/share/godot/app_userdata/<project_name>/`                |
| **Web (HTML5)**   | No hay carpeta: se guarda dentro del navegador (IndexedDB)         |

**En la web**, el navegador no deja escribir archivos en tu computadora, así que Godot guarda lo de `user://` dentro del propio navegador. El código es el mismo, pero los datos solo existen en ese navegador: si el jugador cambia de navegador, juega en modo incógnito o borra los datos de navegación, pierde las partidas guardadas.

No hace falta memorizar estas rutas: desde el editor podés abrir esa carpeta directamente con **Project → Open User Data Folder**.

En este proyecto vamos a usar:

- `user://config.json` para guardar la preferencia de controles (JSON).
- `user://save_1.dat`, `user://save_2.dat` y `user://save_3.dat` para el progreso de cada slot (binario).

La configuración y las partidas van en archivos separados: así, borrar una partida no le cambia los controles al jugador.

## Consejos

- Agregá el guardado lo antes posible y definí de a poco qué guardar, en vez de dejarlo para el final del desarrollo.
- El `SaveManager` es la fuente de verdad de los datos guardados cuando hay que cargar o reiniciar una escena.
