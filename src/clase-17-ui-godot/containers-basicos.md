# Containers Básicos

Los Containers son nodos de la interfaz de usuario (UI) cuya función es organizar automáticamente la posición y el tamaño de los nodos `Control` que contienen. En lugar de posicionar cada elemento manualmente mediante coordenadas, los containers aplican reglas de distribución para crear interfaces ordenadas y adaptables a diferentes resoluciones y tamaños de pantalla.

La principal ventaja del uso de Containers es que estos permiten desarrollar interfaces responsivas, ya que reorganizan sus elementos de forma automática cuando cambia el tamaño de la ventana o la resolución del dispositivo, reduciendo la necesidad de realizar ajustes manuales.

Cuando un nodo `Control` es hijo de un Container, este último pasa a controlar su posición y tamaño, por lo que propiedades como la posición, el tamaño o algunos offsets dejan de poder modificarse manualmente, ya que el container las recalcula según sus propias reglas de distribución.

![Concepto de Containers en Godot](../images/img-claseUserInterfaces/27-containers-concepto.png)

## Principales tipos de containers disponibles en Godot

### AspectRatioContainer

Container que conserva las proporciones de sus controles hijos.

El `AspectRatioContainer` es un tipo de Container que mantiene una relación de aspecto fija para el nodo `Control` que contiene. Su función principal es evitar que el contenido se deforme cuando cambia el tamaño de la ventana o la resolución de la pantalla, ajustando automáticamente sus dimensiones para conservar la proporción establecida.

El `AspectRatioContainer` puede ampliar o reducir el tamaño de su contenido según el espacio disponible, respetando siempre la relación de aspecto configurada.

![Concepto de AspectRatioContainer](../images/img-claseUserInterfaces/28-aspectratiocontainer-concepto.png)

**Propiedades:**

- **Ratio:** Define la relación de aspecto que el container debe mantener para su contenido. Este valor se expresa como una proporción entre el ancho y la altura. Por ejemplo, un valor de `1.0` representa una relación 1:1, mientras que `1.7778` corresponde aproximadamente a 16:9.
- **Stretch Mode:** Determina cómo el contenido se ajusta al espacio disponible respetando la relación de aspecto configurada. Sus opciones son `Width Controls Height`, `Height Controls Width`, `Fit` (entra completo en el container) y `Cover` (cubre todo el container aunque se recorte).
- **Alignment Horizontal:** Controla la alineación horizontal del contenido cuando queda espacio libre. Permite alinearlo al inicio, al centro o al final del contenedor.
- **Alignment Vertical:** Controla la alineación vertical del contenido cuando existe espacio libre. Permite ubicar el contenido en la parte superior, centrado o en la parte inferior del contenedor.

![Demo de AspectRatioContainer](../images/img-claseUserInterfaces/29-demo-aspectratiocontainer.gif)

### Box Container

Un contenedor que organiza sus controles hijos horizontal o verticalmente, reorganizándolos automáticamente cuando cambia su tamaño mínimo.

![Estructura de BoxContainer: HBoxContainer y VBoxContainer](../images/img-claseUserInterfaces/32-boxcontainer-alignment.png)

**Propiedades:**

- **Alignment:** Determina cómo se alinean los elementos hijos dentro del espacio disponible del contenedor, cuando existe espacio libre que no está siendo ocupado por los controles. En un `HBoxContainer`, la alineación se realiza horizontalmente (izquierda, centro o derecha), mientras que en un `VBoxContainer`, la alineación se realiza verticalmente (arriba, centro o abajo).
  - **Begin:** Alinea los elementos al inicio del contenedor (izquierda en `HBoxContainer` o arriba en un `VBoxContainer`).
  - **Center:** Centra los elementos dentro del espacio disponible.
  - **End:** Alinea los elementos al final del contenedor (derecha en `HBoxContainer` o abajo en un `VBoxContainer`).

![Propiedad Alignment de BoxContainer](../images/img-claseUserInterfaces/30-boxcontainer-estructura.png)

- **Separation:** Determina el espacio entre los elementos del BoxContainer, en píxeles.

![Demo de BoxContainer](../images/img-claseUserInterfaces/31-demo-boxcontainer.gif)

### Center Container

El `CenterContainer` es un contenedor que mantiene los controles hijos en su centro. A diferencia de otros containers, no organiza los elementos en filas o columnas, sino que los posiciona en el centro del contenedor, tanto horizontal como verticalmente.

![Ejemplo de CenterContainer](../images/img-claseUserInterfaces/34-centercontainer-ejemplo.png)

Este container es útil cuando se desea que un elemento permanezca centrado independientemente del tamaño de la ventana o de la resolución de la pantalla. Por ejemplo, es común utilizarlo para centrar mensajes en menús principales y pantallas de pausa.

Para poder usar este control para dejar un elemento de la UI en el centro de la pantalla y que este quede centrado cuando se modifica el tamaño de la pantalla, se debe configurar el Anchor Preset como `Full Rect`, ya que esto hace que el `CenterContainer` cubra toda la pantalla.

> ![Estructura de CenterContainer](../images/img-claseUserInterfaces/33-centercontainer-estructura.png)
> En este ejemplo, vemos cómo el nodo `Button` hijo del `CenterContainer` queda ubicado automáticamente en el centro del container.

### Flow Container

Un contenedor que organiza automáticamente sus nodos `Control` en una secuencia horizontal o vertical y, cuando no hay espacio suficiente, los distribuye en una nueva fila o columna.

