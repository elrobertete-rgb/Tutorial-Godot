# Layers de Rendering: Juego Demo

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Comprender las Render Layers y en qué se diferencian de las Collision Layers.
> - Implementar el script del jugador con cambio de capas.
> - Programar el comportamiento de la moneda y el enemigo.
>
> **Requisitos previos:** nociones básicas de física 2D en Godot (ver [Física y colisiones](../clase-34-sistema-nodos/fisica-colisiones.md)).

En este capítulo armamos el juego de ejemplo que también usa el siguiente, [Layers de Colisiones](../clase-12-layers-colisiones/introduccion-colisiones.md): un juego de plataformas donde el jugador cambia entre azul, verde, rojo y violeta, y solo choca con las plataformas de su color. Las plataformas de los otros colores se siguen viendo, pero oscurecidas. El objetivo es juntar monedas y avanzar usando el cambio de color, esquivando a los enemigos: si uno te toca, el nivel se reinicia.

![Juego Terminado](../images/imagenes-layers-colisiones-rendering/JuegoTerminado.gif)

## ¿Qué es una Render Layer?

Así como las Collision Layers deciden **con qué choca** cada objeto, las Render Layers (en Godot, **Visibility Layers**) deciden **qué se dibuja**. Son dos sistemas independientes: cambiar una no afecta a la otra.

- Cada nodo visual (`Sprite2D`, `TileMapLayer`, `Label`, etc.) tiene una propiedad `visibility_layer` que indica en qué capas de dibujo está. Por defecto, en la capa 1.
- El `Viewport` (la ventana del juego) solo dibuja los nodos cuyas capas estén incluidas en su `canvas_cull_mask`. Por defecto incluye todas, por eso normalmente se ve todo.

Para configurarlas, seleccioná el nodo y en el **Inspector** andá a **Visibility → Visibility Layer**. Igual que con las de física, podés ponerles nombre en **Project Settings → General → Layer Names → 2D Render**. En el demo se usan así:

| Render Layer | Uso                              |
| ------------ | -------------------------------- |
| 1            | Plataformas azules               |
| 2            | Plataformas verdes               |
| 3            | Plataformas rojas                |
| 4            | Plataformas violetas             |
| 5            | Común (jugador, siempre visible) |

**Un detalle importante del demo:** el efecto de oscurecer las plataformas de otro color **no** se hace con Render Layers, sino cambiando su color con `modulate`. Las Render Layers sirven para **ocultar** cosas por completo. Por ejemplo, para mostrar solo las plataformas azules y lo común:

```gdscript
get_viewport().canvas_cull_mask = VISUAL_COMMON | VISUAL_BLUE
```

Si lo probás, tené en cuenta que un nodo **no hereda** la capa de su padre: todo lo que tenga que verse siempre (el sprite del jugador, el texto de los puntos, las monedas, el enemigo) tiene que estar también en la capa _Común_.

## Cómo Está Armada la Escena

Los scripts buscan nodos por su nombre y su ruta, así que los nombres marcados como **obligatorio** tienen que ser exactamente estos:

```text
Main (Node2D)                       # nombre de ejemplo
|--- World (Node2D)                 # obligatorio
|   |--- TileMapLayer_Blue          # obligatorio
|   |--- TileMapLayer_Green         # obligatorio
|   |--- TileMapLayer_Red           # obligatorio
|   |--- TileMapLayer_Purple        # obligatorio
|--- Slime (CharacterBody2D)        # obligatorio — el jugador
|   |--- AnimatedSprite2D           # obligatorio
|   |--- CollisionShape2D
|   |--- Camera2D                   # obligatorio
|       |--- Label_Puntos (Label)   # obligatorio
|--- Coins (Node2D)                 # nombre de ejemplo — contenedor de monedas
|   |--- Coin (Area2D)              # una por moneda
|       |--- Sprite2D
|       |--- CollisionShape2D       # obligatorio
|--- Enemy (CharacterBody2D)        # nombre de ejemplo
    |--- AnimatedSprite2D           # obligatorio
    |--- CollisionShape2D
    |--- Area2D                     # obligatorio — detecta al jugador
    |   |--- CollisionShape2D
    |--- RayCast2D_Left             # obligatorio
    |--- RayCast2D_Right            # obligatorio
```

