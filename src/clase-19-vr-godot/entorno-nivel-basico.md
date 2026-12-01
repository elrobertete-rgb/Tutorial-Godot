# Entorno y nivel básico

Hasta ahora, venimos usando nodos XR propios de Godot, que vamos a explicar más adelante. Ahora, vamos a comenzar a usar las escenas específicas de Godot XR Tools. Están en `res://addons/godot-xr-tools`.

![Carpeta de componentes de Godot XR Tools](../images/img-claseVR/29-carpeta-godot-xr-tools-addons.png)

Vamos a ver cómo podemos añadir nuestras manos. Luego, entraremos en el movimiento para poder desplazarnos por el mundo sin necesidad de que nosotros nos movamos en la vida real.

## Agregar las Manos

Seleccionamos `XRController3DLeft`, apretamos **Ctrl + Shift + A** (instanciar una escena como hija), buscamos `left_physics_hand_low` y elegimos `left_physics_hand_low.tscn`.

![Instanciar la mano física](../images/img-claseVR/30-instanciar-mano-fisica.png)

> **Importante**: Activar el check Addons en la venta saliente para ver las opciones de la imagen

Repetí el proceso con el control de la mano derecha, eligiendo `right_physics_hand_low.tscn`. Hay otras manos para usar, pero esta posee menos polígonos, siendo más ligera de procesar. Además, tiene que ser física para que luego podamos tocar botones y demás objetos.

### Ajustar Posiciones (Opcional)

Este paso es opcional, pero podemos ajustar la posición de la `XRCamera3D` y los controles para que sea más fácil visualizarlo.

Para eso, andá al inspector y a **"Transform"**, donde vas a encontrar la posición de los nodos seleccionados. Por ejemplo, la cámara a `Y = 1.7 m` (1.7 metros de alto desde el origen), y las manos a un metro de altura, con una separación de 30 centímetros desde el centro:

- `XRCamera3D`: x = 0, y = 1.7, z = 0.
- `XRController3DLeft`: x = -0.3, y = 1, z = 0.
- `XRController3DRight`: x = 0.3, y = 1, z = 0.

![Transform de la cámara](../images/img-claseVR/32-transform-mano-izquierda.png)

![Transform de la mano izquierda](../images/img-claseVR/33-transform-mano-derecha.png)

![Transform de la mano derecha](../images/img-claseVR/31-transform-camara.png)

Quedaría así:

![Posiciones ajustadas de cámara y manos](../images/img-claseVR/34-posiciones-ajustadas.png)

## Crear la Escena del Nivel

Ahora creamos una nueva escena donde ir probando nuestro juego. Hacemos clic en el **+** de las pestañas de escena, elegimos **3D Scene**, le cambiamos el nombre a la raíz por **Main** y la guardamos en `scenes` como `main.tscn`.

![Crear una nueva escena para el nivel](../images/img-claseVR/35-crear-nueva-escena-nivel.png)

Si probamos una escena sin sol ni entorno, **no podremos ver nada**. Para añadirlos, en la barra de arriba del visor 3D hacemos clic en **⋮** y después en **Add Sun to Scene** y **Add Environment to Scene**.

![Agregar sol y entorno](../images/img-claseVR/36-agregar-sol-entorno.png)

Podés organizar tus nodos mejor agrupando aquellos nodos relacionados bajo nodos 3D que funcionen como agrupadores. Por ejemplo, colocar tanto el sol como el entorno en un `Node3D` llamado **"Lighting"**.

![Nodo Lighting como agrupador](../images/img-claseVR/37-nodo-lighting-agrupador.png)

## Creación de un suelo

Vamos a crear un suelo para no caernos al vacío.

En un `Node3D` **"Environment"**, para organizarnos mejor, agregá un `StaticBody3D`, que define un objeto sólido fijo e inamovible.

Añadile un `CollisionShape3D`, para que podamos colisionar con el suelo y no lo atravesemos.

Y por último, un `MeshInstance3D` para darle una forma visual que podamos ver.

También podés renombrar al `StaticBody3D` como **"Floor"** para saber que es el suelo.

![Crear el StaticBody3D del suelo](../images/img-claseVR/38-crear-suelo-staticbody3d.png)

Andá a las propiedades del `CollisionShape3D` (el hijo de Floor).

En **"Shape"**, seleccioná `WorldBoundaryShape3D`.

Esta forma es un plano infinito, ideal para suelos o barreras físicas que no queremos que el jugador atraviese.

![Configurar WorldBoundaryShape3D](../images/img-claseVR/39-worldboundaryshape3d.png)

Ahora le damos forma al `MeshInstance3D`: en **Mesh** elegimos **New PlaneMesh** para definir un plano.

Después hacé click sobre el plano y dale un `Size` o tamaño lo suficientemente grande, como 512 x 512 metros por ejemplo.

<div class="imagenes-dobles">
  <img src="../images/img-claseVR/41-planemesh-tamano-512.png" alt="Elegir PlaneMesh">
  <img src="../images/img-claseVR/40-planemesh-size.png" alt="Size de 512 x 512">
</div>

## Texturas

Ahora tenemos un suelo de un color sólido, esto puede dificultar visualizar y dimensionarlo.

Vamos a darle una textura, que es una imagen que aplicaremos sobre nuestro mesh.

Para mantener las cosas simples, usaremos texturas básicas. Para este prototipo, usaremos las de Kenney.

