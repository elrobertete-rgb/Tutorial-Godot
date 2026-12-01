# Containers Avanzados

## Margin Container

`MarginContainer` es un tipo de Container cuya función es agregar márgenes internos alrededor de los nodos `Control` que contiene.

Los márgenes pueden configurarse de forma independiente para cada lado (izquierdo, derecho, superior e inferior) desde **Theme Overrides → Constants**, en el Inspector. Esto permite controlar con precisión la separación entre el contenido y los bordes del `MarginContainer`.

Este container es útil para mejorar la presentación de la UI, ya que permite proporcionar un espaciado uniforme alrededor de los controles.

![Ejemplo de MarginContainer](../images/img-claseUserInterfaces/45-margincontainer-ejemplo.png)

![Demo de MarginContainer](../images/img-claseUserInterfaces/46-demo-margincontainer.gif)

## Panel Container

El `PanelContainer` es un tipo de Container que muestra un panel de fondo (StyleBox) alrededor de los nodos `Control` que contiene. Su función es agrupar visualmente los elementos de la interfaz, proporcionando un borde o un fondo que los distingue del resto de la ventana.

El `PanelContainer` ajusta sus hijos al tamaño del panel, pero no los ordena en filas o columnas (si tiene varios, quedan uno encima del otro), por lo que suele combinarse con otros containers, como `BoxContainer`, para organizar automáticamente los controles dentro del panel.

![Ejemplo de PanelContainer](../images/img-claseUserInterfaces/47-panelcontainer-ejemplo.png)

## ScrollContainer

El `ScrollContainer` es un contenedor usado para proporcionar a un Control hijo barras de desplazamiento cuando es necesario.

Las barras de desplazamiento se dibujarán automáticamente a la derecha (para vertical) o abajo (para horizontal) y permitirán arrastrar para mover el Control visible (y sus hijos) dentro del `ScrollContainer`.

**Vertical**

<div class="imagenes-dobles">
  <img src="../images/img-claseUserInterfaces/51-scrollcontainer-estructura-b.png" alt="Estructura de ScrollContainer, parte A">
  <img src="../images/img-claseUserInterfaces/48-demo-scrollcontainer-a.gif" alt="Estructura de ScrollContainer, parte B">
</div>

**Horizontal**

<div class="imagenes-dobles">
  <img src="../images/img-claseUserInterfaces/50-scrollcontainer-estructura-a.png" alt="Demo de ScrollContainer, vertical">
  <img src="../images/img-claseUserInterfaces/49-demo-scrollcontainer-b.gif" alt="Demo de ScrollContainer, horizontal">
</div>

**Propiedades:**

- **Follow Focus:** Cuando está activada, el `ScrollContainer` desplaza automáticamente su contenido para mantener visible el control que recibe el foco.
- **Draw Focus Border:** Determina si se dibuja el borde de enfoque alrededor del `ScrollContainer` cuando este o alguno de sus hijos recibe el foco.
- **Scroll Horizontal / Vertical:** Define la posición actual del desplazamiento horizontal y vertical del contenido, en píxeles.
- **Scroll Horizontal / Vertical Custom:** Define cuántos píxeles se mueve el contenido al hacer clic en los botones de la barra de desplazamiento. Si el valor es `-1`, Godot utiliza el paso predeterminado.
- **Horizontal Scroll Mode:** Controla cuándo se muestra la barra de desplazamiento horizontal. Sus opciones son `Disabled` (nunca aparece), `Auto` (aparece cuando el contenido supera el ancho visible) y `Show Always` (la barra es visible en todo momento).
- **Vertical Scroll Mode:** Controla cuándo se muestra la barra de desplazamiento vertical. Sus opciones son también `Disabled`, `Auto` y `Show Always`.
- **Scroll Deadzone:** Para el desplazamiento táctil: cuántos píxeles hay que arrastrar antes de que el contenido empiece a moverse. Un valor menor lo hace más sensible.

![Propiedades de ScrollContainer: Follow Focus](../images/img-claseUserInterfaces/52-scrollcontainer-propiedades-followfocus.png)

**Scroll Hint:**

- **Scroll Hint Mode:** Determina cómo se muestra la indicación visual que informa al usuario que existe más contenido fuera del área visible.
- **Tile Scroll Hint:** Cuando está activada, la indicación visual de desplazamiento se repite a lo largo del borde en vez de estirarse.

**Scroll Hint Mode desactivado**

![Scroll Hint Mode desactivado](../images/img-claseUserInterfaces/53-scrollhint-desactivado-label.png)

