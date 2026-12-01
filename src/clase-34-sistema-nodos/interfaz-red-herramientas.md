# Interfaz de usuario, red y herramientas

## Interfaz de usuario: controles

### Label / Label3D

`Label` sirve para mostrar texto dentro de una escena, ya sea en 2D con `Label` o en 3D con `Label3D`.

![Textos con Label en la interfaz y un Label3D sobre un cofre en 3D](../images/Imagenes-SistemaNodos/label.png)

Este nodo es muy útil para mostrar información al jugador, como puntuación, vidas, diálogos, nombres de personajes o mensajes dentro del juego.

Algunas propiedades fundamentales de este nodo son `text`, que permite definir el contenido que se mostrará en pantalla, y las propiedades de fuente y tamaño, utilizadas para personalizar la apariencia visual del texto. En el caso de `Label3D`, el texto puede visualizarse directamente dentro del entorno tridimensional formando parte de la escena.

### Button

`Button` sirve para crear botones interactivos dentro de una interfaz.

![Botones normal, presionado, desactivado y con ícono](../images/Imagenes-SistemaNodos/button.png)

Este nodo es muy útil para crear menús, pantallas de pausa, opciones, selección de niveles o cualquier acción que el jugador deba activar mediante un clic o una pulsación.

Algunas propiedades fundamentales de este nodo son `text`, que permite definir el texto que se muestra dentro del botón, y la señal `pressed`, utilizada para ejecutar una acción cuando el botón es presionado. También puede personalizarse visualmente mediante temas, colores, fuentes y tamaños.

### TextureButton

`TextureButton` sirve para crear botones interactivos mediante imágenes o texturas.

![Las tres imágenes de un TextureButton: normal, con el mouse encima y presionado](../images/Imagenes-SistemaNodos/texture-button.png)

Este nodo es muy útil para crear interfaces más visuales y personalizadas, como menús, botones de inventario, íconos interactivos o interfaces estilizadas dentro del juego.

Algunas propiedades fundamentales de este nodo son las texturas de estado, utilizadas para definir la apariencia del botón cuando está normal, presionado o al pasar el cursor, y la señal `pressed`, que permite ejecutar acciones cuando el botón es utilizado. También puede combinarse con otros elementos de interfaz para crear menús más complejos y visuales.

### LineEdit

`LineEdit` sirve para ingresar texto en una sola línea dentro de una interfaz.

![Tres LineEdit: con texto guía, con texto y oculto como contraseña](../images/Imagenes-SistemaNodos/line-edit.png)

Este nodo es muy útil para crear campos de nombre de usuario, contraseñas, buscadores, formularios o entradas de texto simples dentro del juego.

Algunas propiedades fundamentales de este nodo son `text`, que contiene el texto escrito por el usuario, y `placeholder_text`, utilizada para mostrar un texto guía cuando el campo está vacío. También posee señales como `text_changed` y `text_submitted`, que permiten detectar cuando el usuario modifica o envía el texto.

### TextEdit

`TextEdit` sirve para ingresar y editar texto de varias líneas dentro de una interfaz.

![Un TextEdit con varias líneas de texto y barra de desplazamiento](../images/Imagenes-SistemaNodos/text-edit.png)

Este nodo es muy útil para crear cuadros de texto grandes, editores, notas, descripciones, mensajes largos o campos donde el jugador pueda escribir más de una línea.

Algunas propiedades fundamentales de este nodo son `text`, que contiene el texto escrito por el usuario, y `placeholder_text`, utilizada para mostrar un texto guía cuando el campo está vacío. También permite configurar opciones como edición, selección de texto, ajuste de línea y barras de desplazamiento.

### RichTextLabel

`RichTextLabel` sirve para mostrar texto con formato avanzado dentro de una interfaz.

![El BBCode escrito en text y cómo lo muestra el RichTextLabel](../images/Imagenes-SistemaNodos/rich-text-label.png)

Este nodo es muy útil para crear diálogos, descripciones, tutoriales, créditos, mensajes con colores o textos que necesiten distintos estilos visuales.

