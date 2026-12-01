# Theme System

El Theme System de Godot es el sistema encargado de definir la apariencia visual de los controles de la UI.

Mediante un Theme, es posible personalizar de forma centralizada aspectos como colores, fuentes, estilos de paneles (StyleBox), márgenes y otros recursos gráficos, logrando una apariencia uniforme en todo el proyecto.

Su principal ventaja es que permite modificar el aspecto de múltiples controles desde un único recurso, sin necesidad de configurar cada nodo individualmente. De esta manera, si se cambia un elemento del Theme, todos los controles que lo utilicen se actualizarán automáticamente.

## Creando un nuevo theme

Para crear un nuevo Theme, se deben realizar los siguientes pasos:

1. Seleccionar el nodo `Control` (o el nodo `Control` raíz de la interfaz).
2. En el Inspector, localizar la sección `Theme`.
3. Hacer clic sobre el desplegable de la propiedad `Theme`.
4. Seleccionar `New → Theme`. Se creará un nuevo recurso Theme y quedará asignado al nodo.
5. Hacer clic sobre el recurso Theme para abrir el editor y comenzar a personalizar sus propiedades.

![Pasos para crear un nuevo Theme](../images/img-claseUserInterfaces/70-crear-theme-default-scale.png)

> `Default Base Scale` define la escala base utilizada por el Theme para adaptar el tamaño de sus recursos visuales a distintas resoluciones y densidades de píxeles. Por defecto tiene un valor de `0.0`, lo que indica que Godot usa la escala predeterminada del proyecto o sistema.

![Default Base Scale del Theme](../images/img-claseUserInterfaces/69-crear-theme-pasos.png)

### El panel de edición

Cuando se hace clic en el Theme en el Inspector, se muestra el panel de edición de Themes. En este, se puede modificar aspectos del tema haciendo clic en el `Control Picker` y después el Control que se desea editar.

![Panel de edición de Themes](../images/img-claseUserInterfaces/71-panel-edicion-theme.png)

Al hacer clic en el `Control Picker` y después el Control que se desea editar, vemos que en el cuadro derecho (Editor de Temas) aparecen todos los estados visuales para ese Control en cuestión. En este caso, modificaremos el control `Button`.

![Demo del Control Picker seleccionando Button](../images/img-claseUserInterfaces/72-demo-control-picker-button.gif)

### Pestaña de colores

En la pestaña de configuración de colores (`clr`) del Editor de Temas, se agrupan todas las propiedades que modifican exclusivamente los colores del texto, contornos e iconos de un nodo de la interfaz de usuario. En este caso, se ven los colores del nodo `Button`.

La función principal de esta pestaña es permitir cambiar el color de la letra según lo que esté haciendo el jugador en tiempo real.

Por ejemplo, si se cambia el `font_color`, se modifica el color del texto dentro del botón cuando el botón está quieto, mientras que si se modifica el `font_pressed_color`, se modifica el color del texto dentro del botón cuando el jugador lo presiona.

![Pestaña de configuración de colores](../images/img-claseUserInterfaces/73-theme-colores-tab.png)

### Pestaña de constantes

En la pestaña de configuración de Constantes (`.c`) se agrupan todas las propiedades numéricas fijas (en píxeles) que controlan los espacios, proporciones y dimensiones internas de un nodo de la UI.

- **align_to_largest_stylebox:** Evita que los textos o elementos internos vibren o se muevan de lugar al cambiar de estado (como al pasar el mouse), alineándose siempre con el fondo de mayor tamaño.
- **h_separation:** Define la distancia horizontal en píxeles que separa los elementos internos de un nodo.
- **icon_max_width:** Establece un límite al ancho máximo (en píxeles) que puede ocupar un icono, evitando que imágenes muy grandes deformen el contenedor.
- **line_spacing:** Controla la separación vertical (en píxeles) entre los renglones de un texto cuando este se divide en varias líneas.
- **outline_size:** Determina el grosor en píxeles del contorno de las letras (si el valor es 0, el contorno se oculta).

![Pestaña de configuración de constantes](../images/img-claseUserInterfaces/74-theme-constantes-tab.png)

### Pestaña de fuentes

En la pestaña de configuración de Fuentes (`T`) se agrupan las propiedades que permiten asignar archivos de tipografía específicos a un nodo de la interfaz de usuario.

Mediante la propiedad `font`, es posible asignarle una fuente (con un `FontFile`) a un solo tipo de control en particular. En este caso, si se aplicara un `FontFile` al nodo `Button`, esta fuente SOLO se aplicaría al texto dentro de los nodos de tipo `Button`.

![Pestaña de configuración de fuentes](../images/img-claseUserInterfaces/75-theme-fuentes-tab.png)

### Pestaña de tamaños de fuente

En la pestaña de configuración de Tamaños de Fuente (`tT`) se agrupan las propiedades numéricas que controlan las dimensiones del texto (en píxeles) de un nodo de la interfaz de usuario.