[Link a las texturas](https://www.kenney.nl/assets/prototype-textures)

Le damos a descargar, y nos va a salir la opción de donar.

![Descarga del .zip de texturas](../images/img-claseVR/43-descarga-zip-texturas.png)

Salvo que quieras donarle al creador, continuá sin donación. Se te va a descargar un `.zip`.

![Zip de texturas descargado](../images/img-claseVR/42-kenney-texturas-descarga.png)

En el panel **FileSystem**, hacé clic derecho en nuestra carpeta `assets` → **Open in File Manager**.

![Carpeta de assets desde el explorador de archivos](../images/img-claseVR/45-copiar-texturas-png.png)

Ahí vamos a crear una nueva carpeta llamada **"textures"**. Después entrá al `.zip` y copiá las carpetas que están en **"PNG"** (Dark, Green, Light, Orange, Purple y Red) a nuestra nueva carpeta de texturas.

Ya van a estar disponibles para utilizarlas dentro de Godot.

![Copiar las texturas PNG](../images/img-claseVR/44-carpeta-assets-explorador.png)

Volvé al `MeshInstance3D`, hacé clic en el PlaneMesh y, en **"Material"**, elegí **New StandardMaterial3D**.

![Crear StandardMaterial3D](../images/img-claseVR/46-crear-standardmaterial3d.png)

Después hacé click en el material, andá a **"Albedo"** y en **"Texture"** arrastrá alguna textura instalada, como `Dark/texture_08.png` por ejemplo.

Habilitá **"Triplanar"** también en **"UV1"**, para que se ajuste bien a nuestro mesh 3D.

![Albedo, Texture y Triplanar en UV1](../images/img-claseVR/47-albedo-triplanar-uv1.png)

Por último, agregamos el jugador al nivel: arrastrá `player.tscn` desde **FileSystem** sobre el nodo `Main`. Tendría que aparecer en el centro del mapa, sobre el suelo con textura.

![Resultado del suelo texturizado](../images/img-claseVR/48-resultado-suelo-texturizado.png)

## Escena principal y ejecución

Solo queda seleccionar la escena de nuestro nivel como escena principal. En **FileSystem**, hacé clic derecho sobre `main.tscn` y elegí **Set as Main Scene**.

Si te olvidás de este paso, te va a salir una advertencia antes de querer correr el juego, y desde ahí vas a poder también hacer este paso.

![Seleccionar como escena principal](../images/img-claseVR/49-seleccionar-escena-principal.png)

Ahora apretá **Run Project** (**F5**) para correr el juego. Está arriba a la derecha de la pantalla.

![Botón para correr el juego](../images/img-claseVR/50-boton-correr-juego.png)

### Error común

Si en la pestaña **Errors** aparece en rojo _"Trying to assign value of type 'XRPositionalTracker' to a variable of type 'XRControllerTracker'"_, es un error del plugin, no tuyo. Hacé doble clic en el error para abrir `res://addons/godot-xr-tools/xr_tools.gd` en esa línea y agregá `as XRControllerTracker` al final:

```gdscript
# Antes
var xr_tracker : XRControllerTracker = XRServer.get_tracker(xr_controller.tracker)
# Después
var xr_tracker : XRControllerTracker = XRServer.get_tracker(xr_controller.tracker) as XRControllerTracker
```

![Agregar XRControllerTracker en el código](../images/img-claseVR/51-agregar-xrcontrollertracker-codigo.png)

## Controlar sin casco de VR

Si ejecutás el juego sin un casco conectado, aparece un aviso. Dale **OK**: el juego arranca en modo normal y lo controlás con XR Input Simulator, usando el teclado y el mouse.

![VR Manos](../images/img-claseVR/run-scena-vr-manos.png)

**Controles del simulador:**

Mové el mouse para controlar la XRCamera, y usá la rueda de desplazamiento (scroll) para controlar su altura.

Presioná WASD para controlar el joystick del control izquierdo, y las teclas de dirección (flechas) para controlar el joystick del control derecho.

Presioná Q o E para seleccionar el control izquierdo o el derecho, respectivamente.

Con un control seleccionado podés:

- Mover el mouse para controlar su posición.
- Usar la rueda de desplazamiento (scroll) para acercarlo o alejarlo de la cámara.
- Mantener presionado Shift y mover el mouse para rotarlo.
- Mantener presionado Shift y usar la rueda de desplazamiento (scroll) para rotar el control sobre el eje Z.
- Hacer clic izquierdo para presionar el Gatillo (`trigger_click` y `trigger`).
- Hacer clic derecho para presionar el Agarre (`grip_click` y `grip`).
- En el teclado alfanumérico, presionar del 1 al 8, `-`, `=` y Enter para presionar o tocar botones. Mientras tenés **Q** o **E** apretada, soltá siempre primero la tecla del botón y después Q/E; si no, el botón queda apretado.

**Mapeo:**

| Tecla | Acción                     |
| ----- | -------------------------- |
| 1     | presiona `by_button`       |
| 2     | presiona `ax_button`       |
| 3     | presiona `by_touch`        |
| 4     | presiona `ax_touch`        |
| 5     | presiona `trigger_touch`   |
| 6     | presiona `grip_touch`      |
| 7     | presiona `secondary_click` |
| 8     | presiona `secondary_touch` |

## Créditos de Assets

- **Prototype Textures**, de [Kenney](https://www.kenney.nl/assets/prototype-textures). Licencia CC0. Se usan las carpetas de `PNG` (en el ejemplo, `Dark/texture_08.png`).
