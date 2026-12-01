# Iluminación 2D

En esta parte, el nivel del juego de Scorpion pasa a ser un ambiente oscuro, iluminado con luces, modos de mezcla, normal maps y sombras. El proyecto base está en [Proyectos del capítulo](iluminacion-posprocesado.md#proyectos-del-capítulo). Todo se hace en la escena principal del nivel, `game.tscn`, cuyo nodo raíz es `Game`. Ninguna de estas luces necesita scripts ni señales.

## Tipos de luz 2D

Godot tiene dos nodos de luz 2D. Los dos heredan de `Light2D`, así que comparten el color, la energía (intensidad), el modo de mezcla, si están activados y las sombras.

| Nodo                 | Cómo ilumina                                                                                    | Usos                                                  |
| -------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `PointLight2D`       | Solo la zona que cubre su textura, alrededor de su posición. Se puede mover o atar a un objeto  | Antorchas, lámparas, fuego, monedas brillantes, magia |
| `DirectionalLight2D` | Toda la escena, con rayos paralelos. La posición no importa: la dirección se controla rotándola | El sol, la luna, luz ambiental exterior               |

En el juego se usa una `PointLight2D` para una antorcha y una `DirectionalLight2D` para una luz ambiental suave.

## Oscurecer el nivel con CanvasModulate

Si el nivel está completamente iluminado, cuesta ver el efecto de las luces. El nodo `CanvasModulate` tiñe de un color todo lo que está en el mismo canvas: con un color oscuro, el nivel queda nocturno y las luces se destacan. No es una fuente de luz, solo cambia el color general.

**1. Agregar el nodo.** Abrir `game.tscn`, seleccionar `Game` y agregarle como hijo un `CanvasModulate` (**Add Child Node** o **Ctrl + A**, buscar el nodo y **Create**).

**2. Elegir el color.** En el **Inspector**, en **Color**, elegir un gris o azul oscuro, por ejemplo `8187A2`. Ejecutar con **F6**: todo el nivel se ve más oscuro.

Tiene que haber un solo `CanvasModulate` por canvas: con varios, los resultados son inconsistentes.

## Antorcha con PointLight2D

Una `PointLight2D` necesita una **textura** que le dé forma: las zonas claras iluminan más y las oscuras o transparentes, menos. Lo habitual es un degradé radial, blanco en el centro y negro en los bordes, que se puede crear dentro de Godot.

![Ilumincacion](../images/Imagenes-TutorialIluminacion/image6.png)

**1. Crear la antorcha.** Agregar a `Game` un `Node2D` llamado `Antorcha`, que agrupa sus partes, y ubicarlo junto a un árbol. Agregarle dos hijos:

- un `Sprite2D` llamado `SpriteAntorcha`, con **Texture** `tiki_torch_props_strip_12.png` (en `assets/platformer_metroidvania asset pack v1.01/…/miscellaneous sprites/`) y **Animation → Hframes** `12`, porque la imagen tiene 12 cuadros;
- una `PointLight2D` llamada `LuzAntorcha`.

**2. Crear la textura de la luz.** En `LuzAntorcha`, en **Texture**, elegir **New GradientTexture2D** y hacer clic en ella para desplegarla:

- **Width** y **Height**: `256`.
- **Fill**: `Radial`, **Fill From** `(0.5, 0.5)` y **Fill To** `(1, 0.5)`, para que el degradé salga del centro.
- En **Gradient**, hacer clic en el punto de color de la izquierda y ponerlo en blanco, y el de la derecha en negro. Así el centro ilumina y los bordes no.

Para reutilizarla en otras luces, hacer clic en la flecha de **Texture** → **Save As…** y guardarla como `res://assets/lighting/light_radial.tres`.

**3. Configurar la luz.** En `LuzAntorcha`:

- **Color**: amarillo o naranja claro, por ejemplo `FFD080`.
- **Energy**: `1.0`.
- **Texture Scale**: `1.0`. Si la luz queda chica, subirla a `1.5` o `2.0`; si queda grande, bajarla a `0.75` o `0.5`.
- **Enabled** tiene que estar activado.

**4. Probar.** Guardar con **Ctrl + S** y ejecutar con **F6**. La antorcha ilumina solo la zona que cubre su textura: el árbol de al lado y a Scorpion cuando se acerca.

## Luz ambiental con DirectionalLight2D

La `DirectionalLight2D` se usa como luz ambiental suave, para distinguir el nivel sin quitarle protagonismo a la antorcha.

**1. Agregar la luz.** Agregar a `Game` una `DirectionalLight2D` llamada `LuzAmbiental`. Va como hija del nivel y no del personaje, para que su dirección no dependa de cómo se mueve Scorpion.

**2. Configurarla.** En el **Inspector**:

- **Color**: azul claro o gris azulado, por ejemplo `AAB8D6`, para una luz nocturna.
- **Energy**: `0.25`. Como afecta a toda la escena, con mucha energía se pierde el contraste del `CanvasModulate` y la antorcha se ve menos. Probar valores entre `0.15` y `0.40`.

**3. Cambiar la dirección.** Rotar el nodo con la tecla **E** o con **Transform → Rotation**: `0°` apunta hacia abajo, `45°` en diagonal, `90°` de costado y `180°` hacia arriba. Moverlo no cambia nada.

**4. Probar.** Al ejecutar con **F6**, todo el nivel recibe una luz azulada suave y, al acercar a Scorpion a la antorcha, se nota la diferencia entre la luz general y la localizada.

| Problema                                     | Solución                                                                                  |
| -------------------------------------------- | ----------------------------------------------------------------------------------------- |
| La `PointLight2D` no ilumina                 | No tiene **Texture**: asignarle el degradé radial                                         |
| La luz casi no se distingue                  | Oscurecer el color del `CanvasModulate` o subir un poco la **Energy**                     |
| La luz cubre demasiado o muy poco            | Ajustar **Texture Scale**                                                                 |
| La `DirectionalLight2D` ilumina demasiado    | Bajar **Energy** a un valor entre `0.15` y `0.40`                                         |
| Mover la `DirectionalLight2D` no cambia nada | Es normal: su dirección se cambia rotándola                                               |
| Los textos y menús también se oscurecen      | El `CanvasModulate` afecta a todo su canvas. Poner la interfaz dentro de un `CanvasLayer` |
| La luz no genera sombras                     | Hay que activar las sombras y agregar un `LightOccluder2D` (ver más abajo)                |

## Modos de mezcla (Blend Modes)

El **Blend Mode** de una luz 2D define cómo se combina su color con el de los sprites que alcanza. La misma `PointLight2D` da resultados muy distintos según el modo:

| Modo                  | Qué hace                                                                      | Usos                                                                     |
| --------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Add** (por defecto) | Suma el color de la luz: la zona se ve más brillante                          | Antorchas, lámparas, fuego, monedas, magia                               |
| **Sub**               | Resta el color de la luz: la zona se oscurece, como una "fuente de oscuridad" | Zonas oscuras, niebla, portales sombríos, maldiciones                    |
| **Mix**               | Mezcla el color de la luz con el de la zona: la tiñe                          | Habitaciones con un color dominante, zonas envenenadas, portales mágicos |

Para compararlos se crean tres luces con la misma textura y distinto modo. La escena queda así:

```text
Game (Node2D)
├── … (el resto de los nodos del nivel: TileMap, Scorpion, etc.)
├── CanvasModulate
├── Antorcha (Node2D)
│   ├── SpriteAntorcha (Sprite2D)
│   └── LuzAntorcha (PointLight2D)
├── LuzAmbiental (DirectionalLight2D)
└── DemostracionBlendModes (Node2D)
    ├── LuzAdd (PointLight2D)
    ├── LuzSub (PointLight2D)
    └── LuzMix (PointLight2D)
```

**1. Crear el contenedor.** Agregar a `Game` un `Node2D` llamado `DemostracionBlendModes`. Solo sirve para mantener ordenadas las tres luces.

**2. Crear la luz Add.** Agregar a `DemostracionBlendModes` una `PointLight2D` llamada `LuzAdd`, con **Texture** `light_radial.tres`, **Color** `FFFF00`, **Energy** `2.3` y **Texture Scale** `1.0`. **Blend Mode** queda en `Add`, que es el valor por defecto (si no aparece, escribir "blend" en el buscador del **Inspector**).

**3. Duplicarla.** Seleccionar `LuzAdd` y apretar **Ctrl + D** dos veces. Renombrar las copias a `LuzSub` y `LuzMix`.

**4. Separarlas.** Las copias quedan encima de la original. Con la tecla **W**, llevar `LuzAdd` a la izquierda del nivel, `LuzSub` al centro y `LuzMix` a la derecha, sin que sus áreas se toquen.

**5. Configurar Sub.** En `LuzSub`: **Blend Mode** `Sub`, **Color** `FFFFFF` y **Energy** `1.0`. Si oscurece demasiado, bajar la **Energy** a `0.75`, `0.5` o `0.25`.

**6. Configurar Mix.** En `LuzMix`: **Blend Mode** `Mix`, un color intenso como `FF0000` (o azul, `4060FF`) y **Energy** `0.75`.

**7. Comparar.** Guardar, ejecutar con **F6** y llevar a Scorpion por las tres zonas:

- **Add:** se ve más iluminado y toma el tono cálido de la luz.

  ![Ilumincacion](../images/Imagenes-TutorialIluminacion/image9.png)

- **Sub:** se oscurece y pierde visibilidad.

  ![Ilumincacion](../images/Imagenes-TutorialIluminacion/image7.png)

- **Mix:** sus colores se mezclan con el de la luz.

  ![Ilumincacion](../images/Imagenes-TutorialIluminacion/image1.png)

El resultado depende del color, la energía, la textura (sobre todo su canal alfa en Mix), los colores del sprite, el `CanvasModulate` y las otras luces, así que los valores se ajustan mirando el juego.

| Problema                                   | Solución                                                                                                                                                   |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Las tres luces hacen lo mismo              | Revisar el **Blend Mode** de cada una y que no estén superpuestas                                                                                          |
| Add deja la zona blanca o quemada          | Bajar **Energy** (entre `0.5` y `1.5`) o separar las luces superpuestas                                                                                    |
| Sub deja todo negro                        | Bajar **Energy** (entre `0.25` y `0.75`) o **Texture Scale**                                                                                               |
| Mix tiene un borde marcado                 | Usar una textura con bordes que se desvanecen, como el degradé radial                                                                                      |
| El personaje no cambia al entrar en la luz | Subir **Texture Scale** y poner la luz encima de Scorpion para probar. Si sigue igual, revisar el **Range → Z Min/Max** de la luz y el material del sprite |
| El `CanvasModulate` no deja comparar       | Aclarar su color mientras se prueba y volver al oscuro después                                                                                             |

## Normal maps y sombras

Para esta parte se arma una columna de piedra que reacciona a la luz (normal map) y le hace sombra al resto del nivel (`LightOccluder2D`). La estructura queda así:

```text
Game (Node2D)
├── …
├── Antorcha (Node2D)
│   ├── SpriteAntorcha (Sprite2D)
│   └── LuzAntorcha (PointLight2D)
└── Pared (StaticBody2D)
    ├── SpritePared (Sprite2D)
    ├── CollisionShape2D
    └── LightOccluder2D
```

**Normal map.** Es una textura especial que simula relieve sobre una imagen plana. Sus colores (azules, violetas, verdes y rosados) no se ven en el juego: indican hacia dónde "mira" cada punto de la superficie. Así, cuando la luz se mueve, algunas partes parecen sobresalir y otras hundirse, aunque el sprite sigue siendo plano y su colisión no cambia. Hacen falta dos imágenes del mismo tamaño: la textura visible (_diffuse_) y su normal map.

| Textura visible                                                    | Normal map                                                         |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| ![Ilumincacion](../images/Imagenes-TutorialIluminacion/image3.png) | ![Ilumincacion](../images/Imagenes-TutorialIluminacion/image4.png) |

**1. Descargar las texturas.** De [Medivel Stone Wall](https://opengameart.org/content/medivel-stone-wall) (CC0) descargar `basecolor_0.png` y `normal_5.png`. Renombrarlas a `pared_piedra.png` y `pared_piedra_normal.png` y copiarlas a `res://assets/lighting/`. No hace falta cambiar nada en la importación.

**2. Crear la pared.** Agregar a `Game` un `StaticBody2D` llamado `Pared`, cerca de la antorcha, con un `Sprite2D` hijo llamado `SpritePared`. En **Texture** de `SpritePared`, elegir **New CanvasTexture**, que junta en un recurso la textura visible y el normal map, y desplegarla:

- **Diffuse → Texture**: `pared_piedra.png`.
- **Normal Map → Texture**: `pared_piedra_normal.png`. La pared se sigue viendo igual: el normal map solo cambia cómo reacciona a las luces.

Las texturas son de 1024 × 1024, así que, para que quede como una columna, activar **Region → Enabled** con **Rect** `(0, 0, 256, 1024)` y poner **Transform → Scale** en `(0.15, 0.15)`. Agregar también a `Pared` un `CollisionShape2D` con un `RectangleShape2D` del tamaño de la columna.

**3. Probar el relieve.** Acercar `LuzAntorcha` a la pared hasta que la cubra en parte y ejecutar con **F6**. Moviendo la luz de un lado al otro de la pared, el relieve de las piedras cambia. Para verlo en movimiento, se puede poner una `PointLight2D` de prueba como hija de `Scorpion` y caminar frente a la pared.

Si el relieve se ve al revés (lo que sobresale parece hundido), seleccionar `pared_piedra_normal.png`, activar **Normal Map Invert Y** en el panel **Import** y tocar **Reimport**.

**LightOccluder2D.** Es el nodo que bloquea la luz y produce sombra. No usa la forma del sprite ni la de la colisión: necesita su propio polígono, un `OccluderPolygon2D`. El `CollisionShape2D` decide si un cuerpo atraviesa el objeto; el `LightOccluder2D`, si lo atraviesa la luz. Para que haya sombra hacen falta tres cosas: una luz 2D, las sombras activadas en esa luz y un `LightOccluder2D` con su polígono.

**4. Activar las sombras.** En `LuzAntorcha`, abrir la sección **Shadow** y marcar **Enabled**. Todavía no cambia nada, porque nada bloquea la luz.

**5. Agregar el oclusor.** Agregar a `Pared` un `LightOccluder2D`. Al estar dentro de `Pared`, se mueve junto con el sprite y la colisión. En el **Inspector**, en **Occluder**, elegir **New OccluderPolygon2D**.

**6. Dibujar el polígono.** Con el `LightOccluder2D` seleccionado, hacer clic en las 4 esquinas de la columna en el editor 2D y cerrar el polígono haciendo clic de nuevo en el primer punto. Después se pueden arrastrar los puntos para alinearlos con los bordes. Una forma simple funciona mejor y cuesta menos que seguir cada detalle del sprite.

![Ilumincacion](../images/Imagenes-TutorialIluminacion/image8.png)

**7. Probar.** Poner la antorcha a un costado de la pared, guardar y ejecutar con **F6**. La pared bloquea parte de la luz y proyecta una sombra del otro lado; si se mueve la antorcha, la sombra cambia.

![Ilumincacion](../images/Imagenes-TutorialIluminacion/image5.png)

**8. Suavizar la sombra.** En **Shadow → Filter** de `LuzAntorcha`:

| Filtro  | Resultado                                                                                |
| ------- | ---------------------------------------------------------------------------------------- |
| `None`  | Bordes duros y bajo costo. Es el indicado para pixel art, porque no deja bordes borrosos |
| `PCF5`  | Suaviza un poco los bordes                                                               |
| `PCF13` | Sombras más suaves, con más procesamiento                                                |

Con `PCF5` o `PCF13`, **Filter Smooth** controla cuánto se suaviza.

## Créditos de Assets

- [Medivel Stone Wall](https://opengameart.org/content/medivel-stone-wall), de musdasch (OpenGameArt), licencia CC0: `basecolor_0.png` y `normal_5.png`.
- La antorcha `tiki_torch_props_strip_12.png` viene en el proyecto base, dentro del pack _platformer_metroidvania asset pack v1.01_.
