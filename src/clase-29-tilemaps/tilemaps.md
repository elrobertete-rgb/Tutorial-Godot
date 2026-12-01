# Tilemaps

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Comprender qué es un tile y un tileset.
> - Crear y pintar niveles con `TileMapLayer` en Godot.
>
> **Requisitos previos:** nociones básicas del editor 2D de Godot (ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)).

## ¿Qué es un TileMap?

Para entenderlo hacen falta tres conceptos.

**Tile.** Es una imagen pequeña, cuadrada o rectangular (también puede ser isométrica o hexagonal). Funciona como una pieza gráfica del escenario.

![Tile](../images/Imagenes-Tilemaps/image11.png)
![Tile](../images/Imagenes-Tilemaps/image12.png)

**Tileset.** Es un conjunto de tiles ordenados en una misma imagen. Combinándolos se arma un área del escenario.

![Tile](../images/Imagenes-Tilemaps/image13.png)

**TileMap.** Es la parte gráfica del escenario formada por tiles de uno o varios tilesets.

![Tile](../images/Imagenes-Tilemaps/image16.png)

## Preparar el proyecto

En este ejemplo se usa Godot 4.8 con el editor en español.

**1. Descargar los assets.** Se usan dos packs gratuitos de itch.io. En cada página tocá **Download Now** y, en la ventana que pide una donación, elegí **No thanks, just take me to the downloads**:

