# Preparación del Proyecto en Blender

## Nota sobre la Versión y Preparación

Para seguir este tutorial sin perderte, ten en cuenta los siguientes detalles antes de empezar a trabajar:

- **Versión utilizada:** Este tutorial está realizado con Blender 4.5. Si utilizas una versión ligeramente más reciente, no te preocupes: la interfaz y los atajos de teclado que aprenderás aquí siguen funcionando exactamente igual.
- **¿Cómo obtenerlo?:** Si aún no lo tienes, puedes ir a su página oficial. Tienes dos opciones muy fáciles:
  - **Instalador tradicional:** Descargas el archivo, sigues los pasos del asistente de instalación y listo.
  - **Versión Portable (Sin instalación):** Descargas el archivo `.zip`, lo descomprimes en cualquier carpeta de tu computadora y abres el programa directamente desde ahí. Es ideal si no quieres instalar nada en tu sistema.

Una vez que tengas el programa abierto, estamos listos para empezar con la práctica.

## Limpieza del Espacio de Trabajo

El inicio de un proyecto limpio requiere vaciar la vista inicial de Blender para evitar elementos innecesarios.

> **Importante:** Asegúrate de estar en el **Object Mode** (Modo Objeto) antes de comenzar. Si estás en otro modo, puedes presionar la tecla `Tab` para cambiar a él.

- **Selección total:** Se presiona la tecla `A` para seleccionar todos los elementos presentes en la pantalla (el cubo inicial, la luz y la cámara).
- **Eliminación:** Se presiona la tecla `X` para borrar por completo los elementos seleccionados.

![Modo objeto en Blender](../images/img-claseBlender/image7.png)

## Creación de Geometría

Para comprender el viaje de un objeto 3D hacia el motor de videojuegos, no es necesario esculpir un personaje complejo desde cero.

Blender incluye figuras listas para usar que sirven como base de desarrollo. Para agilizar y hacer más amena la experiencia, vamos a utilizar un objeto nativo de Blender: el **Cubo**.

1. **Abrir el menú de creación:** Presiona la combinación de teclas `Shift + A`. Al hacerlo, se desplegará un menú flotante en la pantalla llamado `Add` (Añadir), que contiene todos los tipos de objetos disponibles.
2. **Seleccionar la geometría:** En ese menú flotante, coloca el cursor sobre la primera opción llamada `Mesh` (Malla). Esto abrirá un submenú lateral.
3. **Añadir el Cubo:** Dentro de ese submenú, haz clic en `Cube` (Cubo).

Al instante aparecerá un cubo en el centro de tu espacio de trabajo, una geometría básica y lista para ser configurada o modelada.

![Creación de un cubo en Blender](../images/img-claseBlender/image3.gif)

## Las Tres Transformaciones Básicas

Al igual que en Godot, Blender cuenta con una barra de herramientas lateral izquierda que te permite modificar tus objetos de forma totalmente visual mediante unos controladores llamados **Gizmos** (flechas y anillos de colores). Las tres herramientas principales son:

- **Mover** (icono de flechas en cruz): Al activarla, aparecen flechas de colores sobre el objeto. Arrastra la flecha Roja (Eje X), Verde (Eje Y) o Azul (Eje Z) para desplazarlo.
- **Rotar** (icono de anillos entrelazados): Muestra círculos de colores alrededor del objeto. Arrastra cualquiera de ellos para girarlo en esa dirección.
- **Escalar** (icono de cuadrado con flecha): Muestra líneas con pequeños cubos en los extremos. Arrastralos para estirar o achicar el objeto.

![Gizmos de transformación en Blender](../images/img-claseBlender/BlenderGismo.gif)

## Desajuste de escala y cómo corregirlo

Al cambiar el tamaño de un objeto en el visor de Blender mediante la tecla `S`, solo se modifica su aspecto visual. Para el motor de render y el sistema de físicas, el objeto conserva internamente sus dimensiones originales.

Este desajuste se detecta al presionar la tecla `N` para abrir el panel lateral de propiedades. En la sección `Scale`, los valores ideales de `1.0, 1.0, 1.0` se alteran por números desiguales debido al estiramiento. Exportar un archivo en este estado hacia Godot provoca fallas críticas: las colisiones físicas calculan mal los rebotes, las texturas se deforman y las animaciones muestran comportamientos erráticos.

Para corregir esto, hay que consolidar el nuevo tamaño visible como el valor real del objeto. El procedimiento es:

1. Seleccioná el objeto.
2. Presioná `Ctrl + A` para abrir el menú de transformaciones.
3. Elegí `Apply All Transforms` (o, si solo cambiaste el tamaño, `Apply Scale`).

Tras ejecutar este comando, los valores del panel de la tecla `N` regresan a `1.0, 1.0, 1.0`, garantizando que la geometría sea completamente compatible y segura para su uso en Godot.

Lo mismo aplica si rotaste un objeto: se soluciona de la misma forma, eligiendo `Apply All Transforms` o `Apply Rotation`.