Algunas propiedades fundamentales de este nodo son `text`, que permite definir el contenido que se mostrará, y `bbcode_enabled`, utilizada para permitir etiquetas de formato como color, negrita o cursiva. También puede mostrar imágenes, enlaces y texto con distintos tamaños o alineaciones dentro del mismo bloque.

### ProgressBar

`ProgressBar` sirve para mostrar una barra de progreso dentro de una interfaz.

![Tres ProgressBar con valores 25, 60 y 100](../images/Imagenes-SistemaNodos/progress-bar.png)

Este nodo es muy útil para representar vida, energía, experiencia, carga de habilidades, progreso de carga o cualquier valor que aumente o disminuya durante el juego.

Algunas propiedades fundamentales de este nodo son `value`, que define el valor actual de la barra, `min_value` y `max_value`, utilizadas para establecer el rango mínimo y máximo. También puede personalizarse visualmente para cambiar su color, tamaño y estilo dentro de la interfaz.

### TextureProgressBar

`TextureProgressBar` sirve para mostrar una barra de progreso personalizada mediante texturas o imágenes.

![Un TextureProgressBar circular y otro horizontal hechos con imágenes](../images/Imagenes-SistemaNodos/texture-progress-bar.png)

Este nodo es muy útil para representar vida, energía, experiencia, carga de habilidades o progreso de carga con un diseño visual más detallado que una `ProgressBar` común.

Algunas propiedades fundamentales de este nodo son `value`, que define el valor actual de la barra, `min_value` y `max_value`, utilizadas para establecer el rango de progreso. También posee propiedades como `texture_progress`, `texture_under` y `texture_over`, que permiten definir las imágenes usadas para la barra, el fondo y la capa superior.

### HSlider / VSlider

`HSlider` y `VSlider` sirven para crear una barra deslizante dentro de una interfaz: `HSlider` es horizontal y `VSlider`, vertical.

![Un HSlider horizontal y un VSlider vertical](../images/Imagenes-SistemaNodos/slider.png)

Este nodo es muy útil para ajustar valores como volumen, brillo, sensibilidad, dificultad o cualquier configuración que necesite modificarse de forma gradual.

Algunas propiedades fundamentales de este nodo son `value`, que define el valor actual del deslizador, `min_value` y `max_value`, utilizadas para establecer el rango permitido. También posee la señal `value_changed`, que permite detectar cuando el usuario modifica el valor.

### ColorPicker

`ColorPicker` sirve para seleccionar colores dentro de una interfaz.

![El selector de colores ColorPicker](../images/Imagenes-SistemaNodos/color-picker.png)

Este nodo es muy útil para crear editores de personajes, personalización de objetos, herramientas de dibujo, configuraciones visuales o cualquier sistema donde el jugador pueda elegir un color.

Algunas propiedades fundamentales de este nodo son `color`, que permite obtener o definir el color seleccionado, y sus opciones de selección, que permiten modificar valores como tono, saturación, brillo y transparencia. También posee señales como `color_changed`, utilizada para detectar cuando el usuario cambia el color.

### ColorPickerButton

`ColorPickerButton` sirve para abrir un selector de colores mediante un botón dentro de una interfaz.

![Un ColorPickerButton con su selector de colores abierto](../images/Imagenes-SistemaNodos/color-picker-button.png)

Este nodo es muy útil para sistemas de personalización, herramientas de edición, configuraciones visuales o cualquier función donde el usuario necesite elegir un color de forma simple.

Algunas propiedades fundamentales de este nodo son `color`, que permite obtener o definir el color seleccionado, y la ventana integrada del selector de color que se abre automáticamente al presionar el botón. También posee señales como `color_changed`, utilizadas para detectar cuando el usuario modifica el color elegido.

## Interfaz de usuario: containers

### VBoxContainer

`VBoxContainer` sirve para organizar automáticamente elementos de interfaz en forma vertical.

![Cuatro botones ordenados uno debajo del otro por un VBoxContainer](../images/Imagenes-SistemaNodos/vbox-container.png)

Este nodo es muy útil para crear menús, listas de opciones, inventarios o grupos de botones ordenados uno debajo del otro sin necesidad de posicionarlos manualmente.

