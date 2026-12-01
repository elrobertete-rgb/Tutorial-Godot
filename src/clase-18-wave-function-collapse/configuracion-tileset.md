# Configuración del TileSet

## Crear un Nuevo TileSet

Vamos a crear el TileSet directamente como un archivo, para poder usarlo en los dos TileMaps. En el **FileSystem**, hacemos clic derecho sobre `res://` → **New Resource…**, buscamos **TileSet** y lo guardamos como `tileset_prototype.tres`.

![Menú de nuevo recurso](../images/img-claseWFC/13-nuevo-recurso-menu.png)

![Crear el recurso del tipo TileSet](../images/img-claseWFC/14-crear-recurso-tileset.png)

## Guardar el TileSet como recurso compartido

Necesitamos el TileSet como archivo `.tres` para poder asignarlo tanto a **"Ejemplo"** como a **"Destino"**.

> **Importante:** Si no lo compartimos, cada `TileMapLayer` tendría su propio TileSet por separado y el WFC no funcionaría correctamente.

**Aplicar el mismo TileSet a ambos TileMaps**

Ahora arrastramos `tileset_prototype.tres` a la propiedad **Tile Set** tanto de **"Ejemplo"** como de **"Destino"**. También en **"Destino"**, porque necesita usar exactamente el mismo TileSet que el Ejemplo.

![Arrastrar tileset_prototype.tres para asignarlo](../images/img-claseWFC/12-arrastrar-tileset-ejemplo.png)

## Configurar el Atlas

Con **"Ejemplo"** seleccionado, en el panel inferior **TileSet**, en **Tile Sources** hacemos clic en **+** → **Atlas**. Elegimos la imagen `addons/wfc/examples/assets/kenney-tiny-dungeon/tilemap_packed.png`, que viene incluida con el plugin, y cuando pregunta si queremos crear los tiles automáticamente respondemos **Yes**.

Como los dos TileMaps comparten el TileSet, esto se configura una sola vez y sirve para los dos.

![Crear una fuente de tipo Atlas](../images/img-claseWFC/16-fuentes-tile-atlas.png)

![Seleccionar el archivo tiles_Prototype.png](../images/img-claseWFC/17-seleccionar-tiles-prototype-png.png)

![Confirmar la creación automática de tiles en el atlas](../images/img-claseWFC/18-crear-tiles-automaticamente.png)

## Dibujar el mapa de Ejemplo

Ahora tenemos que dibujar el mapa de Ejemplo. Este es uno de los pasos más importantes, ya que este mapa que dibujemos es el que WFC va a analizar para aprender las reglas.

Con **"Ejemplo"** seleccionado, en el panel **TileMap** elegimos tiles y los pintamos en la escena. Para este ejemplo usaremos este mapa, pero puede ser más variado y más completo.

![Mapa de ejemplo dibujado sobre el TileMapLayer Ejemplo](../images/img-claseWFC/19-mapa-ejemplo-dibujado.png)

## Créditos de Assets

- **Tileset:** [Tiny Dungeon](https://kenney.nl/assets/tiny-dungeon), de Kenney. Viene incluido en el plugin WFC (`addons/wfc/examples/assets/kenney-tiny-dungeon/`).
- **Licencia:** [Creative Commons CC0](http://creativecommons.org/publicdomain/zero/1.0/): uso libre, incluso comercial, sin obligación de dar crédito.
