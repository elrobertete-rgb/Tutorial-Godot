# Tutorial de Movimiento en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Implementar Coyote Time y Jump Buffering para un control más tolerante.
> - Configurar una altura de salto variable.
> - Ajustar la aceleración y desaceleración del movimiento.
> - Exponer parámetros al editor con `@export`.
>
> **Requisitos previos:** manejo básico de GDScript (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y de un `CharacterBody2D` (ver [Física y colisiones](../clase-34-sistema-nodos/fisica-colisiones.md)).

El movimiento del personaje es uno de los aspectos más importantes en el desarrollo de un videojuego, ya que influye directamente en la experiencia y la sensación de control del jugador.

En Godot, este comportamiento puede mejorarse mediante distintas técnicas que hacen que los controles sean más precisos y naturales.

En este capítulo vamos a ver cómo implementar **Coyote Time**, **Jump Buffering**, **altura de salto variable**, **aceleración/desaceleración** y el **ajuste de parámetros desde el editor**, logrando un movimiento más fluido y responsivo, similar al de juegos de plataformas como Celeste, Hollow Knight o Mario.

![Movimiento en Hollow Knight](../images/img-claseMovimientoGodot/introduccion-movimiento.gif)

## Preparar el Proyecto

**1. Assets.** Descargá el pack gratuito indicado en [Créditos de Assets](#créditos-de-assets) y descomprimilo. Arrastrá `sprites/knight.png` y `sprites/world_tileset.png` a una carpeta `assets` en el dock FileSystem.

Como son sprites de pixel art, en **Project → Project Settings → Rendering → Textures** cambiá **Default Texture Filter** a **Nearest**. Si no, se ven borrosos.

**2. Controles.** En **Project → Project Settings → Input Map**, creá estas acciones: escribí el nombre en **Add New Action**, hacé clic en **Add** y, con el **+** de cada una, asignale una tecla. Los nombres tienen que ser exactos:

![Input Map](../images/img-claseMovimientoGodot/32-input-maps.png)

**3. El nivel.**

1. Creá una escena con **2D Scene**, renombrá la raíz a `Main` y guardala como `res://Main.tscn`.
2. Agregale un hijo `TileMapLayer`. En el Inspector, en **Tile Set**, elegí **New TileSet** y hacé clic sobre el recurso para desplegarlo. **Tile Size** ya viene en `16 × 16`, que es el tamaño de los bloques del pack. En **Physics Layers**, hacé clic en **Add Element**.
3. En el panel **TileSet** de abajo, arrastrá `world_tileset.png` a la lista de la izquierda y, cuando pregunte si querés crear los tiles automáticamente, respondé **Yes**.
4. Para que los bloques tengan colisión: arriba del panel elegí **Paint** y, en el desplegable, **Physics Layer 0**. Pasá el mouse sobre el cuadro de edición de forma y presioná `F`: aparece un cuadrado del tamaño de un bloque. Después hacé clic sobre los bloques de pasto y tierra que vayas a usar.
5. Abrí el panel **TileMap**, elegí un bloque y pintá el nivel con clic izquierdo (clic derecho borra), dejando un hueco de 3 bloques para probar Coyote Time y el escalon de 2 bloques para probar el salto

**4. El jugador.** Agregá a `Main` un `CharacterBody2D` llamado `Player`, ubicado arriba del piso, y agregale estos hijos (con `Player` seleccionado):

![Player Hijos](../images/img-claseMovimientoGodot/31-arbol-mov-basico.png)

- **`AnimatedSprite2D`:** en **Sprite Frames** elegí **New SpriteFrames** y hacé clic sobre el recurso. En el panel **SpriteFrames**, usá el botón **Add frames from a Sprite Sheet**, elegí `knight.png`, poné **Horizontal** `8` y **Vertical** `8`, seleccioná los 4 primeros cuadros de la fila de arriba y agregalos. Activá **Autoplay on Load**.
- **`CollisionShape2D`:** **New RectangleShape2D** con **Size** `(10, 16)` y **Position** `(0, 4)`, para que la forma cubra el cuerpo del caballero.
- **`Camera2D`:** **Zoom** `(4, 4)`. Los bloques son chicos y sin zoom se verían diminutos.

**5. Escena principal.** En **Project → Project Settings → Application → Run**, poné `res://Main.tscn` como **Main Scene**.

## Movimiento Básico

El movimiento básico del personaje en un juego de plataformas consiste en la modificación de la velocidad horizontal según el input del jugador, la aplicación de impulso vertical cuando el personaje salta, y la aplicación de la gravedad constantemente cuando el personaje no está en el suelo.

![Demo de movimiento básico](../images/img-claseMovimientoGodot/02-demo-movimiento-basico.gif)

Seleccioná `Player`, creá un script nuevo (**Attach Script**) y reemplazá su contenido por este código. Después presioná `F5` para probarlo.

```gdscript
extends CharacterBody2D

var SPEED = 150.0
var JUMP_VELOCITY = -300.0

func _physics_process(delta: float) -> void:
    if not is_on_floor():
        velocity += get_gravity() * delta

    if Input.is_action_just_pressed("jump") and is_on_floor():
        velocity.y = JUMP_VELOCITY

    var direction := Input.get_axis("move_left", "move_right")

    if direction:
        velocity.x = direction * SPEED
    else:
        velocity.x = move_toward(velocity.x, 0, SPEED)

    move_and_slide()
```

- **`SPEED` y `JUMP_VELOCITY`:** la velocidad horizontal y la fuerza del salto. `JUMP_VELOCITY` es negativo porque en Godot el eje `y` crece hacia abajo. Con `-300`, el personaje sube unos 46 px, casi 3 bloques: alcanza para subir el escalón.
- **Gravedad:** mientras el jugador no está en el piso, se le suma `get_gravity()` a la velocidad.
- **Salto:** si se presiona `jump` y el jugador está en el piso, la velocidad vertical pasa a `JUMP_VELOCITY`.
- **`Input.get_axis()`:** devuelve la dirección horizontal: `-1` a la izquierda, `1` a la derecha y `0` si no se mueve. Si hay dirección, se multiplica por `SPEED`. Si no, `move_toward()` lleva la velocidad a 0; como usa `SPEED` como paso, el personaje frena casi de golpe. En [Aceleración y Desaceleración](aceleracion-desaceleracion.md) lo vamos a hacer gradual.

## Créditos de Assets

- **Pack:** [Brackeys Platformer Bundle](https://brackeysgames.itch.io/brackeys-platformer-bundle) (gratis: después de **Download Now**, elegí **No thanks, just take me to the downloads**).
- **Autores:** recopilado por Brackeys. `knight.png` es de [analogStudios\_](https://analogstudios.itch.io/camelot) y `world_tileset.png` de [RottingPixels](https://rottingpixels.itch.io/four-seasons-platformer-tileset-16x16free).
- **Licencia:** [Creative Commons CC0](http://creativecommons.org/publicdomain/zero/1.0/): uso libre, incluso comercial, sin obligación de dar crédito.
- **Archivos usados:** `sprites/knight.png` y `sprites/world_tileset.png`.