Algunas propiedades fundamentales de este nodo están relacionadas con la separación y alineación de los elementos hijos, permitiendo ajustar el espacio entre los elementos de la interfaz. También reorganiza automáticamente los objetos agregados dentro del contenedor cuando cambia el tamaño de la ventana o la interfaz.

### HBoxContainer

`HBoxContainer` sirve para organizar automáticamente elementos de interfaz en forma horizontal.

![Cinco elementos ordenados uno al lado del otro por un HBoxContainer](../images/Imagenes-SistemaNodos/hbox-container.png)

Este nodo es muy útil para crear barras de botones, menús, indicadores de vida, inventarios o grupos de elementos ubicados uno al lado del otro sin necesidad de posicionarlos manualmente.

Algunas propiedades fundamentales de este nodo están relacionadas con la separación y alineación de los elementos hijos, permitiendo ajustar el espacio entre los elementos de la interfaz. También reorganiza automáticamente los objetos agregados dentro del contenedor cuando cambia el tamaño de la ventana o la interfaz.

### Panel

`Panel` sirve para crear fondos o recuadros visuales dentro de una interfaz.

![Un Panel de pausa con un título y dos botones ubicados a mano](../images/Imagenes-SistemaNodos/panel.png)

Este nodo es muy útil para formar menús, ventanas, cuadros de diálogo, inventarios o secciones visuales que necesiten separar información en pantalla.

Algunas propiedades fundamentales de este nodo son `size`, que permite definir el tamaño del panel, y las propiedades de estilo, utilizadas para modificar su apariencia visual, como color, bordes o fondo. También puede contener otros elementos de interfaz como botones, textos o contenedores.

### PanelContainer

`PanelContainer` sirve para crear un panel visual que además puede contener y organizar otros elementos de interfaz.

![Dos PanelContainer que se ajustan a la cantidad de botones que tienen](../images/Imagenes-SistemaNodos/panel-container.png)

Este nodo es muy útil para crear menús, ventanas, cuadros de diálogo, inventarios o secciones de interfaz con un fondo definido y contenido interno.

Algunas propiedades fundamentales de este nodo son las propiedades de estilo, utilizadas para modificar su apariencia visual, como fondo, bordes o colores. También ajusta automáticamente su tamaño según los elementos que contiene, por lo que suele utilizarse junto con `Label`, `Button`, `VBoxContainer`, `HBoxContainer` u otros nodos de interfaz.

### ScrollContainer

`ScrollContainer` sirve para crear una zona de interfaz con desplazamiento.

![Una lista de 15 niveles dentro de un ScrollContainer con barra de desplazamiento](../images/Imagenes-SistemaNodos/scroll-container.png)

Este nodo es muy útil para mostrar listas largas, inventarios, menús de opciones, textos extensos o cualquier contenido que no entre completo en la pantalla.

Algunas propiedades fundamentales de este nodo son las barras de desplazamiento horizontal y vertical, que permiten moverse por el contenido dentro del contenedor. También puede contener otros nodos de interfaz, como `VBoxContainer`, `HBoxContainer`, `Label` o `Button`, para organizar elementos de forma más cómoda.

### MarginContainer

`MarginContainer` sirve para agregar márgenes alrededor de otros elementos de interfaz.

![Un MarginContainer con sus márgenes marcados alrededor del contenido](../images/Imagenes-SistemaNodos/margin-container.png)

Este nodo es muy útil para separar botones, textos, paneles, imágenes u otros elementos del borde de la pantalla o de otros contenedores, manteniendo una interfaz más ordenada y prolija.

Algunas propiedades fundamentales de este nodo son los márgenes personalizados, que permiten definir el espacio superior, inferior, izquierdo y derecho del contenido. También suele utilizarse junto con otros contenedores como `VBoxContainer`, `HBoxContainer` o `Panel` para organizar mejor los elementos visuales.

### CenterContainer

`CenterContainer` sirve para centrar automáticamente otros elementos de interfaz dentro de una zona determinada.

![Un CenterContainer con un elemento centrado](../images/Imagenes-SistemaNodos/center-container.png)

Este nodo es muy útil para ubicar botones, textos, imágenes, paneles o menús en el centro de la pantalla sin tener que ajustar su posición manualmente.

