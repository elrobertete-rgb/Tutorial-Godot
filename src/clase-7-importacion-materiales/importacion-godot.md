# Importación en Godot

## Importación

Sigue estos pasos en Godot:

1. **Organiza tu proyecto:** En el panel `FileSystem` (abajo a la izquierda), haz clic derecho y crea una nueva carpeta llamada `models`.
2. **Importa el archivo:** Abre el explorador de archivos de tu computadora, busca el archivo `.glb` que exportaste desde Blender y arrástralo dentro de la carpeta que acabas de crear en Godot. El motor lo procesará automáticamente en segundos.

3. **Prepara la escena:** Crea una nueva escena en Godot y elegí `3D Scene` en el diálogo de nueva escena — esto crea automáticamente un nodo raíz de tipo `Node3D`, listo para contener objetos 3D.
4. **Coloca tus objetos:** Arrastra tu archivo `.glb` desde el `FileSystem` hacia la ventana del `Viewport` (el escenario 3D), o soltalo directamente como hijo del nodo raíz en el árbol de escenas. Ahora vas a poder ver tu objeto suelo en el espacio tridimensional.

![Importacion Arrastre](../images/img-claseBlender/ImportacionGodot.gif)

## Ajustes Avanzados de Importación

Antes de seguir, es útil revisar cómo Godot interpretó el archivo. Hacé doble clic en tu archivo `.glb` dentro del panel `FileSystem`. Se abrirá una ventana emergente con opciones para automatizar tu flujo de trabajo.

**Opciones clave de configuración:**

- **Root Type (Cambiar Nodo Padre):** Permite cambiar el tipo de nodo raíz del objeto importado. Por ejemplo, si en el futuro importás un personaje en vez de un objeto estático, podrías cambiarlo a `CharacterBody3D` para que ya venga listo con sus físicas de movimiento. Para nuestro suelo no hace falta tocar esta opción.
- **Use Name Suffix (Sufijos de Nombre):** Si se desactiva, Godot ignorará los sufijos de Blender (como `-col`), por lo que no generará automáticamente los nodos de colisión (`StaticBody3D`). Para que nuestro suelo tenga colisión, esta opción debe quedar **activada**.
- **Generate LODs (Niveles de Detalle):** Si se activa, crea versiones de menor calidad para optimizar el juego cuando el jugador está lejos. Si se desactiva, el motor renderiza siempre el modelo completo.
- **Skip Import por nodo (Omitir Elementos):** Al seleccionar un nodo específico en el árbol de la izquierda (por ejemplo, una luz o cámara de prueba que trajiste sin querer desde Blender), el panel de la derecha muestra una acción para ese nodo con opciones como `Import`, `Import as Placeholder` y `Skip Import`. Elegir `Skip Import` hace que Godot ignore ese nodo puntual y no lo importe, sin afectar al resto de la escena.

> **Regla de oro:** Cualquier cambio que hagas en esta ventana requiere que hagas clic en el botón `Reimport` (Reimportar) para que se aplique en tu proyecto.

## Revisando el resultado: Editable Children

Si intentás hacer clic sobre el suelo o el muro en el árbol de escenas, notarás que actúan como un único bloque cerrado, sin mostrar sus nodos internos. Vamos a inspeccionarlo a fondo:

1. **Activar Editable Children:** Hacé clic derecho sobre el objeto importado en tu árbol de escenas y seleccioná la opción `Editable Children` (Hijos Editables). Esto desglosa el archivo y te deja ver sus componentes internos.

2. **La magia de los sufijos:** Al desplegar el árbol, vas a ver que Godot interpretó el sufijo `-col` (el que le pusimos al objeto en Blender) y generó automáticamente los nodos `StaticBody3D` y `CollisionShape3D` para el suelo, tal como vimos en la sección de automatización de colisiones.

![Editable children](../images/img-claseBlender/image14.png)
