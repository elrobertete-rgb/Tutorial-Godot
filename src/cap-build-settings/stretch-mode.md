# Modo de escalado — Stretch Mode

El Stretch Mode permite definir cómo se adapta el juego a diferentes tamaños de pantalla y resoluciones.

Esto es importante porque un juego puede ejecutarse en monitores, ventanas o navegadores con dimensiones distintas a las utilizadas durante el desarrollo.

## Paso 1 — Abrir la configuración de Stretch

Ir a:
`Project → Project Settings`

Luego abrir:
`Display → Window → Stretch`

En esta sección se encuentran las configuraciones relacionadas al escalado de la ventana.

## Paso 2 — Configurar la resolución base

Antes de configurar el Stretch Mode, definir una resolución base para el proyecto en:
`Display → Window`

Por ejemplo:

- Viewport Width: 1152.
- Viewport Height: 648.

Esta será la resolución principal sobre la que trabajará el juego.

## Paso 3 — Configurar Stretch Mode

Dentro de:
`Display → Window → Stretch`

Debemos buscar la opción:
`Mode`

En Godot 4 suelen aparecer opciones como:

- Disabled.
- Canvas Items.
- Viewport.

![Stretch Mode](../images/img-claseBuildSettings/image10.png)

**Disable**

- No aplica escalado automático.
- El juego puede deformarse o mostrar espacios vacíos dependiendo del tamaño de la ventana.

**Canvas Items**

- Escala los elementos 2D del juego manteniendo mejor la interfaz y los sprites.
- Es una opción muy utilizada en juegos 2D.
- Para el proyecto Phantom Camera Tutorial se usó este modo.

**Viewport**

- Escala toda la imagen renderizada como si fuera una sola textura.
- Puede generar un efecto más pixelado dependiendo de la resolución.

## Paso 4 — Configurar Stretch Aspect

Debajo de `Mode` aparece:
`Aspect`
![Stretch Aspect](../images/img-claseBuildSettings/image11.png)
Acá se define cómo mantener la proporción del juego al cambiar el tamaño de la ventana.
Algunas opciones comunes son:

- Keep.
- Keep Width.
- Keep Height.
- Expand.

**Keep**

- Mantiene la proporción original agregando bordes negros si es necesario.
- Para este tutorial se utilizó Keep para evitar deformaciones de imagen.

**Keep Width\***

- Mantiene el ancho fijo y adapta la altura.

**Keep Height**

- Mantiene la altura fija y adapta el ancho.

**Expand**

- Expande el área visible del juego para ocupar más espacio de pantalla.

## Paso 5 — Probar el escalado

Ejecutar el juego y modificar el tamaño de la ventana para observar cómo responde el proyecto.

Con Stretch Mode correctamente configurado:

- Los sprites mantienen proporción.
- La interfaz no se deforma.
- La cámara conserva el encuadre esperado.
- El juego se adapta mejor a distintas resoluciones.

> **_Explicación conceptual_**
>
> El Stretch Mode permite controlar cómo Godot adapta el contenido visual del juego a diferentes tamaños de pantalla. Esto resulta fundamental para lograr una experiencia consistente en distintos dispositivos y resoluciones.
> Además, ayuda a evitar:
>
> - Deformaciones.
> - Recortes.
> - Problemas de interfaz.
> - Problemas visuales durante la ejecución del proyecto exportado.
