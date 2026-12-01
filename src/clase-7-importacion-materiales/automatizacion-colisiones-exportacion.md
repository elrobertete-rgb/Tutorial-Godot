# Automatización de Colisiones y Exportación

## Automatización de Colisiones (Sufijos)

Godot es capaz de leer los nombres que traen los objetos desde Blender y, según cómo terminen, crear componentes automáticos. Para que nuestro suelo sea sólido en Godot, usaremos el sufijo `-col`.

**En Blender:**

1. Ve al panel de la derecha (`Outliner`).
2. Haz doble clic sobre el nombre de tu piso y cámbialo a: `Suelo-col`.

**¿Qué hace esto en Godot?** Al importar el archivo `.glb`, Godot detectará la terminación `-col` y automáticamente creará dos cosas por ti sin que tengas que programar nada:

- Un nodo `StaticBody3D` (un cuerpo físico estático).
- Un `CollisionShape3D` (la caja de colisión invisible que se adapta al tamaño exacto del objeto).

`-col` es uno de varios sufijos que Godot reconoce al importar desde Blender; en este capítulo solo vamos a usar este, pero existen otros para casos más específicos (por ejemplo, para colisiones de tipo trigger o para excluir un objeto de la navegación).

## Exportación

Una vez que nuestros objetos están listos, es momento de sacarlos de Blender para llevarlos a Godot. El formato estándar de la industria que utilizaremos es **glTF 2.0**.

**El paso a paso:**

1. Selecciona el objeto creado.
2. Ve al menú superior izquierdo y haz clic en `File` (Archivo).
3. Desplaza el cursor hasta `Export` (Exportar).
4. En la lista desplegable, selecciona la opción `glTF 2.0 (.glb/.gltf)`.

Al seleccionar esa opción se abrirá una ventana nueva con muchas opciones técnicas. Antes de tocar cualquier botón, debemos entender qué formato elegir.

## .gltf vs .glb

En la esquina superior derecha del menú de exportación verás un parámetro llamado `Format` (Formato). Al desplegarlo, notarás que las opciones principales son `.glb` y `.gltf`. Aunque suenan casi igual, guardan la información de forma muy distinta:

- **`.glb` (glTF Binary) — El Recomendado:** Almacena la geometría, los materiales básicos y las animaciones en un solo archivo único. Es limpio, sumamente ordenado y es el estándar ideal para exportar objetos individuales hacia Godot.
- **`.gltf` (glTF Separate):** Genera un archivo de texto (basado en código JSON) que viene acompañado de una carpeta llena de archivos adicionales (`.bin` y texturas sueltas). Es útil si necesitas editar el código a mano, pero es mucho más caótico para organizar en tu proyecto.

## Configuraciones de Exportación

Con el formato `.glb` seleccionado, ajusta el panel derecho antes del clic final:

- **Activar** `Selected Objects` (pestaña `Include`). Exporta solo los objetos seleccionados.
- **Desactivar** `Animation` (pestaña `Animation`) para optimizar. Al ser un escenario estático, desmarcar esta opción quita datos innecesarios y reduce drásticamente el peso del archivo.
- **Dejar activo** `+Y Up` (pestaña `Transform`) para conversión de ejes. Blender usa el eje Z hacia arriba, pero Godot usa el Y. Esta casilla adapta las coordenadas automáticamente para que los objetos no aparezcan acostados en el motor.

Elige tu carpeta de proyecto en Godot, dale un nombre y haz clic en `Export glTF 2.0`.

![Exportacion Blender](../images/img-claseBlender/image13.png)