Las monedas tienen que estar dentro de un nodo contenedor (acá `Coins`), porque su script encuentra al jugador subiendo dos niveles: `../../Slime`.

![Vista Arbol de Nodos](../images/imagenes-layers-colisiones-rendering/image1.png)

## Armado de la Escena

En esta página armamos la escena principal y las plataformas. El jugador, las monedas y el enemigo se arman en las páginas siguientes, justo antes de su script.

Cada objeto con física tiene una **Layer** (en qué capa está) y una **Mask** (qué capas detecta o con cuáles choca); cómo funcionan en detalle se ve en el capítulo siguiente.

> **Importante:** todo `CharacterBody2D`, `StaticBody2D` o `Area2D` nuevo viene con la **Layer 1** y la **Mask 1** marcadas, y en este juego la capa 1 es _Azul_. Cada vez que crees uno, desmarcalas y dejá solo las capas que indican los pasos. Si no, el objeto va a chocar con las plataformas azules.

**1. Assets.** Descargá el pack gratuito indicado en [Créditos de Assets](#créditos-de-assets), descomprimilo y copiá estos 10 archivos a una carpeta `assets` de tu proyecto (arrastrándolos al dock FileSystem):

- De `Sprites/Tiles/Default/`: `block_blue.png`, `block_green.png`, `block_red.png`, `terrain_purple_block.png`, `coin_gold.png`.
- De `Sprites/Characters/Default/`: `character_beige_idle.png`, `character_beige_walk_a.png`, `character_beige_walk_b.png`.
- De `Sprites/Enemies/Default/`: `slime_fire_walk_a.png`, `slime_fire_walk_b.png`.

**2. Escena principal.** Creá una escena nueva con **2D Scene**, renombrá la raíz a `Main` y guardala como `res://Main.tscn`. Ponele nombre a las capas de física: en **Project → Project Settings → General → Layer Names → 2D Physics**, escribí Layer 1 a 7: Azul, Verde, Rojo, Violeta, Jugador, Monedas, Enemigos.

**3. El TileSet (los bloques que vamos a usar).**

1. Agregá un `Node2D` hijo de `Main` llamado `World`, y dentro un `TileMapLayer` llamado `TileMapLayer_Blue`.
2. Con `TileMapLayer_Blue` seleccionado, en el Inspector buscá **Tile Set**, elegí **New TileSet** y hacé clic sobre el recurso creado para desplegarlo. Configurá:
   - **Tile Size:** `64 × 64` (los bloques del pack miden 64 px).
   - **Physics Layers:** hacé clic en **Add Element** 4 veces. Se crean los elementos 0, 1, 2 y 3. En cada uno, desmarcá todo en **Collision Mask** y en **Collision Layer** dejá marcada solo esta capa:

     | Elemento | Collision Layer |
     | -------- | --------------- |
     | 0        | 1 (Azul)        |
     | 1        | 2 (Verde)       |
     | 2        | 3 (Rojo)        |
     | 3        | 4 (Violeta)     |

3. Abajo se abre el panel **TileSet**. Arrastrá desde el dock FileSystem a su lista de la izquierda los 4 bloques: `block_blue.png`, `block_green.png`, `block_red.png` y `terrain_purple_block.png`. Cada vez que pregunte si querés crear los tiles automáticamente, respondé **Yes**. Al terminar, la lista muestra las 4 imágenes.
4. Ahora le damos a cada bloque su colisión, **cada uno en su propia Physics Layer**. Para el bloque azul:
   1. En la lista de la izquierda, hacé clic en `block_blue`.
   2. Arriba del panel, elegí el modo **Select**.
   3. Hacé clic sobre el bloque en la vista de la derecha.
   4. En la columna del medio aparecen sus propiedades: desplegá **Physics → Physics Layer 0**.
   5. Pasá el mouse sobre el cuadro de edición de forma que aparece y presioná `F`. Tiene que aparecer un rectángulo que cubre todo el bloque.

   Repetí lo mismo con los otros tres, cambiando la Physics Layer: `block_green` → **Physics Layer 1**, `block_red` → **Physics Layer 2**, `terrain_purple_block` → **Physics Layer 3**. Cada bloque tiene que tener forma **solo** en su Physics Layer.

   ![Physics Layer](../images/imagenes-layers-colisiones-rendering/TileMapSelect.gif)

5. En el Inspector de `TileMapLayer_Blue`, en **Visibility → Visibility Layer**, dejá marcada solo la 1.

**4. Las cuatro capas de plataformas.** **Antes de pintar nada**, seleccioná `TileMapLayer_Blue` y duplicalo 3 veces con `Ctrl+D`; si ya hubieras pintado, se copiarían también los bloques. Renombrá las copias (`F2`) y poné su **Visibility Layer**:

| Nodo                  | Visibility Layer |
| --------------------- | ---------------- |
| `TileMapLayer_Green`  | solo la 2        |
| `TileMapLayer_Red`    | solo la 3        |
| `TileMapLayer_Purple` | solo la 4        |

Las cuatro capas comparten el mismo TileSet, así que no hay que configurarlo de nuevo.

**5. Dibujar el nivel, cada color se pinta en su propia capa.** Si pintás todo en una sola, los choques funcionan igual, pero el script no puede iluminar y oscurecer cada color por separado.

| Capa                  | Qué pintar                                                                      |
| --------------------- | ------------------------------------------------------------------------------- |
| `TileMapLayer_Blue`   | los 8 bloques azules del piso                                                   |
| `TileMapLayer_Green`  | los 6 bloques verdes del piso                                                   |
| `TileMapLayer_Red`    | los 8 bloques rojos del piso y las 2 paredes (sobre el primer y el último rojo) |
| `TileMapLayer_Purple` | nada (es opcional, para practicar)                                              |

Para pintar cada capa:

1. En el panel Scene, seleccioná la capa (por ejemplo, `TileMapLayer_Blue`).
2. Abajo se abre el panel **TileMap**. En su pestaña **Tiles**, hacé clic en la lista de la izquierda en la imagen **del color de esa capa** (para `TileMapLayer_Blue`, `block_blue`) y después en el bloque de la derecha.
3. Pintá con **clic izquierdo** en la vista 2D. Con **clic derecho** se borra.

![TileMap Pintar](../images/imagenes-layers-colisiones-rendering/TileMapPintar.gif)

**Comprobá que quedó bien:** al seleccionar una capa, el editor oscurece las demás. Seleccioná `TileMapLayer_Green`: solo los 6 bloques verdes tienen que verse brillantes. Hacé lo mismo con la azul y la roja. Si un bloque se ve brillante en la capa equivocada, borralo con clic derecho y pintalo en la capa correcta.

**6. Ejecutar.** Cuando termines de asignar los scripts de las páginas siguientes, andá a **Project → Project Settings → Application → Run**, poné `res://Main.tscn` como **Main Scene** y presioná `F5`.

## Créditos de Assets

- **Pack:** [New Platformer Pack](https://kenney.nl/assets/new-platformer-pack)
- **Autor:** Kenney ([kenney.nl](https://kenney.nl))

- **Archivos usados:** `block_blue.png`, `block_green.png`, `block_red.png`, `terrain_purple_block.png`, `coin_gold.png`, `character_beige_idle.png`, `character_beige_walk_a.png`, `character_beige_walk_b.png`, `slime_fire_walk_a.png` y `slime_fire_walk_b.png`.
