# Setup del Proyecto y Patrón Singleton

## Creación del Proyecto y Configuración de Pantalla

1. **Crear el proyecto:**
   - En el Project Manager de Godot, hacé clic en **Create** (arriba a la izquierda).
   - **Project Name:** `save-slots` (todo en minúsculas y separado por guiones). Este nombre es el que Godot usa para la carpeta `user://`, así que conviene respetarlo.
   - Con **Browse**, elegí una carpeta vacía de tu disco.
   - **Renderer:** elegí **Compatibility**. Es el recomendado para juegos 2D simples y el único que funciona si después querés exportar el juego para la web. Si elegiste otro, no pasa nada: se puede cambiar más adelante.
   - Hacé clic en **Create**.

2. **Configurar la resolución del juego:**
   - En el menú superior, andá a **Project → Project Settings**.
   - En la pestaña **General**, buscá en el panel izquierdo **Display → Window**.
   - En el grupo **Size**, configurá:
     - **Viewport Width:** `800`
     - **Viewport Height:** `600`
     - **Resizable:** desmarcá la casilla.

   Así la ventana del juego mide siempre 800×600 píxeles y el jugador no puede estirarla. Los niveles del laberinto se van a diseñar para ese tamaño, así que nada queda fuera de la pantalla.

## Estructura de Carpetas

Para que el proyecto quede ordenado, vamos a separar las escenas de los scripts. Los nombres de carpetas y archivos van **en inglés y con las mayúsculas exactas**.

En el dock **FileSystem** (abajo a la izquierda del editor), hacé clic derecho sobre `res://` → **Create New → Folder...** y creá las carpetas `Scenes` y `Scripts`. Después, con clic derecho sobre `Scenes`, creá adentro la carpeta `Levels`.

Al terminar el capítulo, el proyecto va a tener esta estructura (por ahora solo creá las carpetas; los archivos se crean en las próximas secciones):

![Arbol Nodos](../images/img-claseSaveSlots/08-arbol-nodos2.png)

## El Patrón Singleton (Autoload) en Godot

Imaginá que guardamos la variable `current_slot` (el slot que eligió el jugador) dentro del script del menú. Cuando el jugador arranca el Nivel 1, Godot cambia de escena y **borra el menú de la memoria**, junto con sus variables. Resultado: el nivel ya no sabe en qué slot tiene que guardar el progreso.

La solución es un **Autoload**: un script que Godot carga automáticamente al iniciar el juego y que **nunca se destruye** al cambiar de escena. Funciona como un _Singleton_, es decir, existe una sola copia y cualquier script del juego puede usarla escribiendo su nombre (por ejemplo, `SaveManager.current_slot`).

Godot lo agrega como un nodo hijo de `root`, al lado de la escena actual. Cuando cambiás de escena, solo se reemplaza la escena actual; el Autoload sigue ahí:

![Autoload](../images/img-claseSaveSlots/AutoLoad.gif)
En la próxima sección vamos a escribir `SaveManager.gd` y, al final, registrarlo como Autoload en **Project Settings**.