Al igual que con la pestaña anterior, los cambios al tamaño de fuente en esta pestaña se aplicarán SOLO al nodo que estamos editando. Es decir, si aumentamos el tamaño del font mientras estamos editando el nodo `Button` (como en el ejemplo), el cambio solo se verá reflejado en el texto de los nodos `Button`.

![Pestaña de configuración de tamaños de fuente](../images/img-claseUserInterfaces/76-theme-tamano-fuente-tab.png)

### Pestaña de iconos

En la pestaña de configuración de Iconos se agrupan las propiedades que permiten asignar recursos visuales o texturas a un nodo de la interfaz de usuario.

- **icon:** Es el contenedor donde se arrastra y suelta un archivo de imagen (como un recurso `Texture2D` en formatos `.png` o `.svg`). El gráfico asignado aquí se aplicará como la imagen predeterminada SOLO para el tipo de nodo que se esté editando (en este caso, `Button`).

![Pestaña de configuración de iconos](../images/img-claseUserInterfaces/77-theme-iconos-tab.png)

### Pestaña de estilos (StyleBoxes)

En la pestaña de configuración de Estilos se agrupan las propiedades que definen el diseño del fondo, los bordes y las texturas de un nodo de la UI.

Su función principal es controlar la apariencia estructural y el "cuerpo" del contenedor mediante el uso de recursos llamados `StyleBoxes`.

Al igual que las pestañas de colores (`clr`), estos contenedores de estilo reaccionan en tiempo real según el estado en el que se encuentre el componente.

![Introducción a la pestaña de estilos](../images/img-claseUserInterfaces/78-theme-estilos-intro.png)

A continuación, veremos paso por paso cómo diseñar la estructura visual del Theme.

**Paso 1: Crear o Asignar el StyleBox**

1. Buscar el estado que se quiere modificar (`normal`, `hover`, etc.).
2. Hacer clic en el botón `+` al lado del nombre del estado.
3. En el espacio donde dice `<empty>`, hacer clic en la flecha desplegable.
4. Elegir el tipo de fondo que se desea aplicar.

En este caso, se aplicará `New StyleBoxFlat`, que permite crear un fondo liso, cambiar el color, redondear las esquinas, ponerle bordes y añadir sombras.

<div class="imagenes-dobles">
  <img src="../images/img-claseUserInterfaces/79-theme-estilos-paso1-a.png" alt="Paso 1: crear StyleBox, parte A">
  <img src="../images/img-claseUserInterfaces/80-theme-estilos-paso1-b.png" alt="Paso 1: crear StyleBox, parte B">
</div>

**Paso 2: Editar el Diseño del Estado**

1. Una vez que se selecciona, por ejemplo, `StyleBoxFlat`, se ve que el recuadro gris cambia de color.
2. Hacer clic sobre el fondo que se acaba de crear (en este caso `StyleBoxFlat`).
3. Se despliega un submenú de opciones de edición para ese estado específico.
4. Aplicar el diseño deseado al estado del control.

![Demo del Paso 2: editar el diseño del estado](../images/img-claseUserInterfaces/81-demo-theme-estilos-paso2.gif)

## Copy/Paste entre estados

De esta manera, logramos aplicar un estilo visual a los controles `Button`. Sin embargo, este nuevo estilo visual solo está asociado al estado `normal`. Esto significa que cuando el `Button` esté en otro estado diferente (por ejemplo, cuando se le hace hover con el mouse o cuando se hace clic), este volverá a su estado default.

Pero no es necesario configurar cada uno de los estados desde el principio. Podemos simplificar el proceso por medio de Copy y Paste.

<div class="imagenes-dobles">
  <img src="../images/img-claseUserInterfaces/83-theme-resultado-normal-b.png" alt="Resultado del estado normal, parte B">
  <img src="../images/img-claseUserInterfaces/82-theme-resultado-normal-a.png" alt="Resultado del estado normal, parte A">
</div>

Una vez que esté configurado por completo el aspecto visual del estado normal, hacer clic en la flecha desplegable al lado de `StyleBoxFlat` del estado `normal` y seleccionar `Copy`.

![Instrucciones Copy/Paste, parte A](../images/img-claseUserInterfaces/84-theme-copypaste-instrucciones-a.png)

Una vez hecho esto, ir al estado en el que se desea aplicar la configuración copiada (en este caso se aplicará en `hover`) y hacer clic en el desplegable `<empty>`. Vemos que hay 2 opciones de pegado disponibles: `Paste` y `Paste as Unique`.

![Instrucciones Copy/Paste, parte B](../images/img-claseUserInterfaces/85-theme-copypaste-instrucciones-b.png)

- **Paste:** pega una referencia al StyleBox copiado, por lo que el nuevo estado y el original comparten el mismo StyleBox. Esto significa que cualquier modificación realizada sobre ese StyleBox en un estado se refleja automáticamente en todos los estados que lo usen.
- **Paste As Unique:** crea una copia independiente del StyleBox copiado. Aunque inicialmente conserva la misma configuración que el StyleBox original, a partir de ese momento ambos son independientes, por lo que las modificaciones realizadas sobre el StyleBox en el nuevo estado no afectarán al original ni viceversa.

