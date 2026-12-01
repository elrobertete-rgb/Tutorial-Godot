# Inputs

Los controles VR cuentan con varios inputs universales.

Los más comunes son:

- **Trigger** (gatillo del dedo índice), que se usa principalmente para disparar o seleccionar menús.
- El **Grip** (botón de agarre lateral en la empuñadura), ideal para sujetar objetos o cerrar el puño.
- Los **Sticks** analógicos, que permiten el movimiento y la rotación de la cámara.
- Y un conjunto de **Botones** de acción frontales para comandos secundarios.

***Controles del Meta Quest***

![Controles del Meta Quest](../images/img-claseVR/54-controles-meta-quest.png)

## Input Map

Volviendo a Godot, si ya desarrollaste juegos con este motor anteriormente, entonces ya estás familiarizado con el **Input Map**.

Si no, esta es una herramienta central que permite abstraer las entradas del usuario.

En lugar de programar botones específicos en tu código, creás acciones abstractas, como "saltar" por ejemplo, y les asignás teclas o botones.

Podés ver, por ejemplo, cómo se le asigna "espacio" o "arriba" para la acción de "saltar".

![Ejemplo de Input Map](../images/img-claseVR/55-input-map-ejemplo.png)

## XR Action Map

Para juegos XR, Godot no usa el Input Map anterior, sino que cuenta con uno específico para realidad extendida y es el **XR Action Map**.

Es un sistema de Godot que funciona como un traductor universal entre los controles físicos de realidad virtual y las acciones de tu juego.

Como en el caso anterior, vos creás acciones con nombres personalizados, y el Action Map se encarga de vincular esas acciones a los botones reales de los distintos dispositivos XR.

Lo encontrás en el panel de abajo del editor, en la pestaña **OpenXR Action Map** (se guarda en el archivo `openxr_action_map.tres`).

![Ejemplo de XR Action Map](../images/img-claseVR/56-xr-action-map-ejemplo.png)

### ¿Y por qué no usamos el Input Map para XR?

La idea original de Godot era usar el Input Map también para juegos XR, y de hecho, no descartan evaluar esta idea nuevamente en el futuro.

Sin embargo, actualmente, no usamos el Input Map tradicional de Godot para XR porque, aunque se parecen en teoría, sus filosofías y arquitecturas internas son completamente incompatibles.

El sistema tradicional de Godot fue diseñado para pantallas y gamepads comunes, mientras que la Realidad Virtual (a través de OpenXR) requiere una infraestructura mucho más compleja.

Godot en su documentación nos da cuatro principales razones de esta separación:

- **Tipos de datos complejos:** El Input Map clásico se centra en presionar botones o mover palancas. XR va mucho más allá porque maneja la posición y orientación espacial de las manos (poses) y señales de salida como la vibración háptica, cosas que saturarían y confundirían al usuario promedio de Godot que solo hace juegos tradicionales.
- **Datos ocultos vs. Datos crudos:** Godot tradicional procesa la información "en bruto" directamente del control (raw data). OpenXR, por seguridad y estandarización, oculta los datos crudos y solo le entrega a Godot la acción ya procesada. Intentar mezclarlos causaría errores graves si alguien intenta usar un control VR como un joystick común.
- **Rigidez en tiempo de ejecución:** El Input Map de Godot te permite cambiar los botones en medio del juego (por ejemplo, en un menú de configuración de controles). OpenXR no permite modificar las asignaciones en caliente una vez que la sesión ha iniciado.
- **Identificación de dispositivos:** Godot tradicional identifica los controles por un número de ID (Controlador 1, Controlador 2). En OpenXR, estos IDs no significan nada, ya que se maneja por "rutas" de rastreo (mano izquierda, mano derecha).

## Action Sets

En el OpenXR Action Map de Godot, un **Action Set** (Conjunto de Acciones) es un contenedor lógico que agrupa varias acciones relacionadas (como interactuar, moverse o navegar por menús) para poder activarlas o desactivarlas todas juntas según el contexto del juego.

Por defecto, Godot ya te crea un set inicial llamado `godot` (Godot action set), pero vos podés crear los Action Sets que necesites.

