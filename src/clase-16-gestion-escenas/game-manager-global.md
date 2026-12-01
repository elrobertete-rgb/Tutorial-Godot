# Scene Manager-Global

Partimos de un proyecto con las carpetas **"Scenes"** y **"Scripts"** y una escena principal `scene.tscn` (Escena 2D) guardada en **"Scenes"**.

## Crear el Script Global

Dentro de la carpeta **"Scripts"** creamos un script con el nombre **`Game.gd`** (clic derecho → **Crear Nuevo → Script**), con Herencia `Node`.

![Crear el script Game.gd](../images/img-claseGestionEscenas/31-nombre-gamegd.png)

Después lo agregamos como una opción global (Autoload). Para hacer esto vamos a **Proyecto → Configuración del Proyecto**, pestaña **Globales → Autoload**. Con el ícono de carpeta buscamos `Scripts/Game.gd`, dejamos **Nombre del Nodo** en `Game` y hacemos clic en **Añadir**.

![Pestaña Globales → Autoload](../images/img-claseGestionEscenas/34-agregar-global-01.png)

![Game agregado como Autoload](../images/img-claseGestionEscenas/38-script-ubicacion.png)

Ahora tenemos una escena raíz y una global. Al ejecutar el proyecto, en **"Remoto"**, nos mostrará nuestro árbol de escenas actual:

- Tenemos la raíz (`root`).
- Tenemos `Game` (aparece como nodo, aunque sea solo un script).
- Tenemos la escena.

![Demo de escena global funcionando](../images/img-claseGestionEscenas/39-demo-escena-global.gif)

**`Game.gd`** será el punto de entrada del juego, se encargará de toda la configuración global. Vamos a agregar algunas variables, para esto hacemos doble clic en **"Game.gd"** y nos mostrará el siguiente script:

![Script inicial por defecto](../images/img-claseGestionEscenas/41-gamegd-script-inicial.png)

Vamos a agregar algunas variables:

```gdscript
extends Node
var EscenaActual = null
var Escena
var UI
var Transicion
var App

func _ready() -> void:
    pass

func _process(delta: float) -> void:
    pass
```

- **`EscenaActual`, `Escena`, `UI` y `Transicion`:** van a guardar las escenas y nodos que se encuentran bajo la escena raíz.
- **`App`:** la aplicación, el nodo raíz.

## Reestructurar en App

Volviendo al nodo de la escena, vamos a cambiar el tipo de `Node2D` a `Node` (clic derecho → **Cambiar Tipo**) y cambiamos el nombre a **"App"**. También renombramos el archivo `scene.tscn` a `App.tscn` (clic derecho sobre el archivo → **Renombrar**).

![Cambiar Tipo](../images/img-claseGestionEscenas/39-cambio-tipo.png)

Repasando:

- **`Game.gd`**, que es el script que creamos, sería el **script global**.
- **`App`** sería el **nodo raíz** que maneja todos los nodos funcionales.

Para organizarnos un poco, vamos a crear una carpeta **"MotorPrincipal"** y dentro de esa carpeta crearemos otra con nombre **"Core"**.

![Carpeta Core dentro de MotorPrincipal](../images/img-claseGestionEscenas/43-crear-carpeta-motorprincipal.png)

Luego vamos a mover la escena `App.tscn` y el script `Game.gd` a la carpeta **"Core"** (arrastrándolos en el Sistema de Archivos).

![Mover App y Game a Core](../images/img-claseGestionEscenas/44-carpeta-core.png)

Dentro de **"MotorPrincipal"** creamos dos carpetas más: **"SceneManager"** y **"UI"**.

![Carpetas SceneManager y UI](../images/img-claseGestionEscenas/45-mover-app-a-core.png)

Dentro de cada una creamos una escena con raíz `Node` y un script (clic derecho sobre la carpeta → **Crear Nuevo → Escena** y **Crear Nuevo → Script**):

- En **"SceneManager"**: `SceneRoot.tscn` y `SceneRoot.gd`.
- En **"UI"**: `UIRoot.tscn` y `UIRoot.gd`.

![Crear Nuevo → Escena y Script](../images/img-claseGestionEscenas/46-app-game-en-core.png)

Como resultado tenemos lo siguiente.

![Carpetas con su escena y script](../images/img-claseGestionEscenas/48-carpetas-escena-script.png)

Arrastramos `UIRoot.gd` sobre el nodo `UIRoot` para adjuntarlo. Hacemos lo mismo con `SceneRoot.gd` y el nodo `SceneRoot`.

![Adjuntar UIRoot.gd al nodo UIRoot](../images/img-claseGestionEscenas/47-crear-subcarpetas.png)

Dentro de `UIRoot` vamos a agregar algunos nodos más: `CanvasLayer`, dentro de este un `Control`, y dentro del `Control` un `Label`.

![Agregar CanvasLayer, Control y Label a UIRoot](../images/img-claseGestionEscenas/49-demo-motor-principal.gif)

Para este ejemplo en `Label` escribimos **"UIRoot Activado"** para diferenciarlo. En `SceneRoot` agregamos solo un `Label` con el texto **"Escena Activada"**, corrido un poco a la derecha para que no se superponga con el otro.

![Label mostrando "UIRoot Activado"](../images/img-claseGestionEscenas/50-uiroot-resultado.png)

Abrimos `App.tscn` (nuestro nodo raíz) y le agregamos las escenas arrastrándolas sobre el nodo **"App"**: **primero `SceneRoot.tscn` y después `UIRoot.tscn`**. El orden importa: en [Acceso a Nodos](acceso-nodos.md) vamos a acceder a ellas por su posición.

<div class="imagenes-dobles">
  <img src="../images/img-claseGestionEscenas/51-uirootgd-adjuntar.png" alt="Arrastrar SceneRoot.tscn y UIRoot.tscn sobre App">
  <img src="../images/img-claseGestionEscenas/52-uiroot-nodo-script.png" alt="App con SceneRoot y UIRoot como hijos">
</div>

Si damos a reproducir el proyecto con `F5` o `Play`, nos aparecerá el resultado esperado.

![Juego ejecutándose: UIRoot Activado y Escena Activada](../images/img-claseGestionEscenas/53-uiroot-canvaslayer-label.png)

Esto significa que estos nodos se agregaron al árbol de escenas.

![App, SceneRoot y UIRoot en el árbol remoto](../images/img-claseGestionEscenas/54-sceneroot-config.png)

## ¿Por qué Hicimos Todo Esto?

- Hicimos todo esto porque necesitamos un punto de entrada; en este ejemplo es **"App"**.
- Todas las demás escenas que agreguemos tienen que estar integradas a este nodo **"App"**.

> **Nota:** `Game` aparece fuera de `App`, directo bajo `root`: los Autoload se cargan aparte y se puede acceder a ellos desde cualquier script.

![Game fuera de App en el árbol remoto](../images/img-claseGestionEscenas/55-label-uiroot-activado.png)