**Scroll Hint Mode activado**

![Scroll Hint Mode activado](../images/img-claseUserInterfaces/54-scrollhint-activado-label.png)

## Sub Viewport Container

Tipo de Container usado para mostrar el contenido de un `SubViewport`.

El `SubViewportContainer` es un tipo de Container diseñado para mostrar el contenido renderizado por un `SubViewport` dentro de la interfaz de usuario. Su función es actuar como un contenedor visual para la salida del `SubViewport`, permitiendo integrar escenas 2D o 3D en la UI.

El `SubViewportContainer` puede ajustar automáticamente el tamaño del `SubViewport` al tamaño del propio container, si tiene activada su propiedad `Stretch`.

Además, el `SubViewportContainer` puede reenviar los eventos de entrada (mouse, teclado y pantalla táctil) al `SubViewport`, permitiendo que el usuario interactúe directamente con el contenido mostrado dentro del contenedor.

![Concepto de SubViewportContainer](../images/img-claseUserInterfaces/55-subviewportcontainer-concepto.png)

**Propiedades:**

- **Stretch:** Cuando está activada, el tamaño del `SubViewport` se ajusta automáticamente al tamaño del `SubViewportContainer` (y ya no se puede cambiar a mano).
- **Stretch Shrink:** Define el factor de reducción utilizado cuando `Stretch` está habilitado. Un valor mayor reduce la resolución interna con la que se renderiza el `SubViewport`.
- **Mouse Target:** Define quién recibe el mouse: si está desactivada, lo reciben los controles que están dentro del `SubViewport`; si está activada, lo recibe el propio `SubViewportContainer`.

### Ejemplo Práctico

Para ver un ejemplo del funcionamiento de `SubViewportContainer`, vamos a crear un `SubViewport` e insertarlo como hijo al container.

Luego, dentro del `SubViewport`, se crea un `Node3D` al que se le agregan un `MeshInstance3D`, un `Camera3D` y, para que el objeto se vea iluminado, una `DirectionalLight3D` y un `WorldEnvironment`. La cámara renderiza la escena 3D contenida en el `SubViewport`.

Finalmente, el `SubViewportContainer` se encarga de mostrar en la interfaz de usuario el contenido renderizado por el `SubViewport`, permitiendo visualizar la escena 3D como si fuera un elemento más de la UI.

![Crear los nodos del SubViewport](../images/img-claseUserInterfaces/56-subviewportcontainer-crear-nodos.png)

![MeshInstance3D y Camera3D dentro del SubViewport](../images/img-claseUserInterfaces/57-subviewportcontainer-mesh-camera.png)

Una vez creados el `SubViewportContainer` y sus nodos hijos, se insertan como hijos del nodo `Control` ubicado dentro del `CanvasLayer` de la escena principal del juego.

![SubViewportContainer dentro del Control principal](../images/img-claseUserInterfaces/60-subviewportcontainer-resultado.png)

En el `SubViewportContainer` se activó `Stretch`, se le dio un tamaño mínimo (`Custom Minimum Size`) de 250 × 250 y el Anchor Preset `Top Right`.

![SubViewportContainer: Stretch activado, tamaño mínimo 250 × 250 y Top Right](../images/img-claseUserInterfaces/58-subviewportcontainer-insertar-control.png)

**Resultado**

![Cubo 3D del SubViewport en la esquina superior derecha](../images/img-claseUserInterfaces/59-subviewportcontainer-viewport.png)

> Como vemos, el contenido del `SubViewport` puede visualizarse en la esquina derecha de la pantalla (ya que el Anchor Preset del `SubViewportContainer` es `Top Right`).

## TabContainer

Un contenedor que crea una pestaña para cada control hijo, mostrando solo el control de la pestaña activa.

El Control `TabContainer` organiza los controles hijos en una vista de pestañas, creando una pestaña para cada uno. El control correspondiente a la pestaña activa se hace visible, mientras que todos los demás controles hijos se ocultan.

En caso de que se use otro Container como control hijo, cuando la pestaña activa se hace visible, se verán todos los controles que ese Container tiene como hijos.

![Estructura de TabContainer](../images/img-claseUserInterfaces/62-tabcontainer-estructura.png)

![Demo de TabContainer](../images/img-claseUserInterfaces/61-demo-tabcontainer.gif)

**Propiedades:**