- [Mystic Woods](https://game-endeavor.itch.io/mystic-woods), de Game Endeavor: descargá la versión gratuita (`mystic_woods_free_2.2.zip`). Tiene los tiles de las paredes y del piso.
- [Tiny RPG Character Asset Pack](https://zerie.itch.io/tiny-rpg-character-asset-pack), de Zerie: descargá el set gratuito "Soldier&Orc". Tiene el orco que se usa como personaje.

Descomprimí los dos archivos.

**2. Crear la escena.** En el panel **Escena**, elegí **Escena 2D**. Se crea un nodo `Node2D`: renombralo `TimeLaps` con clic derecho → **Renombrar** (o F2) y guardá la escena con Ctrl + S como `res://time_laps.tscn`.

![Tile](../images/Imagenes-Tilemaps/image25.png)

![Tile](../images/Imagenes-Tilemaps/image26.png)

**3. Crear la carpeta de recursos.** En el panel **Sistema de Archivos**, hacé clic derecho sobre `res://` → **Crear Nuevo** → **Carpeta…** y llamala `recursos`.

![Tile](../images/Imagenes-Tilemaps/image27.png)

![Tile](../images/Imagenes-Tilemaps/image28.png)

Arrastrá dentro de `recursos` la carpeta `tilesets` de Mystic Woods (está dentro de `sprites`) y el archivo `Orc-Idle.png` del pack del orco. Así quedan `recursos/tilesets/walls/walls.png` y `recursos/tilesets/floors/wooden.png`, que son los que se usan en este capítulo.

**4. Pixel art nítido.** Como los tiles son de pixel art, en **Proyecto → Configuración del Proyecto → Renderizado → Texturas** cambiá **Filtro de Textura por Defecto** a **Nearest**. Si no, los tiles se ven borrosos.

## Pintar el escenario con TileMapLayer

**1. Agregar el nodo.** Seleccioná `TimeLaps` y tocá el **+** del panel **Escena**. En **Buscar** escribí `tile`.

![Tile](../images/Imagenes-Tilemaps/image30.png)

Vas a ver dos opciones: `TileMap`, que aparece tachado porque es obsoleto desde Godot 4.3, y `TileMapLayer`, que es el que se usa ahora. Cada `TileMapLayer` es una capa del escenario: el fondo, el piso, etc. Elegí `TileMapLayer` y tocá **Crear**. Queda como hijo de `TimeLaps`.

![Tile](../images/Imagenes-Tilemaps/image31.png)

![Tile](../images/Imagenes-Tilemaps/image32.png)

**2. Crear el TileSet.** Con `TileMapLayer` seleccionado, en el **Inspector** la propiedad **Tile Set** está `<vacío>`. Hacé clic en la flecha de al lado y elegí **Nuevo TileSet**.

![Tile](../images/Imagenes-Tilemaps/image33.png)

![Tile](../images/Imagenes-Tilemaps/image34.png)

Hacé clic sobre el TileSet nuevo para ver sus propiedades. **Tile Shape** queda en **Square** (cuadrado) y **Tile Size** en `16 × 16` px, que es el tamaño de los tiles de Mystic Woods.

![Tile](../images/Imagenes-Tilemaps/image35.png)

**3. Cargar el tileset.** Con `TileMapLayer` seleccionado, abajo aparece el panel **TileSet**, todavía vacío.

![Tile](../images/Imagenes-Tilemaps/image36.png)

Arrastrá `walls.png` desde el **Sistema de Archivos** a la lista **Fuentes de Tile**. Godot pregunta "¿Crear automáticamente tiles en regiones con texturas no transparentes?": respondé **Sí**. Así recorta la imagen en tiles de 16 × 16.

![Tile](../images/Imagenes-Tilemaps/image37.jpeg)

![Tile](../images/Imagenes-Tilemaps/image38.png)

**4. Pintar.** Pasá a la pestaña **TileMap** del panel inferior. Elegí un tile de la paleta, activá el lápiz (**Pintar**) y hacé clic en el visor para pintarlo. Con clic derecho se borra. Armá el escenario como quieras: un piso, paredes y algunas plataformas.

![Tile](../images/Imagenes-Tilemaps/image39.jpeg)

![Tile](../images/Imagenes-Tilemaps/image40.png)

## Agregar un personaje

**1. Crear el personaje.** Creá una escena nueva con **Otro Nodo** → `CharacterBody2D` y agregale dos hijos:

- Un `Sprite2D`: en **Texture** arrastrá `Orc-Idle.png`. La imagen tiene varios cuadros del orco uno al lado del otro; en **Animation → Hframes** poné la cantidad de cuadros (6) para que se vea uno solo.
- Un `CollisionShape2D`: en **Shape** elegí **Nuevo RectangleShape2D** y ajustá el rectángulo al cuerpo del orco.

Guardá la escena como `res://character_body_2d.tscn` (es el nombre que propone Godot).

**2. Agregarle movimiento.** Hacé clic derecho sobre `CharacterBody2D` → **Añadir Script…**. En **Plantilla**, elegí **CharacterBody2D: Basic Movement** y tocá **Crear**. Esa plantilla ya trae la gravedad, el movimiento con las flechas y el salto con la barra espaciadora.

**3. Ponerlo en el nivel.** Volvé a `time_laps.tscn` y arrastrá `character_body_2d.tscn` desde el **Sistema de Archivos** al visor, arriba del piso que pintaste. Agregale a `TimeLaps` una `Camera2D` para que la vista siga el nivel; si el escenario se ve chico, subí su **Zoom**.

**4. Probar.** Ejecutá la escena con F6. El personaje se cae y atraviesa el piso, porque los tiles todavía no tienen forma de colisión.

![Tile](../images/Imagenes-Tilemaps/image42.jpeg)

## Agregar la colisión

**1. Crear la capa física.** Seleccioná `TileMapLayer` y abrí las propiedades de su **Tile Set** en el **Inspector**. En **Physics Layers**, tocá **Añadir Elemento**. Se crea la capa `Capa de Física 0`.

![Tile](../images/Imagenes-Tilemaps/image49.png)

![Tile](../images/Imagenes-Tilemaps/image50.png)

![Tile](../images/Imagenes-Tilemaps/image51.png)

**2. Elegir la capa para pintar.** En el panel inferior **TileSet**, tocá **Pintar**. En **Propiedades de Pintura**, abrí la lista **Selecciona un editor de propiedades** y elegí **Físicas → Capa de Física 0**.

![Tile](../images/Imagenes-Tilemaps/image54.png)

![Tile](../images/Imagenes-Tilemaps/image55.png)

![Tile](../images/Imagenes-Tilemaps/image56.png)

**3. Pintar la colisión.** Hacé clic sobre cada tile de la paleta que tiene que ser sólido. La zona sombreada es la forma con la que el personaje va a chocar. Se puede ajustar moviendo sus puntos, lo que sirve para tiles que no tienen bordes rectos.

![Tile](../images/Imagenes-Tilemaps/image57.png)

Volvé a ejecutar la escena: ahora el personaje queda parado sobre el piso.

![Tile](../images/Imagenes-Tilemaps/image59.gif)

## Agregar un fondo

**1. Crear otra capa.** Seleccioná `TimeLaps` y agregale un segundo `TileMapLayer`. Renombralo `Background`.

![Tile](../images/Imagenes-Tilemaps/image60.png)

![Tile](../images/Imagenes-Tilemaps/image61.png)

**2. Pintar el fondo.** Repetí lo mismo que con la primera capa, pero con `Background` seleccionado: un **Nuevo TileSet**, y en **Fuentes de Tile** arrastrá `wooden.png` (en `recursos/tilesets/floors`). Después, en la pestaña **TileMap**, pintá todo el interior del escenario. La herramienta del rectángulo lo hace más rápido.

![Tile](../images/Imagenes-Tilemaps/image64.png)

![Tile](../images/Imagenes-Tilemaps/image65.jpeg)

**3. Ordenar las capas.** Es probable que el fondo tape todo el escenario:

![Tile](../images/Imagenes-Tilemaps/image66.jpeg)

En Godot, los nodos que están más abajo en el panel **Escena** se dibujan encima de los anteriores. Como `Background` quedó último, se dibuja sobre las paredes y el personaje. Para corregirlo, hacé clic derecho sobre `Background` → **Subir** (o Ctrl + ↑) hasta que quede primero, justo debajo de `TimeLaps`.

![Tile](../images/Imagenes-Tilemaps/image67.png)

![Tile](../images/Imagenes-Tilemaps/image68.png)

![Tile](../images/Imagenes-Tilemaps/image69.png)

![Tile](../images/Imagenes-Tilemaps/image70.jpeg)

Así queda el nivel terminado, con el fondo detrás de las paredes y del personaje:

![Tile](../images/Imagenes-Tilemaps/image71.jpeg)

## Colocar escenas con el TileMap

Hasta ahora todos los tiles salieron de una imagen. Un TileSet también puede tener tiles que son **escenas enteras**, guardadas en una **Colección de Escenas** (_Scenes Collection_). Se pintan en el mapa con el lápiz como cualquier otro tile, pero cada uno trae sus propios nodos y su código. Sirve para monedas, enemigos, cofres o pinchos. Como ejemplo, se arma una moneda que desaparece al tocarla.

**1. Crear la escena de la moneda.** Creá una escena nueva con raíz `Area2D` y llamala `Moneda`. Agregale dos hijos:

- Un `Sprite2D`: en **Texture** arrastrá `icon.svg` y en **Transform → Scale** poné `0.125`, para que mida 16 px, lo mismo que un tile. Podés usar cualquier imagen chica.
- Un `CollisionShape2D`: en **Shape** elegí **Nuevo CircleShape2D** y poné **Radius** en `8`.

Guardala como `res://moneda.tscn`, hacé clic derecho sobre `Moneda` → **Añadir Script…** y reemplazá su contenido por este código:

```gdscript
extends Area2D

func _ready() -> void:
	body_entered.connect(func(body):
		if body is CharacterBody2D:
			print("¡Moneda recogida!")
			queue_free()
	)
```

Cuando un cuerpo entra en la moneda, la lambda revisa que sea el personaje (`CharacterBody2D`): sin ese `if`, la moneda también detectaría las paredes del `TileMapLayer` y podría desaparecer apenas empieza el juego. Si es el personaje, muestra un mensaje y borra la moneda con `queue_free()`. Las lambdas se ven en el capítulo [Expresiones Lambda](../clase-27-lambda/lambda.md).

**2. Una capa para los objetos.** En `time_laps.tscn`, agregale a `TimeLaps` un tercer `TileMapLayer` llamado `Objetos` y, en el **Inspector**, creale un **Nuevo TileSet**. Se usa una capa aparte para no mezclar los objetos con las paredes.

**3. Crear la colección.** Con `Objetos` seleccionado, en el panel inferior **TileSet**:

1. Tocá el **+** de **Fuentes de Tile** y elegí **Colección de Escenas** (_Scenes Collection_).
2. En la lista de escenas de la colección, tocá **+** para crear un espacio nuevo.
3. Con ese espacio seleccionado, en **Escena** (_Scene_) cargá `moneda.tscn` con **Carga Rápida** o **Cargar**, o arrastrala desde el **Sistema de Archivos**.

**4. Pintar las monedas.** Pasá a la pestaña **TileMap**, elegí la moneda en la paleta, activá el lápiz y hacé clic en los lugares donde quieras ponerlas, por ejemplo arriba de las plataformas.

**5. Probar.** Ejecutá la escena con F6 y pasá con el personaje por encima de una moneda: desaparece y en la consola aparece `¡Moneda recogida!`. Cada moneda que pintaste es una copia propia de `moneda.tscn`.

Conviene usar escenas solo para los tiles que necesitan comportamiento propio, como un script, una animación o una señal. Para lo que es solo dibujo y colisión, como las paredes o el piso, es mejor la fuente de imagen: cada tile de escena crea una escena completa y consume más recursos.

## Créditos de Assets

- **Tiles:** "Mystic Woods", de Game Endeavor ([itch.io](https://game-endeavor.itch.io/mystic-woods)). Versión gratuita; el autor agradece el crédito, aunque no es obligatorio. Archivos usados: `walls.png` y `wooden.png`.
- **Personaje:** "Tiny RPG Character Asset Pack", de Zerie ([itch.io](https://zerie.itch.io/tiny-rpg-character-asset-pack)). Set gratuito "Soldier&Orc"; el autor permite usar los sprites en juegos. Archivo usado: `Orc-Idle.png`.