A diferencia de un `BoxContainer`, que mantiene todos los elementos en una única fila/columna, `FlowContainer` adapta la distribución según el espacio disponible, haciendo que los controles "salten" a la siguiente línea cuando es necesario. Existen dos variantes: `HFlowContainer` y `VFlowContainer`.

**VFlowContainer**

![Demo de VFlowContainer](../images/img-claseUserInterfaces/35-demo-flowcontainer-a.gif)

**HFlowContainer**

![Demo de HFlowContainer](../images/img-claseUserInterfaces/36-demo-flowcontainer-b.gif)

**Propiedades:**

- **Alignment:** Permite establecer cómo se alinean los elementos dentro de cada fila o columna cuando existe espacio libre. Los valores disponibles son `Begin` (alinea los elementos al inicio), `Center` (centra los elementos) y `End` (los alinea al final).
- **Horizontal Separation:** Especifica el espacio horizontal que habrá entre los elementos del container.
- **Vertical Separation:** Especifica el espacio vertical entre las filas o columnas generadas por el `FlowContainer`.
- **Reverse Fill:** Invierte el orden en que se distribuyen los elementos dentro del container. En un `HFlowContainer` los controles pueden comenzar desde la derecha hacia la izquierda, mientras que en un `VFlowContainer` pueden distribuirse desde abajo hacia arriba.

### Foldable Container

Un contenedor que permite agrupar otros nodos `Control` dentro de una sección que puede expandirse o contraerse. Cuando está expandido, muestra todos los elementos que contiene; cuando está contraído, oculta su contenido y solo deja visible el encabezado o la barra de título.

Se debe tener en cuenta que, para organizar los elementos agregados al `FoldableContainer`, es recomendable insertar como hijo otro Container, que será el encargado de distribuir automáticamente los controles dentro de la sección que puede expandirse y contraerse.

En particular, es recomendable insertar `BoxContainer` como hijo del `FoldableContainer`, ya que este permite organizar automáticamente los controles en forma horizontal o vertical dentro de la sección desplegable.

**Estructura**

![Estructura de FoldableContainer](../images/img-claseUserInterfaces/37-foldablecontainer-estructura.png)

![Demo de FoldableContainer](../images/img-claseUserInterfaces/38-demo-foldablecontainer.gif)

### GridContainer

Un contenedor que organiza sus nodos `Control` en un diseño de cuadrícula.

El `GridContainer` es un tipo de Container que organiza automáticamente los nodos `Control` en una cuadrícula, distribuyéndolos en filas y columnas.

**Propiedades:**

- **Columns:** Propiedad que define la cantidad de columnas. A partir de ese valor, Godot distribuye automáticamente los controles de izquierda a derecha y, al completar una fila, continúa ubicando los siguientes elementos en la fila inferior. El número de filas se genera automáticamente según la cantidad de controles contenidos.
- **Separation:** Propiedad que define la separación entre los elementos en la cuadrícula en píxeles. `H Separation` define la separación horizontal, mientras que `V Separation` define la separación vertical.

**Estructura**

![Estructura de GridContainer](../images/img-claseUserInterfaces/39-gridcontainer-estructura.png)

![Demo de GridContainer](../images/img-claseUserInterfaces/40-demo-gridcontainer.gif)

### SplitContainer

Un contenedor que organiza controles hijo horizontal o verticalmente y proporciona agarradores para ajustar las proporciones de división entre ellos.

**Propiedades:**

- **Split Offsets:** Define la posición inicial de los divisores del `SplitContainer`. Cada valor representa la distancia, en píxeles, desde el inicio del contenedor hasta un divisor.
- **Collapsed:** Permite contraer una de las secciones del `SplitContainer`, haciendo que la otra ocupe la mayor parte del espacio disponible.
- **Dragger Visibility:** Controla la visibilidad del divisor (dragger) que el usuario puede arrastrar para cambiar el tamaño de las secciones. Puede configurarse para que el divisor esté siempre visible, se oculte o solo aparezca cuando sea necesario.
- **Dragging Enabled:** Determina si el `SplitContainer` permite o no que el usuario modifique el tamaño de sus secciones arrastrando el divisor.
- **Touch Dragger Enabled:** Determina si el divisor (dragger) puede manipularse mediante gestos táctiles en dispositivos con pantalla táctil, como teléfonos móviles o tabletas. Esta propiedad es útil para garantizar que el `SplitContainer` pueda usarse tanto con mouse como con pantallas táctiles.
- **Drag Area:** Las propiedades de Drag Area permiten ajustar la zona interactiva del divisor.
  - **Margin Begin** y **Margin End** definen el margen aplicado al inicio y al final del área de arrastre del divisor.
  - **Offset** desplaza el área de arrastre respecto a la posición del divisor sin modificar la posición real del separador. Es útil cuando se busca que la zona que detecta el click no coincida exactamente con el centro del divisor.

![Propiedades de SplitContainer](../images/img-claseUserInterfaces/41-splitcontainer-propiedades.png)

Tener en cuenta que `SplitContainer` puede también tener de hijo a controles Container. En este ejemplo, se usa un `SplitContainer` para separar a un `Button` de un `VBoxContainer` que a su vez tiene de hijo a dos `Buttons` y un `Label`.

**Estructura**

![Ejemplo de SplitContainer con VBoxContainer, jerarquía](../images/img-claseUserInterfaces/42-splitcontainer-ejemplo-a.png)

**Resultado**

![Ejemplo de SplitContainer con VBoxContainer, resultado](../images/img-claseUserInterfaces/43-splitcontainer-ejemplo-b.png)

![Demo de SplitContainer con VBoxContainer](../images/img-claseUserInterfaces/44-demo-splitcontainer-vboxcontainer.gif)
