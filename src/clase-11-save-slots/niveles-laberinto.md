# Niveles del Laberinto

En esta sección armamos los tres niveles: los muros, el jugador y la meta. Todavía no tienen comportamiento; los scripts se escriben y se adjuntan en la sección siguiente.

Para construirlos usamos cuatro nodos de física 2D de Godot:

- **`StaticBody2D`**: un cuerpo fijo que bloquea el paso. Lo usamos para los muros.
- **`CharacterBody2D`**: un cuerpo que se mueve por código y choca contra las paredes. Lo usamos para el jugador.
- **`Area2D`**: no bloquea el paso; solo detecta cuándo un cuerpo entra en su zona. Lo usamos para la meta.
- **`CollisionShape2D`**: define la forma invisible de la colisión (rectángulo, círculo, etc.). Los tres nodos anteriores necesitan uno como hijo para funcionar.

Los tres niveles comparten las mismas medidas:

- **Pantalla:** 800 × 600 px. El punto `(0, 0)` es la esquina superior izquierda: `x` crece hacia la derecha e `y` hacia abajo.
- **Muros:** 20 px de grosor. Los **marrones** forman el camino y los **rojos** son callejones sin salida.
- **Jugador:** un cuadrado de 28 px, así que cualquier pasillo tiene que dejar más de 28 px libres para que pueda pasar.

## Escena del Nivel 1

1. Creá una nueva escena (**Scene → New Scene**) y elegí **2D Scene** como nodo raíz (crea un `Node2D`).
2. Renombrá la raíz a `Level1` y guardá la escena como `res://Scenes/Levels/Level_1.tscn`.
3. Armá este árbol de nodos (los muros, el jugador y la meta se detallan más abajo):

```text
Level1 (Node2D)
|--- HUD (CanvasLayer)
|   |--- Info (Label)
|--- Walls (Node2D)             # Contenedor de todos los muros
|   |--- BorderTop (StaticBody2D)
|   |--- BorderBottom (StaticBody2D)
|   |--- BorderLeft (StaticBody2D)
|   |--- BorderRight (StaticBody2D)
|   |--- HW1, HW2, ... (StaticBody2D)   # Muros internos
|--- Player (CharacterBody2D)
|--- Goal (Area2D)
```

![Arbol Nodos Nivel 1](../images/img-claseSaveSlots/09-arbol-nodos-nivel1.png)

En el Label `Info`, poné como **Text** `LEVEL 1  |  Reach the GREEN SQUARE  |  ESC → Menu` y como **Position** `(10, 10)`. Al estar dentro de un `CanvasLayer`, el texto queda fijo en pantalla.

## Muros

Cada muro tiene la misma estructura: un `StaticBody2D` con dos hijos, uno para la colisión y otro para que se vea.

```text
BorderTop (StaticBody2D)
|--- Collision (CollisionShape2D)
|--- Visual (Polygon2D)
```

Así se arma el primero, `BorderTop`:

1. Agregá un `StaticBody2D` como hijo de `Walls`, llamado `BorderTop`, y poné su **Position** en `(400, 10)`.
2. Agregale un hijo `CollisionShape2D` llamado `Collision`. En **Shape**, elegí **New RectangleShape2D**, hacé clic sobre el rectángulo creado y poné **Size** en `(800, 20)`.
3. Agregale un hijo `Polygon2D` llamado `Visual`. En **Data → Polygon**, cargá 4 vértices: `(-400, -10)`, `(400, -10)`, `(400, 10)`, `(-400, 10)`. Después poné su **Color** en `Color(0.2, 0.2, 0.3)`.

**Regla para los vértices:** cada vértice es la **mitad del tamaño**, con signo positivo o negativo. Para un muro de `(530, 20)`, los vértices son `(-265, -10)`, `(265, -10)`, `(265, 10)`, `(-265, 10)`. Así el dibujo coincide justo con la colisión.

> **Al duplicar un muro (`Ctrl+D`), la forma de colisión queda compartida con el original:** si le cambiás el tamaño a uno, cambian los dos. Antes de modificar el **Size**, desplegá la flecha de **Shape** en el Inspector y elegí **Make Unique**.

Con esa técnica, creá los cuatro bordes (color `Color(0.2, 0.2, 0.3)`):

| Muro           | Position     | Size        |
| -------------- | ------------ | ----------- |
| `BorderTop`    | `(400, 10)`  | `(800, 20)` |
| `BorderBottom` | `(400, 590)` | `(800, 20)` |
| `BorderLeft`   | `(10, 300)`  | `(20, 600)` |
| `BorderRight`  | `(790, 300)` | `(20, 600)` |

Y los muros internos del Nivel 1. El camino va en zigzag: derecha → abajo → izquierda → abajo → derecha → meta. Colores: marrón `Color(0.5, 0.35, 0.15)` y rojo `Color(0.6, 0.2, 0.2)`.

