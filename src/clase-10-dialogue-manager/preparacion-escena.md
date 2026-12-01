# Preparación de la Escena

Vamos a armar la escena base de prueba para el Dialogue Manager: tres personajes (`ChicoSprite`, `ChicaSprite`, `VillanoSprite`) y un panel con dos opciones de respuesta y el texto del diálogo. Esta escena es la que vamos a usar en los próximos pasos para probar el sistema de diálogos con decisiones.

## Primeros Pasos

1. Crear un nuevo proyecto en Godot con el nombre `DialogueManager`.
2. En la ventana de creación de escena, hacer clic en **2D Scene** (esto crea automáticamente un nodo raíz `Node2D`).
3. Renombrar el nodo como `main` (doble clic sobre el nombre del nodo, o tecla `F2`).
4. Guardar por primera vez el proyecto (`Ctrl + S`). Godot va a pedir un nombre de archivo: usamos `main.tscn`, para que coincida con el nombre del nodo.

![Creación del proyecto en Godot](../images/img-claseDialogue/01-primeros-pasos-proyecto.gif)

## Creación de los Nodos de Sprites

Dentro del nodo `main`, seleccionamos el botón de agregar nuevo nodo (atajo: `Ctrl + A`, o `Cmd + A` en macOS).

1. Una vez dentro del buscador, seleccionamos y agregamos un nuevo nodo llamado `Sprite2D`, y lo renombramos como `ChicoSprite`.
2. Repetimos este proceso (agregar `Sprite2D` y renombrarlo) dos veces más, para crear `ChicaSprite` y `VillanoSprite`.

El árbol de nodos de la escena (panel izquierdo) debe quedar así:

![Jerarquía de nodos sprites](../images/img-claseDialogue/02-jerarquia-sprites.png)

## Creación del Panel y Labels

1. Dentro del nodo `main`, seleccionamos el botón de agregar nuevo nodo (`Ctrl + A`).
2. Una vez dentro del buscador, buscamos y agregamos `Panel`.
3. Seleccionando el `Panel`, agregamos un nodo `Label` 3 veces. Luego los renombramos `LabelOpcion1`, `LabelOpcion2` y `LabelDialogo`.

`LabelOpcion1` y `LabelOpcion2` van a mostrar las dos alternativas de respuesta que el jugador puede elegir; `LabelDialogo` va a mostrar la línea de diálogo actual.

El árbol de nodos de la escena (panel izquierdo) debe quedar así:

![Jerarquía del Panel y los Labels](../images/img-claseDialogue/03-jerarquia-panel-labels.png)

## Importar los Assets

Los assets de este proyecto salen de los packs listados en [Créditos de los Assets](./importacion-csv-ejecucion.md#anexos-créditos-de-los-assets), al final de este capítulo: el pack "Científico" y el pack "Medieval" (bruja y espadachina).

1. Descargamos los packs desde esos links y armamos una carpeta `assets` con los archivos que vamos a usar: `chico_neutral.png`, `chica_normal.png` y `villano_treason.png`.
2. Dentro del explorador de archivos buscamos la carpeta del proyecto de Godot y, dentro de ella, pegamos la carpeta `assets`.

En `FileSystem` (abajo a la izquierda) de Godot debe quedar:

![Assets visibles en el FileSystem de Godot](../images/img-claseDialogue/05-assets-filesystem-godot.png)

## Asignación de Sprites

1. Seleccionamos el nodo `ChicoSprite` y, del lado derecho, en el `Inspector`, buscamos la propiedad `Texture`. Tomamos el archivo `chico_neutral.png` de nuestra carpeta `assets` y lo arrastramos hacia el campo `Texture`.
2. Repetimos el proceso para `ChicaSprite` con `chica_normal.png` y para `VillanoSprite` con `villano_treason.png`.

![Sprites con texturas asignadas en el editor](../images/img-claseDialogue/06-sprites-texturas.png)

## Formación del Escenario Main

Vamos a acomodar en pantalla los nodos: seleccionamos `Panel`, `LabelOpcion1`, `LabelOpcion2` y `LabelDialogo`, y los movemos hasta que queden así (el posicionamiento exacto queda a tu criterio; esto es solo una referencia recomendada):

![Escenario main con personajes y panel](../images/img-claseDialogue/07-escenario-main.png)

En relación con los ejes (líneas de colores):

![Ejes del escenario](../images/img-claseDialogue/08-escenario-ejes.png)