- **Tab Alignment:** Controla dónde se posicionan los botones de las pestañas horizontalmente (a la izquierda `Left`, al centro `Center`, o a la derecha `Right`).
- **Current Tab:** Índice numérico de la pestaña que está activa y visible en este momento (empezando desde el 0 para la primera).
- **Tabs Position:** Define si la barra de botones se muestra arriba (`Top`) o abajo (`Bottom`) del panel de contenido.
- **Clip Tabs:** Si se activa y las pestañas no entran en el ancho del contenedor, se ocultan las que sobran y aparecen dos flechas para navegar entre ellas.
- **Tabs Visible:** Si se desactiva, oculta por completo la barra de pestañas, dejando solo el panel de contenido.
- **All Tabs in Front:** Está obsoleta: en las versiones actuales de Godot ya no tiene efecto, porque las pestañas siempre se dibujan al frente.
- **Switch on Drag Hover:** Si se arrastra un archivo o un nodo del juego con el mouse y se sostiene encima de una pestaña inactiva, esta se abrirá automáticamente.
- **Drag to Rearrange Enabled:** Permite al jugador hacer clic izquierdo sostenido sobre una pestaña y arrastrarla hacia los lados para cambiar su orden.
- **Tabs Rearrange Group:** Un ID numérico para agrupar diferentes `TabContainers`. Si comparten el mismo número (y tienen activado `Drag to Rearrange Enabled`), el jugador puede arrastrar una pestaña de un contenedor y meterla en otro. Con `-1` queda desactivado.
- **Use Hidden Tabs For Minimum Size:** Si está activo, el tamaño mínimo de todo el contenedor se calculará basándose en la pestaña que tenga más contenido adentro, aunque no sea la que se está viendo en ese momento, evitando que la interfaz cambie de tamaño bruscamente al cambiar pestaña.
- **Tab Focus Mode:** Define cómo puede interactuar el teclado o el gamepad con las pestañas (`All` permite seleccionarlas con flechas o botón Tab, `Click` solo con el mouse, o `None`).
- **Deselect Enabled:** Permite que, si se hace click en la pestaña que ya está activa, esta se deseleccione y el panel quede sin ninguna pestaña activa.

![Propiedades de TabContainer](../images/img-claseUserInterfaces/63-tabcontainer-propiedades-a.png)

**Propiedades de Tab (individuales):**

`TabContainer` también permite modificar propiedades de cada pestaña individualmente. Permite asignarles un título (`Title`), un icono (`Icon`), y definir si la pestaña está desactivada (`Disabled`) y/o escondida (`Hidden`).

- **Disabled:** Cuando se desactiva una pestaña, el botón sigue siendo visible en la barra, pero se vuelve gris y no se puede clickear. Esto puede ser usado, por ejemplo, para mostrarle al jugador opciones que existen pero que no están disponibles en ese momento.
- **Hidden:** Cuando se oculta una pestaña, esta desaparece por completo de la vista del usuario. El botón de la pestaña se vuelve invisible y el usuario no puede hacer click en él.

![Propiedades individuales de cada Tab](../images/img-claseUserInterfaces/64-tabcontainer-tab-propiedades.png)

## Ejemplo Práctico con Containers

Para nuestro ejemplo, agregamos un `PanelContainer` como hijo al nodo `Control`. Este `PanelContainer` tendrá a su vez de hijo un `VBoxContainer` que contiene los nodos Label `LabelReloj` (contador de tiempo) y `LabelPuntos` (contador de puntos) como hijos. El `VBoxContainer` los organiza verticalmente de forma automática.

![Jerarquía del ejemplo con PanelContainer y VBoxContainer](../images/img-claseUserInterfaces/66-containers-ejemplo-inspector.png)

Al `PanelContainer` se le aplicó un Anchor Preset `Top Left` (por lo que estará ubicado en la punta superior izquierda) y se le aplicó un Offset de 10px en `Left` y 10px en `Top` para alejarlo ligeramente de la esquina de la pantalla.

![Inspector del PanelContainer con los Offsets aplicados](../images/img-claseUserInterfaces/65-containers-ejemplo-jerarquia.png)

**Resultado**

![Demo del ejemplo con LabelReloj y LabelPuntos](../images/img-claseUserInterfaces/67-demo-containers-ejemplo.gif)

---

Si bien se puede modificar el aspecto visual de los Containers y de los nodos de UI desde la sección `Theme Overrides` del inspector, también existe una manera de modificar todo el aspecto visual de los elementos de la UI, facilitando mantener la consistencia visual en la interfaz del proyecto.

Para esto, se hace uso del **Sistema de Themes de Godot** (Theme System).

![Transición al Theme System](../images/img-claseUserInterfaces/68-transicion-theme-system.png)
