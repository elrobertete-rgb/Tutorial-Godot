# Setup de OpenXR en Godot

Empecemos por el principio: creamos un proyecto nuevo en Godot 4.8.

## Crear el Proyecto

En el Project Manager hacemos clic en **Create**.

![Botón Create del Project Manager](../images/img-claseVR/06-abrir-primera-aplicacion.png)

Le ponemos un nombre al proyecto y elegimos el renderer **Mobile**, que es el que Godot recomienda para VR. Después, **Create**.

![Crear nuevo proyecto](../images/img-claseVR/07-crear-nuevo-proyecto.png)

Ya en el editor, elegimos **3D Scene** como nodo raíz.

![Elegir 3D Scene como nodo raíz](../images/img-claseVR/08-poner-nombre-proyecto.png)

## Habilitar OpenXR

Vamos a **Project → Project Settings**, bajamos hasta **XR → OpenXR** y marcamos **Enabled**. Después entramos a **XR → Shaders** y marcamos **Enabled** también.

![Project Settings, pestaña General](../images/img-claseVR/10-project-settings-general.png)

![Buscar XR en la configuración](../images/img-claseVR/11-buscar-xr.png)

![Ir a XR → Shaders](../images/img-claseVR/09-configuracion-proyecto-menu.png)

![Habilitar OpenXR](../images/img-claseVR/12-habilitar-openxr.png)

> **Nota:** Te va a salir que hay que reiniciar. Pero antes de eso, vamos a hacer unos pasos adicionales.

![Advertencia de reinicio](../images/img-claseVR/13-reiniciar-advertencia.png)

## Instalar los Plugins

Vamos a instalar dos extensiones.

La primera es **Godot XR Tools**, que es un kit de herramientas oficial para implementar mecánicas comunes a cualquier juego de XR, como el movimiento, la interacción física con objetos, y también interfaces de usuario.

La segunda es **XR Input Simulator**, que nos va a permitir probar nuestro juego incluso si no tenemos un casco de realidad virtual.

Para Godot XR Tools, vamos a la pestaña **Asset Store**, buscamos "Godot XR Tools", hacemos clic en el que publica **Godot XR** (con el tilde azul de verificado) y en **Download**.

![Librería de Assets, buscar XR Tools](../images/img-claseVR/143-xrtools.png)

En la ventana que se abre dejamos marcado **Ignore asset root** y hacemos clic en **Install**.

![Instalar Godot XR Tools](../images/img-claseVR/16-instalar-xr-tools.png)

> **Nota:** Seguramente te salgan varios errores. Simplemente ignoralos: aparecen porque todavía no activamos el plugin, y desaparecen cuando reiniciemos Godot.

![Errores al instalar Godot XR Tools](../images/img-claseVR/15-buscar-godot-xr-tools.png)

Para activarlo, volvemos a **Project → Project Settings**, pestaña **Addons**, y marcamos **Enabled** en Godot XR Tools.

![Activar XR Tools](../images/img-claseVR/144-addons-activar-xrtools.png)

## Configurar XR Input Simulator

XR Input Simulator no está en el Asset Store, así que lo instalamos a mano desde GitHub:

1. Entramos al repositorio [Cafezinhu/godot-vr-simulator](https://github.com/Cafezinhu/godot-vr-simulator) y descargamos el código con **Code → Download ZIP**.
2. Descomprimimos el archivo y arrastramos la carpeta `xr-simulator` dentro de la carpeta `addons` que recién se creó en el **FileSystem** del proyecto al instalar el plugin XR Tools en el paso anterior.

![File Stream](../images/img-claseVR/142-filestream.png)

Este plugin no se activa en Addons: se carga como Autoload. En **Project → Project Settings**, pestaña **Globals → Autoload**, hacemos clic en el ícono de carpeta, vamos a `res://addons/xr-simulator` y hacemos doble clic en `XRSimulator.tscn`.

Hacemos clic en **Open** y `XrSimulator` aparece en la lista.

![XRSimulator agregado al Autoload](../images/img-claseVR/143-globals-xrsimulator-tscn.png)

Solo queda reiniciar Godot: **Project → Reload Current Project**.

Ahora, vamos a proceder con la configuración de la escena de nuestro personaje.

Una escena es un árbol de nodos, con un nodo raíz (como el `Node3D` que creamos) y este contiene a todos los nodos hijos.

Luego podemos reutilizar esas escenas como si fueran nuevos nodos, separando así nuestro juego en varias escenas que funcionan como bloques independientes.

## Créditos

- **Godot XR Tools:** [GodotVR/godot-xr-tools](https://github.com/GodotVR/godot-xr-tools), de los colaboradores de Godot XR Tools. Licencia MIT.
- **XR Input Simulator:** [Cafezinhu/godot-vr-simulator](https://github.com/Cafezinhu/godot-vr-simulator), de Cafezinhu. Licencia MIT.