Algunas propiedades fundamentales de este nodo están relacionadas con la organización automática de sus elementos hijos, permitiendo mantenerlos centrados aunque cambie el tamaño de la ventana o de la interfaz. También suele utilizarse junto con otros nodos como `Panel`, `Button`, `Label` o `TextureRect` para crear interfaces más ordenadas y adaptables.

### GridContainer

`GridContainer` sirve para organizar automáticamente elementos de interfaz en forma de grilla.

![Un inventario de ocho casillas en un GridContainer de cuatro columnas](../images/Imagenes-SistemaNodos/grid-container.png)

Este nodo es muy útil para crear inventarios, menús de selección, galerías de imágenes, listas de objetos o conjuntos de botones distribuidos en filas y columnas.

Algunas propiedades fundamentales de este nodo son `columns`, que permite definir la cantidad de columnas que tendrá la grilla, y la separación entre elementos, utilizada para ajustar el espacio entre cada elemento. También reorganiza automáticamente los elementos hijos cuando cambia el tamaño de la interfaz.

### FlowContainer

`FlowContainer` sirve para organizar automáticamente elementos de interfaz distribuyéndolos según el espacio disponible.

![Un FlowContainer que pasa sus elementos a la fila siguiente cuando se achica](../images/Imagenes-SistemaNodos/flow-container.gif)

Este nodo es muy útil para crear listas dinámicas, galerías, inventarios, conjuntos de botones o interfaces adaptables donde los elementos deban acomodarse automáticamente al cambiar el tamaño de la ventana.

Algunas propiedades fundamentales de este nodo están relacionadas con la separación y alineación de los elementos hijos. También reorganiza automáticamente los elementos en nuevas filas o columnas cuando no hay suficiente espacio disponible dentro del contenedor.

**Para practicarlo:** [User Interface (UI) en Godot](../clase-17-ui-godot/introduccion.md).

## Red

### HTTPRequest

`HTTPRequest` sirve para realizar solicitudes a internet o a un servidor desde una escena.

Este nodo es muy útil para conectar el juego con APIs, descargar información, enviar datos, cargar rankings online, sistemas de login o consultar contenido externo.

Algunas propiedades fundamentales de este nodo son `timeout`, que permite definir cuánto tiempo espera antes de cancelar la solicitud, y la señal `request_completed`, utilizada para detectar cuando la respuesta del servidor fue recibida. También posee funciones como `request()`, que permite enviar la solicitud hacia una dirección específica.

**Para practicarlo:** [Crear un HeatMap en Godot](../clase-14-heatmaps-godot/introduccion-arquitectura.md).

## Herramientas

### Timer

`Timer` sirve para contar un tiempo y avisar cuando termina.

Este nodo es muy útil para disparos con tiempo de espera entre uno y otro, enemigos que aparecen cada cierta cantidad de segundos, cuentas regresivas o cualquier acción que tenga que pasar después de un tiempo.

Algunas propiedades fundamentales de este nodo son `wait_time`, que define cuántos segundos cuenta, `one_shot`, que hace que cuente una sola vez en lugar de repetirse, y `autostart`, que lo hace arrancar solo al empezar la escena. También posee la función `start()`, que inicia la cuenta, y la señal `timeout`, que se emite cuando el tiempo termina.

### Nodos del editor: EditorInspector y EditorFileSystem

Estos dos nodos no se agregan a una escena: no aparecen en **Create New Node** y no existen en el juego exportado. Son las piezas con las que Godot arma su propio editor, como el panel **Inspector** y el panel **FileSystem**. Los usan los **plugins**, que son addons que agregan herramientas al editor, como Dialogue Manager o Phantom Camera. Un plugin accede a ellos por código, a través de `EditorInterface`.

**EditorInspector.** Muestra y permite modificar las propiedades de objetos y recursos, igual que el panel **Inspector**. Es útil para plugins que necesiten un panel propio para editar propiedades, con categorías, recursos y variables editables organizadas.

**EditorFileSystem.** Administra los archivos del proyecto dentro del editor. Es útil para plugins que necesiten detectar cambios, buscar recursos o recorrer carpetas para obtener información sobre escenas, scripts, imágenes y otros recursos del proyecto.
