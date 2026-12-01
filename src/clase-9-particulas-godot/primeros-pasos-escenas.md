# Primeros Pasos y Creación de Escenas

Vamos a armar la escena base para este capítulo: una bruja animada y un caldero con tres variantes de color, que en los próximos pasos vamos a usar como base para agregar efectos de partículas (por ejemplo, el vapor o las burbujas del caldero).

## Primeros Pasos

1. Crear un nuevo proyecto en Godot con el nombre `Particles`.
2. En la ventana de creación de escena, hacer clic en **2D Scene** (esto crea automáticamente un nodo raíz `Node2D`).
3. Renombrar el nodo como `main` (doble clic sobre el nombre, o tecla `F2`).
4. Guardar por primera vez el proyecto (`Ctrl + S`). Godot va a pedir un nombre de archivo: usamos `main.tscn`.

![Configuración inicial del proyecto en Godot](../images/img-claseParticulasGodot/primeros-pasos-proyecto.gif)

## Creación de la Bruja (Witch)

1. Creamos una nueva escena presionando en el menú de arriba `Scene --> New Scene`.
2. En la ventana de creación de escena, hacemos clic en `2D Scene` (esto crea automáticamente un nodo raíz `Node2D`).
3. Renombramos ese nodo como `Witch` (doble clic sobre el nombre, `F2`, o clic derecho → `Rename`).
4. Agregamos un nodo `AnimatedSprite2D` como hijo.
5. Seleccionamos el nodo `AnimatedSprite2D`. Del lado derecho de la pantalla, en el Inspector, buscamos la propiedad `Sprite Frames` y hacemos clic en el desplegable para crear un nuevo recurso `SpriteFrames`.

## Importar los Assets

Los assets de este proyecto salen de los packs listados en [Créditos de los Assets](./resultado-conclusiones.md#créditos-de-los-assets), al final de esta clase: la spritesheet animada de la bruja, y la imagen del caldero verde (con las otras dos variantes de color).

1. Descargamos los packs desde esos links y armamos una carpeta `assets` con los archivos que vamos a usar: `spritesheet.png` (bruja) y `GreenCauldron.png`, `RedCauldron.png`, `BlueCauldron.png` (calderos).
2. Dentro del buscador de archivos, buscamos la carpeta del proyecto de Godot y pegamos ahí la carpeta `assets`.

## Animación de la Bruja

1. Volvemos al nodo `AnimatedSprite2D` y abrimos el panel `SpriteFrames` (aparece debajo, en el centro de la pantalla). Ahí oprimimos el botón `Add frames from a Sprite Sheet`.
2. Buscamos la imagen `spritesheet.png` dentro de la carpeta `assets` que ya copiamos, y la agregamos.
3. Configuramos el campo horizontal al valor `4` y el vertical a `5` (el campo `Size` muestra `512px` en ambos).
4. Seleccionamos los cuadros 6 al 11, contando de izquierda a derecha y de arriba hacia abajo.
5. Oprimimos el botón para agregar los frames seleccionados, y activamos la opción `Autoplay on Load` para que la animación arranque sola.

![Animación del sprite en el editor](../images/img-claseParticulasGodot/primer-sprite-animado.gif)

## Creación del Caldero

1. Creamos una nueva escena presionando en el menú de arriba Scene --> New Scene.
2. Seleccionamos el `Node2D` y hacemos clic derecho sobre este, seleccionando `Rename` y lo renombramos como `Cauldron`.
3. Oprimimos el nodo `Cauldron`, buscamos el `+` de arriba a la izquierda y lo oprimimos (o utilizamos el atajo `Ctrl + A`), luego buscamos el nodo `Sprite2D`.
4. Repetimos dos veces más este proceso, seleccionando el mismo tipo de nodo. Vamos a tener 3 nodos `Sprite2D` como hijos de `Cauldron`.
5. Oprimimos el botón `Rename` dentro de cada nodo debajo del nodo `Cauldron` (clic derecho sobre el nodo → `Rename`) y renombramos los nodos de la siguiente forma: `CauldronVerde`, `CauldronRojo` y `CauldronAzul`.

![Jerarquía de nodos dentro de Cauldron](../images/img-claseParticulasGodot/jerarquia-calderones.png)

6. Seleccionamos el nodo `CauldronVerde` y visualizamos del lado derecho, en el Inspector, la propiedad `Texture`. Tomamos el archivo `GreenCauldron.png` de nuestra carpeta `assets` y lo arrastramos hacia el campo `Texture`. Como la imagen puede ser más grande de lo que necesitamos, usamos `Transform` → `Scale` para ajustar el tamaño del sprite (en la imagen de referencia se usó `Scale X = 0.049` y `Scale Y = 0.052`).

![Texturas](../images/img-claseParticulasGodot/texturas-calderon.png)

7. Repetimos el proceso con el resto de los calderos, respetando los colores: `RedCauldron.png` para `CauldronRojo` y `BlueCauldron.png` para `CauldronAzul`.
8. Ocultamos `CauldronRojo` y `CauldronAzul` haciendo clic en el símbolo del ojo a la derecha de cada nodo, dejando visible solamente `CauldronVerde` por ahora.

**Antes y después**

<div class="imagenes-dobles">
  <img src="../images/img-claseParticulasGodot/calderos-sin-ocultar-nodos.png" alt="Calderos sin ocultar nodos">
  <img src="../images/img-claseParticulasGodot/calderos-ocultar-nodos.png" alt="Calderos con nodos ocultos">
</div>

## Escena Main: Composición

1. Arrastramos las escenas `Witch.tscn` y `Cauldron.tscn` como hijos del nodo `main`.
2. Posicionamos ambas escenas por encima del eje horizontal rojo del editor 2D, para que los personajes queden apoyados sobre el "piso" de la escena.
   ![Eje](../images/img-claseParticulasGodot/escena-main-camara.gif)
3. Ahora agregamos un nodo llamado `Camera2D` y arrastramos el punto rojo hacia el costado, para que quede en medio de la bruja y el caldero.
   ![Cámara](../images/img-claseParticulasGodot/camara.png)
4. Oprimimos el botón ▶ (Play) que se encuentra arriba a la derecha de la pantalla para ejecutar el proyecto.
5. Como todavía no definimos una escena principal, Godot va a preguntar cuál usar: elegimos `Select Current` para que se ejecute la escena `main` que tenemos abierta.

**Imagen ilustrativa de cómo debería visualizarse**

![Visualización de la escena main completa](../images/img-claseParticulasGodot/escena-main-visualizacion.png)
