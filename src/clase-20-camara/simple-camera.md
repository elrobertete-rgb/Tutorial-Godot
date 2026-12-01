# Simple Camera

El modo Simple permite que la cámara siga al personaje de forma configurable. Es el modo más útil para una cámara normal de gameplay.

Dentro de `CamerasManager`, agregá una `PhantomCamera2D` (con el **+**) y llamala `SimplePhantomCamera2D`.

![Simple Camera](../images/Imagenes-PhantomCamera/Simple-Camera1.png)

Seleccionala y, en el **Inspector**, configurá:

- Priority: 10
- Follow Mode: Simple
- Follow Target: el jugador (en el proyecto de ejemplo, Scorpion)
- Zoom: 1 / 1

Si hay varias Phantom Cameras, la `Camera2D` sigue a la de mayor prioridad. Con 10, esta queda como la cámara principal.

![Simple Camera](../images/Imagenes-PhantomCamera/Simple-Camera2.png)

En el modo Simple, la cámara no se acomoda arrastrándola como una Camera2D común, sino con el **offset**, que la desplaza respecto al personaje. En el Inspector, abrí **Follow Parameters** y, en **Follow Offset**, poné x = 0 e y = -47: la cámara sube y no muestra tanto espacio debajo del personaje.

![Simple Camera](../images/Imagenes-PhantomCamera/Offset.png)

Así queda el encuadre antes y después del cambio: con el offset, el personaje deja de estar en el centro y se ve más espacio por encima.

![Simple Camera](../images/Imagenes-PhantomCamera/Offset0.png)

![Simple Camera](../images/Imagenes-PhantomCamera/Offset-47.png)