![Crear un Action Set](../images/img-claseVR/57-action-sets-crear.png)

Para crear otro, hacé clic en **Add Action Set**.

![Botón para crear un Action Set](../images/img-claseVR/58-action-sets-boton-crear.png)

Características de un action set:

![Nombre interno, legible y prioridad](../images/img-claseVR/59-nombre-interno-legible-prioridad.png)

El **nombre interno** es el identificador que usa el motor y tu código para referenciar este grupo de acciones. Debe ser técnico, simple y sin espacios ni caracteres especiales (por ejemplo, usando snake_case). Aunque OpenXR no es tan estricto con esto, algunas plataformas de VR pueden fallar si usás caracteres extraños.

El **nombre legible** está diseñado para los seres humanos y podés mostrarle este nombre directamente al usuario final, por ejemplo, cuando entra a los ajustes del visor para remapear los controles de tu juego. Acá sí podés usar espacios y mayúsculas.

La **prioridad** es un valor numérico que define qué grupo de acciones tiene preferencia sobre otro cuando están activos al mismo tiempo. No lo vamos a usar porque Godot recomienda que para nuestro primer juego XR, usemos un único conjunto de acciones y no complicar el diseño innecesariamente.

## Acciones

Cada acción debe configurarse con un tipo específico según la información que maneja el control.

Los inputs más básicos son **Bool**, utilizado para valores binarios como presionar botones tradicionales, y **Float**, diseñado para entradas analógicas graduales como la presión de los gatillos o grips.

Para movimientos continuos o navegación, se utiliza el tipo **Vector2**, el cual expone los datos de dirección de los thumbsticks o touchpads en dos ejes (X e Y).

Para agregar una acción al set, hacé clic en el **+** de su fila, escribí el nombre interno y el legible, y elegí el tipo en la lista de la derecha.

![Acciones con tipo específico](../images/img-claseVR/60-acciones-tipo-especifico.png)

### Tipos Especiales

La realidad virtual introduce tipos de datos especiales y de salida que no existen en juegos comunes.

El tipo **Pose** se encarga de rastrear la posición y orientación tridimensional de los dispositivos en el espacio real, ofreciendo variantes automáticas según lo que se requiera alinear (como la pose `aim` para apuntar con un arma o `grip` para la sujeción del control).

Finalmente, existe el tipo **Haptic**, el único formato de salida (output) actual, que sirve para enviar señales físicas de vibración a los motores táctiles de los mandos con una intensidad y duración personalizadas.

## Perfiles

Los **Profiles** (o perfiles) son la herramienta que utiliza OpenXR para agrupar las configuraciones de botones, sensores y salidas de un dispositivo específico.

Vos definís el mapa de acciones dentro de un perfil determinado y el sistema se encarga de conectar tus comandos lógicos con el hardware real.

Para agregar un perfil, hacé clic en **Add profile** y elegí el control. Por ejemplo, **Touch controller plus** es el del Meta Quest 3.

![Menú de perfiles OpenXR](../images/img-claseVR/61-perfiles-openxr-menu.png)

Las recomendaciones oficiales de desarrollo sugieren limitar el mapa de acciones únicamente a los perfiles de dispositivos que hayas probado físicamente. Intentar dar soporte a ciegas a cada control existente en el mercado suele ser contraproducente, ya que las plataformas modernas son mucho más eficientes traduciendo un perfil conocido y testeado que procesando configuraciones basadas en suposiciones del desarrollador.

Hay que tener en cuenta que los perfiles de interacción no son estáticos ni definitivos. Debido a la propia naturaleza de OpenXR, no existe una forma 100% certera en el código para saber qué modelo exacto de mando tiene el usuario en las manos (por ejemplo, el perfil de Touch controller abarca desde los mandos de Quest 1 hasta los de Quest Pro).

En la pestaña del perfil, cada mano tiene su lista de inputs. Con el **+** de un input le asignamos una acción:

![Perfil agregado, asignar acciones a cada control](../images/img-claseVR/63-elegir-accion-set-ok.png)

