# Sistema de anchors y tamaño responsivo

El sistema de Anchors permite definir la posición y el comportamiento de los elementos de la interfaz respecto al tamaño de la ventana o pantalla. Gracias a este sistema, la UI se adapta automáticamente a diferentes resoluciones sin perder su organización.

**Las funciones de los Anchors son:**

- Definir la posición relativa de los controles.
- Permitir que la interfaz se adapte a diferentes resoluciones.
- Evitar que los elementos se desplacen o deformen al cambiar el tamaño de la ventana.

## Configurando el nodo control base

Para ver cómo aplicar Anchors en Godot, primero vamos a crear un nodo `CanvasLayer` como hijo del nodo raíz. El `CanvasLayer` es el responsable de que la interfaz permanezca fija en la pantalla mientras la cámara sigue al jugador.

Posteriormente, crearemos un nodo `Control` como hijo de `CanvasLayer`. Este es el nodo base de la interfaz de usuario, ya que es el responsable de adaptarse al tamaño de la pantalla.

El primer paso obligatorio es cambiar su `Anchors Preset` a **Full Rect** desde la pestaña Inspector, ya que con esto se configuran automáticamente estos valores clave:

- **Anchor Mínimo:** X: 0.0 | Y: 0.0 (Esquina superior izquierda de la pantalla)
- **Anchor Máximo:** X: 1.0 | Y: 1.0 (Esquina inferior derecha de la pantalla)
- **Offsets (Márgenes):** Todos quedan en 0

![Control Anchors Preset Full Rect](../images/img-claseUserInterfaces/01-canvaslayer-control.png)

De esta manera, `Control` termina abarcando toda la pantalla, y cualquier elemento que se añada como hijo heredará este espacio como su área de referencia.

## Agregando el primer elemento: LabelReloj

Habiendo configurado el nodo `Control`, estamos en condiciones para empezar a agregar los nodos hijos. En este caso, vamos a agregar un control `Label` llamado **LabelReloj** que servirá como reloj en el juego.

Le agregamos un script (clic derecho → **Añadir Script**) con este código, para que nos muestre un contador de minutos y segundos durante la partida:

```gdscript
extends Label

var time := 0.0

func _process(delta: float) -> void:
    time += delta
    var minutes = int(time / 60)
    var seconds = int(time) % 60
    text = "%d:%02d" % [minutes, seconds]
```

Para poder seleccionar dónde ubicar el elemento de UI (en este caso `LabelReloj`), debemos cambiar en Inspector la propiedad `Layout Mode` para que use `Anchors`. Esto permitirá que el nodo se posicione en base a proporciones de la pantalla en lugar de coordenadas fijas en píxeles.
![Layout Mode configurado como Anchors](../images/img-claseUserInterfaces/04-layout-mode-anchors.png)

### Anchors Preset

Debajo de la propiedad `Layout Mode`, se encuentra la opción `Anchors Preset`. Los Anchors Presets son configuraciones predefinidas que permiten posicionar un elemento de la interfaz en zonas estratégicas de la pantalla.

Al hacer clic en esta opción, se despliega un menú con diferentes presets organizados según el comportamiento que se desea para el control dentro de la interfaz.

**De esquina:**

- **Top Left:** Esquina superior izquierda.
- **Top Right:** Esquina superior derecha.
- **Bottom Left:** Esquina inferior izquierda.
- **Bottom Right:** Esquina inferior derecha.

**De borde:**

- **Center Top:** Centro superior.
- **Center Bottom:** Centro inferior.
- **Center Left:** Centro del borde izquierdo.
- **Center Right:** Centro del borde derecho.
- **Center:** Exactamente en el centro de la pantalla.

**De estiramiento:**

Además de posicionar el elemento, estos presets permiten que el elemento se adapte al tamaño de la ventana.

- **Full Rect:** Ocupa todo el espacio disponible. Como ya vimos en el paso anterior, se utiliza normalmente en el nodo `Control` principal.
- **Top Wide / Bottom Wide:** Se estiran horizontalmente y permanecen anclados en la parte superior o inferior.
- **Left Wide / Right Wide:** Se estiran verticalmente y permanecen anclados a los laterales.
- **VCenter Wide:** Estira el elemento verticalmente, ocupando toda la altura disponible, mientras lo mantiene centrado horizontalmente.
- **HCenter Wide:** Estira el elemento horizontalmente, ocupando todo el ancho disponible, mientras lo mantiene centrado verticalmente.

### Aplicando un Preset a LabelReloj

Para `LabelReloj`, vamos a seleccionar el Anchor Preset **Top Right**, que hará que el label aparezca en la esquina superior derecha de la pantalla.

Al ejecutar el proyecto, el contador aparece anclado en la esquina superior derecha, y mantiene su posición incluso si cambia el tamaño de la ventana o la resolución del juego.

Aunque el Anchor define la posición base del elemento, es posible realizar ajustes finos mediante los Offsets, que permiten desplazar el control sin cambiar su anclaje.

<div class="imagenes-dobles">
  <img src="../images/img-claseUserInterfaces/05-anchor-presets-esquina.png" alt="Anchors Preset en Top Right">
  <img src="../images/img-claseUserInterfaces/06-anchor-presets-borde.png" alt="Reloj anclado arriba a la derecha al ejecutar">
</div>

### Anchor Offsets

Para utilizar los Offsets y ajustar la posición del elemento respecto al anchor, primero se debe seleccionar la opción **Custom** en Anchors Preset. Al seleccionar la opción, podremos visualizar los `Anchor Points` y los `Anchor Offsets`.

- **Anchor Points:** determinan la posición relativa de un control dentro de su contenedor. Al seleccionar un Anchor Preset, estos valores se configuran automáticamente para ubicar el elemento en la posición deseada.
- **Anchor Offsets:** permiten ajustar la posición y el tamaño del control con respecto a los puntos de anclaje. Los Offsets indican la distancia, en píxeles, entre los bordes del control y sus puntos de anclaje.

![Preset Custom: Anchor Points y Anchor Offsets](../images/img-claseUserInterfaces/07-anchor-presets-estiramiento.png)

En este caso, se van a configurar los Offsets para alejar a `LabelReloj` ligeramente del borde de la pantalla. Para esto, se modifican los Offsets para separar el control de los bordes de la pantalla.

El valor `Top = 10` crea un margen superior de 10 píxeles, mientras que `Right = -15` genera una separación de 15 píxeles respecto al borde derecho, manteniendo el anclaje en la esquina superior derecha.

**Antes de aplicar los Offsets:**

<div class="imagenes-dobles">
  <img src="../images/img-claseUserInterfaces/08-offset-antes-viewport.png" alt="Vista antes de aplicar offsets">
  <img src="../images/img-claseUserInterfaces/11-offset-despues-inspector.png" alt="Inspector antes de aplicar offsets">
</div>

**Después de aplicar los Offsets:**

<div class="imagenes-dobles">
  <img src="../images/img-claseUserInterfaces/09-offset-despues-viewport.png" alt="Vista después de aplicar offsets">
  <img src="../images/img-claseUserInterfaces/10-offset-antes-inspector.png" alt="Inspector después de aplicar offsets">
</div>
