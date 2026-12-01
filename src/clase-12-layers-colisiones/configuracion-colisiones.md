# Configuración de Layers de Colisiones

## Ponerles Nombre a las Layers

Godot tiene 32 capas de física numeradas. Ponerles nombre no cambia cómo funcionan, pero hace mucho más fácil saber cuál es cuál:

1. Abrí **Project → Project Settings**.
2. En la pestaña **General**, buscá en el panel izquierdo **Layer Names → 2D Physics**.
3. Escribí el nombre de cada capa que usa el juego:

| Layer | Nombre   |
| ----- | -------- |
| 1     | Azul     |
| 2     | Verde    |
| 3     | Rojo     |
| 4     | Violeta  |
| 5     | Jugador  |
| 6     | Monedas  |
| 7     | Enemigos |

4. Cerrá la ventana con **Close**. Los cambios se guardan solos.

## Asignar Layer y Mask a un Objeto

Seleccioná cualquier nodo de física (`StaticBody2D`, `CharacterBody2D`, `Area2D`) y, en el **Inspector**, desplegá la sección **Collision**. Ahí hay dos grillas de casillas numeradas:

- **Layer:** marcá las capas a las que pertenece el objeto.
- **Mask:** marcá las capas que tiene que detectar.

Si pasás el mouse sobre una casilla, aparece el nombre que le pusiste a esa capa. Por ejemplo, para que la moneda solo detecte al jugador: en su **Mask** dejá marcada únicamente la casilla 5 (_Jugador_).

![Collision](../images/imagenes-layers-colisiones-rendering/image2.png)

**En las plataformas del juego** (nodos `TileMapLayer`) la capa no se configura en el nodo, sino en su **TileSet**: seleccioná el `TileMapLayer`, abrí el recurso **Tile Set** en el Inspector y, en **Physics Layers**, elegí su **Collision Layer**.

## Cambiar Layers por Código

La Layer y la Mask también se pueden cambiar mientras el juego corre. Es lo que hace el jugador del demo cada vez que cambia de color.

La forma más fácil de leer es con `set_collision_mask_value()` (o `set_collision_layer_value()`), indicando el número de capa y si se activa o no:

```gdscript
set_collision_mask_value(2, true)
set_collision_mask_value(1, false)
```

- **`set_collision_mask_value(2, true)`:** activa la capa 2 en la Mask.
- **`set_collision_mask_value(1, false)`:** desactiva la capa 1.

La otra forma es asignar el valor completo de una vez. Cada capa funciona como un interruptor, y la **capa N** se escribe `1 << (N - 1)`:

```gdscript
collision_layer = 1 << 0
collision_mask  = 1 << 1
collision_mask  = (1 << 0) | (1 << 1)
```

- **`1 << 0`:** solo la capa 1.
- **`1 << 1`:** solo la capa 2.
- **`(1 << 0) | (1 << 1)`:** las capas 1 y 2 a la vez.

El script del jugador usa esta segunda forma. Define una constante por color:

```gdscript
const MASK_BLUE   := 1 << 0
const MASK_GREEN  := 1 << 1
const MASK_RED    := 1 << 2
const MASK_PURPLE := 1 << 3
```

- **`MASK_BLUE` a `MASK_PURPLE`:** las capas 1 (Azul), 2 (Verde), 3 (Rojo) y 4 (Violeta).

Y al cambiar de color reemplaza la Mask entera, así solo choca con las plataformas de su color actual:

```gdscript
match current_color:
    PlayerColor.BLUE:
        collision_mask = MASK_BLUE
    PlayerColor.GREEN:
        collision_mask = MASK_GREEN
    PlayerColor.RED:
        collision_mask = MASK_RED
    PlayerColor.PURPLE:
        collision_mask = MASK_PURPLE
```

El script completo lo vimos en [Script del jugador](../clase-12-layers-rendering/scripts-jugador.md), en el capítulo anterior.
