# Proyecto: el juego «Corredor»

## Qué se arma

«Corredor» es un runner 2D: el personaje corre solo hacia la derecha y, con **Espacio**, salta los pinchos y los pozos, y junta monedas. Si toca un pincho o cae en un pozo, vuelve a empezar. El HUD muestra la distancia recorrida.

![Juego Final](../images/Imagenes-CargaDinamica/juego-final.gif)

El camino no existe entero desde el principio. Se arma con **tramos**: escenas cortas que se cargan adelante del jugador mientras corre y se borran cuando quedan atrás. Así funcionan los juegos de mundo abierto, pero en chico. Por eso cada tema de la teoría aparece porque el juego lo necesita:

| Tema                         | En el juego                                                                                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `preload()`                  | El tramo inicial y la moneda: se usan siempre, así que se cargan antes de empezar                                                                                 |
| `load()` dinámico            | El próximo tramo se elige al azar de una lista de rutas                                                                                                           |
| Carga asincrónica            | El próximo tramo se carga en segundo plano mientras se corre el actual, y el juego no se traba                                                                    |
| Cache                        | Si un tramo vuelve a salir, ya está en memoria y no se lee de nuevo                                                                                               |
| Instanciación dinámica       | Cada tramo se instancia y se ubica al final del camino, con sus monedas                                                                                           |
| Streaming y liberar recursos | Los tramos que quedan atrás se borran con `queue_free()`                                                                                                          |
| Memory leak                  | Un experimento con la tecla **L**: los tramos se borran mal y crece el contador de huérfanos                                                                      |
| Archivos fuera del proyecto  | Si hay una imagen `skin.png` en `user://`, el personaje la usa. Y con el botón **Música…**, el jugador elige una canción de su computadora en medio de la partida |

## El proyecto base

**[Proyecto base](https://drive.google.com/file/d/14pcCDZ2MDvQBzk8A_SaQZEZCHlWCSmNQ/view?usp=sharing).** Trae todo lo que no es carga dinámica: el jugador, los tramos, la moneda, el pincho y el HUD con sus textos. Los scripts de carga se escriben en los pasos del capítulo.

**1. Abrir el proyecto.** Descargar el [proyecto base](https://drive.google.com/file/d/14pcCDZ2MDvQBzk8A_SaQZEZCHlWCSmNQ/view?usp=sharing), descomprimir el zip, abrir Godot 4.8, tocar **Import** y elegir la carpeta. Si se ejecuta ahora con **F5**, el jugador cae al vacío: todavía no hay camino, porque lo arma el generador que se programa en el próximo archivo.

El proyecto tiene estas carpetas:

```text
res://
├── assets/      → personaje.png, moneda.png, pincho.png y tilemap_packed.png (los tiles del piso)
├── escenas/     → juego.tscn, moneda.tscn y pincho.tscn
├── tramos/      → tramo_inicio.tscn, tramo_1.tscn … tramo_4.tscn y suelo.tres (el TileSet)
└── scripts/     → jugador.gd, moneda.gd y pincho.gd
```

![Sistema Archivos](../images/Imagenes-CargaDinamica/sistema-archivos-carpetas.png)

Las imágenes de `assets/` son del pack gratuito **Pixel Platformer** de Kenney. Ya vienen en el proyecto base, renombradas, así que no hace falta descargar nada para seguir el capítulo. El link al pack y los nombres originales de cada archivo están en [Créditos de Assets](proyecto-musica.md#créditos-de-assets), al final del capítulo.

La escena principal, `juego.tscn`, queda así al terminar. Lo marcado con «paso» se agrega en los archivos que siguen:

```text
Juego (Node2D)
├── Fondo (CanvasLayer)
│   └── Cielo (ColorRect)
├── Generador (Node2D)              → generador.gd (paso)
├── Jugador (CharacterBody2D)       → jugador.gd
│   ├── Sprite2D                    → skin.gd (paso)
│   ├── CollisionShape2D
│   └── Camera2D
└── HUD (CanvasLayer)               → hud.gd (paso)
    ├── Datos (VBoxContainer)
    │   └── Distancia, Monedas, Tramos, Carga, Huerfanos y Leak (Label)
    ├── BotonSkin (Button)          (paso)
    ├── ElegirSkin (FileDialog)     (paso)
    ├── BotonMusica (Button)        (paso)
    └── ElegirMusica (FileDialog)   (paso)
```

![Escena Arbol](../images/Imagenes-CargaDinamica/escena-arbol.png)

- **`Jugador`** corre a velocidad fija y salta con **Espacio**, **W** o **↑** (acción `saltar`). Está en el grupo `jugador` y tiene una variable `monedas`. Si cae por debajo de la pantalla, el nivel se reinicia.
- **`Camera2D`** es hija del jugador y está corrida hacia la derecha, para que se vea más camino adelante que atrás.
- **`Generador`** es un `Node2D` vacío: los tramos se van a agregar como hijos suyos.
- **`Musica`** no está en el árbol: es un Autoload (`musica.gd`) que se agrega en el último archivo, para que la música siga sonando cuando el nivel se reinicia.

## Los tramos

**2. Mirar un tramo.** Abrir `res://tramos/tramo_1.tscn`. Cada tramo mide 576 píxeles de ancho (32 tiles de 18 px) y tiene esta forma:

```text
Tramo1 (Node2D)
├── Suelo (TileMapLayer)
├── Pincho1 (instancia de pincho.tscn)
└── PuntosMoneda (Node2D)
    ├── Moneda1 (Marker2D)
    ├── Moneda2 (Marker2D)
    └── Moneda3 (Marker2D)
```

![Escena Arbol](../images/Imagenes-CargaDinamica/tramo1-escena-arbol.png)

Los cinco tramos del proyecto, como se ven en el editor (las cruces son los `Marker2D` donde van las monedas):

- **`tramo_inicio`:** piso plano y tres monedas: un comienzo tranquilo.

  ![Tramo inicial en el editor](../images/Imagenes-CargaDinamica/tramo-inicial.png)

- **`tramo_1`:** un pincho, con monedas en arco por encima.

  ![Escena Editor](../images/Imagenes-CargaDinamica/tramo1-editor.png)

- **`tramo_2`:** dos pinchos separados.

  ![Tramo 2 en el editor](../images/Imagenes-CargaDinamica/tramo2-editor.png)

- **`tramo_3`:** un pozo de 4 tiles, con monedas por encima.

  ![Tramo 3 en el editor](../images/Imagenes-CargaDinamica/tramo3-editor.png)

- **`tramo_4`:** un pincho y un pozo.

  ![Tramo 4 en el editor](../images/Imagenes-CargaDinamica/tramo4-editor.png)

Los tramos **no** traen las monedas: solo marcan dónde van, con los `Marker2D` de `PuntosMoneda`. Las monedas las crea el generador, a partir de una escena que se carga con `preload`.

Los pinchos tienen el script `pincho.gd`, que reinicia el nivel si los toca el jugador. Las monedas tienen `moneda.gd`, que le suma una moneda al jugador y se borra.