Elegimos una acción del mismo tipo de dato que el input y apretamos **OK**.

![Elegir la acción del set y apretar OK](../images/img-claseVR/62-perfil-agregado-asignar-acciones.png)

### Bool y Float: Tipos intercambiables

Los tipos Bool y Float son especiales porque son los únicos que son intercambiables entre sí. OpenXR se encarga de hacer la conversión de forma automática en el fondo.

Aun así, algunas plataformas de VR no aplican umbrales del todo cómodos al pasar de un gatillo analógico a un Bool.

Por eso, como buena práctica para los gatillos (triggers) y agarres (grips), se recomienda usar el tipo de acción Float en tu mapa y programar tu propio umbral en el código para tener un control más preciso.

La conversión de un tipo al otro funciona en ambas direcciones según lo que necesites en tu juego:

- **Float vinculado a Bool:** Podés asociar un trigger, que devuelve un valor decimal de 0.0 a 1.0, a una acción de tipo Bool como "disparar". Cuando el jugador hunda el gatillo, el sistema aplicará un umbral de presión (threshold) configurado por la plataforma de VR para determinar cuándo se considera "presionado" (true) o "soltado" (false).
- **Bool vinculado a Float:** Si vinculás un botón físico (que solo es true o false) a una acción de tipo Float, el motor traducirá el estado digital a números limpios: 0.0 cuando no esté presionado y 1.0 cuando esté presionado a fondo.

## Simple Controller y Binding Modifier

El **Simple controller** es un perfil genérico y básico que OpenXR ofrece como último recurso para garantizar una compatibilidad mínima si el usuario tiene un hardware desconocido o antiguo. Sin embargo, se queda corto para la mayoría de los juegos de VR, por lo que las plataformas modernas prefieren imitar perfiles más populares (como el Touch controller) antes que usar este sistema tan limitado.

Por otro lado, el **binding modifier** es una herramienta de OpenXR que permite ajustar el comportamiento de los controles desde el editor sin tocar el código. Sirve para calibrar diferencias de hardware, como configurar zonas muertas o umbrales de presión personalizados. Godot los divide en modificadores para todo un perfil (como convertir un stick analógico en botones de cruceta d-pad) y modificadores para vínculos individuales (como definir la sensibilidad exacta de un gatillo).

Para este prototipo no entraremos más en profundidad en la configuración avanzada de inputs. Aunque la documentación aconseja diseñar un mapa a medida para un juego comercial, el action map por defecto que Godot genera automáticamente vincula todos los botones conocidos y es más que suficiente para avanzar rápido sin sobrecomplicar las cosas.

## ¿Y cómo leemos los Inputs?

Para leer los inputs, debemos usar señales o signals.

Las signals son lo que los objetos usan para comunicarse entre sí. Un nodo emite una signal cuando ocurre algo, y otro nodo (o sí mismo) puede ejecutar cierta lógica cuando dicha señal es emitida.

Seleccionamos `XRController3DLeft` y abrimos la pestaña **Signals** (al lado de Inspector). Ahí están las señales que emite el control: para botones (`button_pressed`), floats y vectores.

![Conectar una signal a un botón](../images/img-claseVR/64-signals-conectar-boton.png)

Hacemos doble clic en `button_pressed`, elegimos **Player** (el nodo que tiene el script) y apretamos **Connect**.

![Seleccionar el script y la función](../images/img-claseVR/65-seleccionar-script-funcion.png)

Se crea una función en el script, con `pass` adentro para reemplazar por nuestro código.

![Connect para crear la conexión](../images/img-claseVR/66-connect-crear-funcion.png)

Su parámetro `name` es el nombre de la acción que se apretó, así que podemos preguntar por él:

```gdscript
func _on_xr_controller_3d_left_button_pressed(name: String) -> void:
    if name == "trigger_click":
        print("Gatillo izquierdo apretado")
```

> Para nuestro prototipo, los componentes de Godot XR Tools ya incorporan la lógica necesaria para la mayoría de mecánicas que queremos implementar.
> 
> Aun así, más adelante, vamos a usar esto cuando lleguemos a la creación de una interfaz de usuario.
