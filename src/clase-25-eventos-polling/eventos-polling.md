# Eventos Vs. Polling

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Distinguir los paradigmas de entrada por polling y por eventos.
> - Elegir el enfoque adecuado según el tipo de interacción.
> - Implementar ambos enfoques en Godot con un Input Manager.
>
> **Requisitos previos:** manejo básico de GDScript (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y del ciclo `_process`/`_physics_process` (ver [Tutorial de Movimiento en Godot](../clase-13-movimiento-godot/introduccion.md)).

## Input Manager: Polling Vs. Eventos

La gestión de entradas en arquitecturas de software para videojuegos se divide en dos paradigmas fundamentales de captura:

- **Polling (Muestreo Cíclico)**: En cada frame (`_process` o `_physics_process`) el juego pregunta si una tecla o botón está en un estado, por ejemplo con `Input.is_action_pressed("saltar")`. La respuesta vale para ese instante exacto.
- **Eventos (Arquitectura Reactiva)**: El juego no pregunta; Godot avisa solo cuando algo cambia (una tecla pasa de levantada a presionada). Recibe la entrada del sistema operativo y la reparte por el árbol de escenas como un objeto `InputEvent`, llamando a funciones como `_input(event)` o `_unhandled_input(event)`.

## Criterios de Selección: ¿Cuándo usar Polling o Eventos?

- **Uso de Polling**: Movimientos que duran en el tiempo y cambian constantemente de valor. Ejemplo: Mover la palanca analógica de un joystick para caminar o mantener apretadas las flechas del teclado para moverse.
- **Uso de Eventos**: Ideal para acciones discretas, puntuales e instantáneas que no dependen de la tasa de cuadros por segundo (FPS). Ejemplo: La apertura de menús de pausa, la recarga de armas o el ingreso a un inventario.

## La diferencia entre `_input` y `_unhandled_input`

Godot tiene una "línea de prioridad" para repartir los clics y teclas que toca el usuario:

![Flujo de Eventos de Entrada](../images/Imagenes-eventos/image10.png)

1. `_input(event)`: Intercepta el evento de manera prioritaria a nivel global. Cualquier nodo con esta función activa recibirá la entrada antes que el resto de los subcomponentes del sistema.
2. La Interfaz de Usuario (User Interface): Si el evento interseca una región interactiva de la UI, la interfaz lo consume, deteniendo su propagación.
3. `_unhandled_input(event)`: Es la última capa de recepción. Se ejecuta únicamente si ningún componente previo marcó el evento como gestionado (`get_viewport().set_input_as_handled()`). Es la función recomendada para la lógica de los personajes para evitar que se ejecuten acciones del juego de manera accidental al interactuar con menús en pantalla.

Entre la UI y `_unhandled_input` hay dos pasos más, `_shortcut_input` y `_unhandled_key_input`, pensados para atajos de teclado.

## Capas de Abstracción en el Input Map

El Input Map introduce una capa de desacoplamiento entre el hardware físico y la lógica del software mediante Acciones Virtuales (identificadores lógicos).

- **Mapeo Múltiple y Combinaciones**: Permite vincular una única acción lógica (ej. "atacar") a múltiples eventos físicos en paralelo (periféricos de teclado, mouse o gamepads).
- **Zonas Muertas (Deadzones)**: Valores de tolerancia que ignoran los movimientos muy chicos de los sticks analógicos. Sirven para compensar el _stick drift_: un stick gastado que no vuelve justo al centro y "mueve" al personaje solo. Por defecto, cada acción tiene una deadzone de 0.2.

## Centralización y Persistencia mediante Autoload (Pattern Singleton)

Implementar la gestión de entradas mediante un **Autoload** crea una instancia única global que persiste durante todo el ciclo de vida de la aplicación.

- **Centralización de Definiciones**: Elimina la dispersión de cadenas de texto de tipo String (evitando hardcoded strings como "jump" dispersos en múltiples scripts) al centralizarlas en identificadores constantes indexados.
- **Remapeo en Runtime**: Facilita la alteración de la configuración de teclas en pleno tiempo de ejecución de manera centralizada mediante la API InputMap.
- **Persistencia en `user://`**: Carpeta del dispositivo reservada para los datos del usuario. El Autoload gestiona de forma aislada la serialización del perfil del jugador en este directorio para restaurar las preferencias entre sesiones.
