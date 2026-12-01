# Phantom Camera

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Instalar y configurar el addon Phantom Camera.
> - Crear cámaras Simple, Framed, Group y de tercera persona.
> - Aplicar screen shake.
>
> **Requisitos previos:** nociones básicas de cámaras y escenas en Godot (ver [Visuales: renderizado, mapas, cámaras e iluminación](../clase-34-sistema-nodos/renderizado-visuales.md)).

## Introducción

En el desarrollo de videojuegos, la cámara cumple un rol fundamental porque determina cómo el jugador percibe el mundo, las acciones y los eventos importantes. Una cámara mal implementada puede generar movimientos incómodos, mareos o una experiencia poco dinámica. En cambio, una cámara bien diseñada mejora la jugabilidad, la sensación de impacto y la inmersión.

Dentro de Godot existe un complemento llamado Phantom Camera que facilita la creación de cámaras avanzadas y cinematográficas sin necesidad de programar sistemas complejos desde cero.

## ¿Qué es Phantom Camera?

Phantom Camera es un addon para Godot 4 inspirado en Cinemachine de Unity.
Su función principal es simplificar el manejo de cámaras dinámicas y cinematográficas dentro de un videojuego.

En lugar de controlar manualmente la posición de la cámara mediante scripts complejos, Phantom Camera permite:

- Seguir personajes
- Realizar transiciones suaves
- Cambiar entre múltiples cámaras
- Enfocar objetos importantes
- Aplicar movimientos cinematográficos
- Controlar prioridades entre cámaras

Esto permite desarrollar sistemas de cámara más profesionales con menos código.

## Problemas de una cámara tradicional

Una cámara básica normalmente:

- Sigue directamente al jugador
- Se mueve de forma rígida
- No posee suavizado
- Cambia instantáneamente entre posiciones

Esto genera:

- Movimientos bruscos
- Sensación poco natural
- Dificultad para mostrar elementos importantes del escenario

Por ejemplo, si el jugador cae rápidamente desde una plataforma, la cámara tradicional puede moverse de manera abrupta y molesta.

## Ventajas de Phantom Camera

**1. Seguimiento suave (Follow Smoothing).** La cámara no se mueve instantáneamente. En lugar de copiar exactamente la posición del jugador:

- Interpola el movimiento
- Genera sensación de fluidez
- Reduce movimientos bruscos

Esto hace que el gameplay se sienta más profesional.

**2. Sistema de prioridades.** Phantom Camera permite tener múltiples cámaras activas al mismo tiempo. Cada cámara posee una prioridad, y la cámara con mayor prioridad toma el control.

Esto es útil para:

- Mostrar jefes
- Enfocar eventos
- Enseñar objetivos
- Crear escenas cinematográficas

Por ejemplo, cuando el jugador entra en una habitación importante, una nueva cámara aumenta su prioridad y la vista se desplaza automáticamente hacia el evento.

**3. Transiciones cinematográficas.** Las cámaras pueden cambiar suavemente mediante:

- Interpolaciones
- Easing
- Blending

Esto evita cambios bruscos de pantalla: en vez de saltar instantáneamente, la cámara se desplaza lentamente hacia el nuevo objetivo.

**4. Cámaras por zonas.** Se pueden crear áreas específicas donde la cámara cambia su comportamiento, modifica el zoom o cambia el ángulo.

## Instalación

**1. Abrir el Asset Store.** Con tu proyecto abierto, entrá a la pestaña **Asset Store**, arriba del editor (al lado de 2D, 3D, Script y Game).

**2. Buscar Phantom Camera.** Escribí "Phantom Camera" en el buscador y elegí el de **ramokz**.

**3. Descargar e instalar.** Tocá **Download** y después **Install**. En la ventana con los archivos a instalar, dejá todo como está y tocá **Install** otra vez.

![Descargar el Addon](../images/Imagenes-PhantomCamera/phantom-camera-assetstore.png)

**4. Activar el plugin.** Instalarlo no lo activa. Andá a **Project → Project Settings**, pestaña **Addons**, y marcá **Enabled** en Phantom Camera. Abajo no tienen que aparecer errores.

![Plugins](../images/Imagenes-PhantomCamera/Activar-Plugin-1.png)

![Plugins](../images/Imagenes-PhantomCamera/Activar-plugin-2.png)

**5. Verificar que funciona.** Volvé a la escena, tocá el **+** (o clic derecho → **Add Child Node**) y buscá `PhantomCamera2D`. Si aparece, quedó instalado.

![Botón + para agregar un nodo](../images/Imagenes-PhantomCamera/instalacion-1.png)

![Buscar PhantomCamera2D](../images/Imagenes-PhantomCamera/instalacion-2.png)

## Aplicación Práctica

A partir de acá se muestra cómo crear, configurar y utilizar los distintos tipos de cámaras que ofrece el plugin Phantom Camera en Godot. La idea es explicar paso a paso el funcionamiento de cada modo de cámara y cómo puede usarse para mejorar la experiencia visual y el gameplay de un videojuego 2D.

Para que no tengas que armar un proyecto desde cero, el autor de este capítulo dejó una versión preliminar de su juego, ya preparada pero sin las cámaras. Así podés seguir el tutorial e ir agregando cada Phantom Camera directamente sobre el proyecto base, viendo los resultados en tiempo real. Igual, sos libre de crear tu propio mundo y usar los sprites y personajes que quieras.

Además, al final del capítulo está la versión completa, con todas las cámaras ya implementadas y funcionando, para que puedas revisarla, compararla con tu trabajo o usarla como referencia si tenés dudas.

Proyecto base, sin cámaras: [descargar desde Drive](https://drive.google.com/file/d/1HCOYHwsbFDHOL6CFbKEgV9YuElXZmY9b/view?usp=sharing)

## Estructura Básica para el funcionamiento de PhantomCamera

**1. Camera2D.** Seleccioná `Game`, tocá el **+**, buscá `Camera2D` y tocá **Create**.

![Paso 1](../images/Imagenes-PhantomCamera/Estructura-basica-paso-1.png)

**2. PhantomCameraHost.** Agregale a `Camera2D` un nodo hijo `PhantomCameraHost`. La `Camera2D` es la cámara real del juego; el `PhantomCameraHost` decide cuál de las Phantom Cameras la controla en cada momento. Sin él, la cámara no sigue al jugador.

![Paso 2](../images/Imagenes-PhantomCamera/Estructura-basica-paso-2.png)

**3. CamerasManager y CameraTriggers.** Dentro de `Game`, agregá dos `Node2D` y renombralos `CamerasManager` y `CameraTriggers`.

![Paso 3](../images/Imagenes-PhantomCamera/Estructura-basica-paso-3.1.png)

![Paso 3](../images/Imagenes-PhantomCamera/Estructura-basica-paso-3.2.png)

El nodo CamerasManager contendrá todas las distintas PhantomCamera2D utilizadas durante el tutorial.

Por otro lado, CameraTriggers almacenará los distintos Area2D encargados de detectar cuándo el jugador entra o sale de determinadas zonas del mapa, permitiendo así realizar las transiciones automáticas entre cámaras mediante cambios de prioridad.
