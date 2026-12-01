# Creación del Suelo y Material Base

## Creación del Suelo

Asegúrate de estar en **Object Mode** (Modo Objeto) y haz clic izquierdo para seleccionar el cubo por defecto.

1. **Selecciona el cubo:** Haz clic izquierdo sobre el cubo que viene por defecto en el centro de la escena.
2. **Renombra el objeto:** En el panel de la derecha (`Outliner`), haz doble clic sobre la palabra `Cube`, escribe `Suelo` y presiona `Enter` para identificarlo fácilmente.
3. **Abrir el menú de transformación:** Con el cubo seleccionado, presiona la tecla `N` en tu teclado. Esto abrirá el menú lateral de propiedades en el lado derecho de la vista 3D. Asegúrate de estar en la pestaña `Item`.
4. **Configurar la escala:** En la sección `Scale` (Escala), cambia los valores introduciendo `25` en X, `10` en Y y `0.5` en Z. Luego presiona `Enter`.
5. **Aplicar la escala:** Finalmente, presiona `Ctrl + A` y selecciona `Scale` (o `All Transforms`) para que la escala actual se convierta en el nuevo valor de fábrica (`1.0`).

![BlenderSuelo](../images/img-claseBlender/image12.png)

## Asignación de un Material Base

Antes de realizar la exportación del objeto, es una buena práctica técnica definir una ranura de material dentro de Blender. Aunque el motor de videojuegos puede generar un material genérico automático al importar un archivo sin material, la asignación previa permite mantener el orden en el proyecto.

El proceso para preparar esta ranura consiste en los siguientes pasos:

1. **Pestaña de propiedades:** Se ingresa al menú `Material Properties`, identificado con el ícono de una esfera roja texturizada en el panel derecho.
2. **Creación y nomenclatura:** Se selecciona la opción `New` y se asigna un nombre descriptivo al material (por ejemplo, `Mat_Suelo`).
3. **Configuración del color:** El color se mantiene en el blanco base por defecto. No es necesario aplicar texturas ni configuraciones visuales avanzadas en esta etapa.

El objetivo de esta acción es puramente organizativo.
![Suelo GIF](../images/img-claseBlender/image6.gif)
