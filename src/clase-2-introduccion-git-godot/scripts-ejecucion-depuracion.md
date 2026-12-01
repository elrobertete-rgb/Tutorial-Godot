# Ejecutar el juego

## Scripts

Un script es un archivo de código que le da comportamiento a un nodo: hacer que se mueva, salte, reaccione a una tecla, etc. En Godot se escriben en **GDScript**. Para agregarle uno a un nodo, lo seleccionás y hacés clic en el ícono de script en la parte superior del panel de nodo.

![Scripts](../images/img-clase2/diapo40.png)

## Previsualización del juego

Una vez que tenés algo programado, podés ver el resultado apretando el botón **F5** o **F6**.
Esto redirige a la pestaña Game que es un panel del editor que sirve para ver el juego corriendo en tiempo real directamente dentro de la interfaz de Godot, sin necesidad de abrir una ventana externa flotante.

![Previsualización del juego](../images/img-clase2/diapo41.png)

## Formas de ejecución

Hay tres formas principales de ejecutar el proyecto:

- **Run Project (Ejecutar Proyecto) - `F5`:**
  Arranca el juego desde el principio, cargando la escena principal (Main Scene) que hayas definido en la configuración de tu proyecto.

- **Run Current Scene (Ejecutar Escena Actual) - `F6`:**
  Ejecuta únicamente la escena que tienes abierta y editando en ese mismo instante en el editor de Godot, ignorando cuál sea la escena principal del juego.

- **Run Specific Scene (Ejecutar Escena Específica) - `Ctrl + Shift + F5`:**
  Abre un explorador de archivos en una ventana emergente para que selecciones manualmente cualquier archivo de escena (.tscn) guardado en tu carpeta de proyecto y lo ejecutes de inmediato.

![Formas de ejecución](../images/img-clase2/diapo42.png)

## Consola de depuración

Es el panel donde aparecen los mensajes de error y los `print()` que pongas en el código. Es la primera herramienta que hay que mirar cuando algo no funciona como se espera.

![Consola de depuración](../images/img-clase2/diapo50.png)

## Menu Escenas

Es el panel principal para la gestión de archivos de nivel. Desde aquí puedes crear, abrir, guardar y heredar escenas, además de importar recursos externos o cerrar las pestañas activas de tu espacio de trabajo.

![Panel de escenas](../images/img-clase2/diapo51.png)

## Menu Proyecto

Centraliza todo el control técnico de tu juego. Permite acceder a la Configuración del Proyecto (ajustes de resolución, controles de teclado, rendimiento), gestionar versiones, exportar el juego final para consolas o PC, y recargar la sesión actual.

![Proyecto](../images/img-clase2/diapo52.png)

## Menu Depurar

Es la herramienta de diagnóstico para buscar errores en tiempo real. Te permite activar la sincronización remota de escenas, hacer visibles las formas de colisión de tus objetos mientras juegas y controlar las herramientas de depuración de scripts.

![Depurar](../images/img-clase2/diapo53.png)

## Menu Editor

Controla el aspecto y comportamiento del propio programa Godot. Sirve para personalizar la interfaz, cambiar el idioma, modificar los atajos de teclado, reordenar la posición de los paneles de diseño y tomar capturas de pantalla del editor.

![Editor](../images/img-clase2/diapo54.png)
