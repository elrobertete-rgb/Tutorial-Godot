# Configuraciones de proyecto para producción

El objetivo de esta parte es revisar las configuraciones básicas que conviene ajustar antes de exportar una versión final del juego.

No se trata solo de exportar, sino de preparar el proyecto para que tenga una presentación más ordenada y funcional fuera del editor.

## Paso 1 — Abrir configuración del proyecto

Ir a:
Project → Project Settings`

Desde ahí se modifican las configuraciones generales del juego.

## Paso 2 — Configurar nombre del proyecto

Ir a:
`Application → Config`

Configurar:

- Name.
- Description.
- Version.

Esto permite que el juego tenga un nombre, una descripción y una versión identificables al momento de exportarse.
Ejemplo:

- Name: Phantom Camera Tutorial.
- Version: 1.0.

## Paso 3 — Configurar ícono del juego

En la misma sección:
`Application → Config`

Vamos a buscar la opción:
`Icon`

Esto nos va a permitir asignar una imagen para que funcione como ícono del proyecto.
Es importante principalmente para exportaciones de escritorio, como Windows o Linux.

![Configurar ícono](../images/img-claseBuildSettings/image6.png)

## Paso 4 — Configurar ventana del juego

Ir a:
`Display → Window`

Configurar la resolución base del proyecto.
Por ejemplo:

- Viewport Width: 1152.
- Viewport Height: 648.

También se puede revisar si la ventana será redimensionable:

- Resizable: On.
- Resizable: Off.

Esto define cómo se abre el juego cuando se ejecuta fuera del editor.

![Configuración de ventana](../images/img-claseBuildSettings/image7.png)

## Paso 5 — Revisar modo pantalla completa

En:
`Display → Window` se puede configurar si el juego inicia en ventana o en pantalla completa con la propiedad `Mode`.

Para un tutorial o demo, conviene dejarlo en ventana.

Para una versión más final, puede configurarse en fullscreen.

## Paso 6 — Revisar renderer/backend gráfico

Ir a:
`Rendering → Renderer`

En Godot 4 suelen aparecer opciones como:

- Forward+.
- Mobile.
- Compatibility.

Para proyectos 2D simples, `Compatibility` o `Mobile` suelen ser opciones más livianas y compatibles.

`Forward+` está más orientado a proyectos con mayor carga gráfica, especialmente 3D.

![Renderer](../images/img-claseBuildSettings/image8.png)

## Paso 7 — Exportar con o sin depuración

Al exportar desde:
`Project → Export`

Godot permite activar la opción de `exportar con depuración`. Cuando esta opción está activada, la exportación incluye herramientas de debugging.

También puede generar una consola adicional para mostrar:

- Errores.
- Logs.
- Mensajes del motor durante la ejecución.

Esto es útil durante el desarrollo y las pruebas del juego.

Para una versión final o de producción, conviene desactivar la exportación con depuración.
De esta manera se obtiene una versión más limpia y preparada para entregar o publicar.

En resumen:

- Debug se usa para pruebas y desarrollo.
- La exportación sin depuración cumple el rol de una versión Release orientada al usuario final.

![Exportar con depuración](../images/img-claseBuildSettings/image9.png)

## Paso 8 — Probar el juego exportado

Después de exportar, abrir el juego fuera de Godot y comprobar que:

- El juego inicia correctamente.
- La resolución se ve bien.
- Los controles funcionan.
- Los sonidos funcionan.
- Las escenas cargan bien.
- No aparecen errores visibles.

## Explicación conceptual

Las configuraciones de producción permiten preparar el proyecto para ser usado fuera del editor.
No se trata solo de exportar, sino de revisar que el juego tenga:

- Nombre.
- Versión.
- Ícono.
- Resolución adecuada.
- Configuración gráfica correcta.
- Modo de exportación apropiado.

Esto ayuda a que el proyecto exportado sea más ordenado, compatible y presentable.