| Muro       | Position     | Size        | Color  |
| ---------- | ------------ | ----------- | ------ |
| `HW1`      | `(285, 200)` | `(530, 20)` | Marrón |
| `HW2`      | `(510, 380)` | `(540, 20)` | Marrón |
| `HW3`      | `(300, 510)` | `(560, 20)` | Marrón |
| `VW_Dead1` | `(400, 260)` | `(20, 120)` | Rojo   |
| `HW_Dead2` | `(540, 450)` | `(300, 20)` | Rojo   |

Cada muro marrón deja un hueco en un extremo para pasar al pasillo de abajo: `HW1` y `HW3` a la derecha, `HW2` a la izquierda.

## Jugador y Meta

**Jugador:**

- Agregá un `CharacterBody2D` como hijo de `Level1`, llamado `Player`.
- **Position:** `(50, 80)`.
- En el Inspector, poné **Motion Mode** en **Floating**: es el modo pensado para juegos vistos desde arriba, sin gravedad.
- Hijo `CollisionShape2D` con **New CircleShape2D** de **Radius** `14`.
- Hijo `Polygon2D` llamado `Visual`, con vértices `(-14, -14)`, `(14, -14)`, `(14, 14)`, `(-14, 14)` y **Color** `Color(0.2, 0.5, 0.95)`.

**Meta:**

- Agregá un `Area2D` como hijo de `Level1`, llamado `Goal`.
- **Position:** `(720, 548)`.
- Hijo `CollisionShape2D` con **New RectangleShape2D** de **Size** `(60, 60)`.
- Hijo `Polygon2D` con vértices `(-30, -30)`, `(30, -30)`, `(30, 30)`, `(-30, 30)` y **Color** `Color(0.15, 0.85, 0.3)`.

Con `F6` podés ejecutar el nivel para ver cómo quedó (el jugador todavía no se mueve). Debería verse así:

![Nivel 1 terminado](../images/img-claseSaveSlots/03-estructura-nodos-nivel1.png)

## Nivel 2

No hace falta armarlo desde cero: con el Nivel 1 abierto, usá **Scene → Save Scene As...** y guardalo como `res://Scenes/Levels/Level_2.tscn`. En la copia:

1. Renombrá la raíz a `Level2` y cambiá el texto de `Info` a `LEVEL 2  |  Reach the GREEN SQUARE  |  ESC → Menu`.
2. Seleccioná `Goal` y cambiá su **Position** a `(720, 546)`.
3. Rehacé los muros internos según esta tabla. Los bordes y el jugador quedan igual. Podés reutilizar los muros que ya tenés cambiando su Position y Size, y duplicar los que falten (acordate de **Make Unique**).

| Muro       | Position     | Size        | Color  |
| ---------- | ------------ | ----------- | ------ |
| `HW1`      | `(265, 148)` | `(490, 20)` | Marrón |
| `HW2`      | `(515, 278)` | `(530, 20)` | Marrón |
| `HW3`      | `(280, 398)` | `(520, 20)` | Marrón |
| `HW4`      | `(505, 502)` | `(550, 20)` | Marrón |
| `VW_Dead1` | `(360, 183)` | `(20, 50)`  | Rojo   |
| `HW_Dead2` | `(385, 340)` | `(270, 20)` | Rojo   |
| `VW_Dead3` | `(420, 423)` | `(20, 30)`  | Rojo   |

![Nivel 2 terminado](../images/img-claseSaveSlots/04-muros-nivel2.png)

> **Nota matemática:** el borde inferior de `HW4` está en `y = 512` (502 + 10) y el borde de abajo empieza en `y = 580`. El último pasillo mide `580 − 512 = 68 px`: al jugador (28 px) le sobran 40 px para pasar.

## Nivel 3

Repetí el procedimiento: **Save Scene As...** como `res://Scenes/Levels/Level_3.tscn`, renombrá la raíz a `Level3` y cambiá `Info` a `LEVEL 3  |  Reach the GREEN SQUARE  |  ESC → Menu`. Poné la **Position** de `Goal` en `(720, 542)`. Después armá los muros internos:

| Muro       | Position     | Size        | Color  |
| ---------- | ------------ | ----------- | ------ |
| `HW1`      | `(275, 140)` | `(510, 20)` | Marrón |
| `HW2`      | `(500, 260)` | `(560, 20)` | Marrón |
| `HW3`      | `(290, 388)` | `(540, 20)` | Marrón |
| `HW4`      | `(490, 498)` | `(580, 20)` | Marrón |
| `VW_Dead1` | `(375, 170)` | `(20, 40)`  | Rojo   |
| `HW_Dead2` | `(100, 316)` | `(160, 20)` | Rojo   |
| `HW_Dead3` | `(670, 338)` | `(220, 20)` | Rojo   |
| `VW_Dead4` | `(455, 415)` | `(20, 40)`  | Rojo   |

![Nivel 3 terminado](../images/img-claseSaveSlots/05-muros-nivel3.png)

> **Nota matemática:** el paso más angosto del juego está entre `HW_Dead3` (borde inferior en `y = 348`) y `HW3` (borde superior en `y = 378`): mide 30 px. El jugador mide 28, así que pasa justo. Si achicás ese hueco, el nivel se vuelve imposible.
