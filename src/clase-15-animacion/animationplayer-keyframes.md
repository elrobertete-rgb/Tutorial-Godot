# AnimationPlayer, Keyframes y Tracks

## Preparación del Escenario

Antes de empezar a animar, necesitamos preparar nuestro entorno de trabajo en Godot:

1. **Descargá los Assets:** Usá el pack de Brackeys. Descargalo gratuitamente desde: [Brackeys Platformer Bundle](https://brackeysgames.itch.io/brackeys-platformer-bundle).
2. **Importá solo los Sprites:** Dentro del archivo descargado, entrá a `brackeys_platformer_assets` y arrastrá únicamente la carpeta `sprites` al panel `FileSystem` de tu proyecto. No se necesita el resto de carpetas. Como son sprites de pixel art, en `Project → Project Settings → Rendering → Textures` cambiá `Default Texture Filter` a `Nearest` para que no se vean borrosos.
3. **Creá la escena principal:** Nueva escena 2D con un nodo raíz de tipo `Node2D`. Nombralo `Main`.
4. **Creá un suelo básico:** Agregá un nodo `TileMapLayer`.
   - En el Inspector, en `Tile Set`, elegí `New TileSet` y hacé clic sobre el recurso para desplegarlo. En `Physics Layers`, hacé clic en `Add Element`.
   - En el panel inferior `TileSet`, arrastrá `world_tileset.png` a la lista de la izquierda y, cuando pregunte si querés crear los tiles automáticamente, respondé `Yes`.
   - Para la colisión: seleccioná el modo `Paint`, elegí `Physics Layer 0`, pasá el mouse sobre el cuadro de edición de forma y presioná `F` (aparece un cuadrado del tamaño de un tile). Después hacé clic sobre los tiles del suelo.
   - En el panel `TileMap`, pintá una fila de suelo. Su borde superior tiene que quedar sobre la línea horizontal del origen (`y = 0`), como en la imagen.
5. **Añadí y ajustá la cámara:** Agregá un nodo `Camera2D` como hijo de la raíz y colocalo centrado. Ajustá su propiedad `Zoom` en el Inspector si el suelo se ve muy lejos.

![Ejemplo del escenario base en Godot](../images/img-claseAnimacion/06-escenario-base.png)

## AnimationPlayer: El Control por Línea de Tiempo

`AnimationPlayer` es el nodo principal utilizado en Godot para crear y reproducir animaciones. Permite almacenar múltiples animaciones dentro de una misma escena y controlar cuándo se ejecutan.

Su funcionamiento se basa en registrar cambios de propiedades a lo largo de una línea de tiempo. Estos cambios quedan guardados dentro de una animación y pueden reproducirse posteriormente cuando sea necesario.

**¿Para qué sirve?**

- Crear movimientos de objetos.
- Animar personajes y elementos del escenario.
- Controlar cámaras y luces.
- Reproducir efectos visuales.

## Keyframes

Los Keyframes (fotogramas clave) son los puntos que almacenan el valor de una propiedad en un instante específico de la animación. Cuando se crean varios Keyframes, Godot calcula automáticamente los valores intermedios entre ellos para generar una transición fluida.

Por ejemplo, si un objeto se encuentra en la posición `X=0` al inicio y en `X=10` al final de la animación, el motor calculará automáticamente todas las posiciones intermedias necesarias para producir el movimiento.

![Key Frames](../images/Imagenes-Animacion/key-frames-tracks.gif)

> **Importante:** Los Keyframes se crean dentro de una animación gestionada por un nodo `AnimationPlayer`. Sin `AnimationPlayer` no es posible crear ni almacenar animaciones mediante Keyframes.

## Tracks

Los Tracks son los canales donde `AnimationPlayer` almacena la información necesaria para reproducir una animación. Cada Track controla un aspecto específico de uno o varios nodos de la escena. Una misma animación puede contener múltiples Tracks funcionando simultáneamente.

**Tipos de Tracks:**

- **Property Track:** Permite animar propiedades de un nodo, como posición, rotación o escala.
- **Bezier Track:** Similar al Property Track, pero utiliza curvas Bezier para obtener movimientos más precisos y suaves.
- **Method Track:** Ejecuta funciones o métodos durante momentos específicos de la animación.
- **Audio Playback Track:** Permite reproducir sonidos sincronizados con la animación.
- **Animation Playback Track:** Controla la reproducción de otras animaciones desde una animación principal.

Gracias a los Tracks es posible combinar movimientos, sonidos y eventos dentro de una única secuencia animada.