En este caso, como queremos que el `Button` tenga un color distinto cuando se le hace hover con el mouse y cuando se le hace clic, seleccionaremos `Paste as Unique` tanto en el estado `hover` como en el estado `pressed`.

Hecho esto, simplemente modificamos los colores de cada estado para que el `Button` tenga un color azul más oscuro cuando se le hace hover con el mouse y que tenga un azul aún más oscuro cuando se presiona.

![Demo del Copy/Paste as Unique aplicado](../images/img-claseUserInterfaces/86-demo-theme-paste-as-unique.gif)

## Aplicar una Fuente al Theme

Para aplicar una fuente al Theme, simplemente se debe arrastrar el archivo de fuente desde la pestaña `FileSystem` a `Default Font` en el Inspector.

Al hacer esto, automáticamente se aplica la fuente a todos los controles que hagan uso del Theme.

![Demo de aplicar una fuente arrastrándola al Theme](../images/img-claseUserInterfaces/87-demo-theme-aplicar-fuente.gif)

La otra opción relacionada a la fuente en el menú Theme del Inspector es `Default Font Size`.

Esta propiedad define el tamaño de fuente predeterminado que utilizarán los controles que empleen el Theme. Por defecto, su valor es `0 px`, lo que indica que se utilizará el tamaño definido por la propia fuente o, en su defecto, el tamaño predeterminado de Godot.

Si se establece un valor mayor que 0, dicho tamaño se aplicará automáticamente a todos los controles que utilicen ese Theme.

![Default Font Size del Theme](../images/img-claseUserInterfaces/88-theme-default-font-size.png)

## Guardar un Theme

Para guardar un recurso Theme en Godot y poder reusarlo en otras escenas o aplicarlo en todo el proyecto, se debe guardar como un archivo independiente con la extensión `.tres`.

Para esto, en el menú Theme del Inspector, hacer clic en la flecha desplegable al lado del icono del arcoíris (donde dice Theme).

En el menú que se despliega, seleccionar `Save` (Guardar) o `Save As` (Guardar como). Seleccionar una carpeta, ponerle un nombre al archivo (ej. `mi_tema.tres`) y hacer clic en Guardar.

<div class="imagenes-dobles">
  <img src="../images/img-claseUserInterfaces/90-theme-guardar-tres-b.png" alt="Guardar el Theme como .tres, parte B">
  <img src="../images/img-claseUserInterfaces/89-theme-guardar-tres-a.png" alt="Guardar el Theme como .tres, parte A">
</div>

## Cargar un Theme

Para cargar (importar) un archivo de tema (`.tres`) que ya está guardado en el proyecto y aplicarlo a un nodo de interfaz, ubicar al archivo en la pestaña `FileSystem`.

Arrastrar el archivo desde el `FileSystem` hasta el nodo `Control` al que se quiere aplicar el Theme, sea en el Viewport o en el Árbol de Nodos. Alternativamente, se puede arrastrar al menú Theme en el Inspector del Control.

![Demo de cargar un Theme guardado](../images/img-claseUserInterfaces/91-demo-theme-cargar.gif)

## Theme Overrides

Los Theme Overrides permiten modificar la apariencia de un control específico sin alterar el Theme original ni afectar al resto de la interfaz. Desde la sección `Theme Overrides` del Inspector es posible sobrescribir propiedades como colores, fuentes, iconos, StyleBox y constantes, aplicando cambios únicamente al nodo seleccionado.

Esta característica es útil cuando un control necesita un aspecto diferente al resto de la interfaz, manteniendo al mismo tiempo el mismo Theme base para los demás controles.

![Concepto de Theme Overrides](../images/img-claseUserInterfaces/92-theme-overrides-concepto.png)

**Demostración:** Como se puede observar, mediante el uso de Theme Overrides, podemos cambiar el aspecto visual de un solo elemento sin modificar el del resto.

En este ejemplo, únicamente el elemento seleccionado recibe una configuración diferente, mientras que los demás continúan utilizando el estilo definido por el tema principal.

Esto permite realizar personalizaciones puntuales, como cambiar colores, fuentes, o StyleBox, sin perder la consistencia visual del resto de la UI ni modificar el Theme original.

![Demo de Theme Overrides aplicado a un solo elemento](../images/img-claseUserInterfaces/93-demo-theme-overrides.gif)

**Deshacer un Override:** para deshacer un Theme Override, simplemente se debe desmarcar el CheckBox al lado de la propiedad modificada.

Al hacerlo, el control deja de usar el valor personalizado y vuelve a heredar automáticamente la configuración definida en el Theme principal.

![Demo de deshacer un Theme Override](../images/img-claseUserInterfaces/94-demo-theme-overrides-deshacer.gif)
