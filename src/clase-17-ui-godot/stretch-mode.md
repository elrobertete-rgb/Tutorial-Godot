# Stretch Mode

El Stretch Mode es una configuración del proyecto que define cómo se adapta el contenido del juego a diferentes resoluciones y tamaños de ventana.

Su objetivo es mantener una visualización consistente, evitando deformaciones y preservando la calidad de la escena y de la interfaz de usuario.

**Las principales funciones del Stretch Mode son:**

- Controlar cómo se adapta el juego a distintas resoluciones.
- Mantener la proporción de la imagen.
- Mejorar la experiencia en diferentes tamaños de pantalla y dispositivos.

Para aplicar Stretch Mode a un proyecto en Godot, accedemos mediante:

```text
Project -> Project Settings -> Display -> Window
```

Ahí, en la sección **Stretch**, está la propiedad **Mode**. En esa misma página, **Viewport Width** y **Viewport Height** definen el tamaño base del juego.

![Ruta del menú para configurar Stretch Mode](../images/img-claseUserInterfaces/12-stretch-mode-menu-path.png)

## Tipos de Stretch Mode

### Stretch Mode - Disabled

No se aplica ningún escalado ni a la escena ni a la interfaz. La ventana puede cambiar de tamaño, pero el contenido mantiene su resolución original.

Puede dejar espacios vacíos o mostrar más área del juego al redimensionar la ventana.

![Demo de Stretch Mode Disabled](../images/img-claseUserInterfaces/13-demo-stretch-disabled.gif)

### Stretch Mode - Canvas Items

En este modo, el tamaño base definido en la configuración del proyecto (ancho y alto) escala para adaptarse al tamaño de la pantalla, teniendo en cuenta la configuración de **Stretch Aspect**.

Esto hace que la escena 2D y la interfaz (UI) se dibujen en una resolución base virtual, y luego Godot la ajusta para que ocupe toda la pantalla del dispositivo.

![Demo de Stretch Mode Canvas Items](../images/img-claseUserInterfaces/14-demo-stretch-canvas-items.gif)

> No es recomendable el uso de este modo en un juego que hace uso del pixel art, debido a que el sistema 2D pierde la relación 1:1 entre los píxeles del mundo y los píxeles reales de la pantalla, lo que genera artefactos de escalado.

> El 3D no se ve afectado por este modo.

### Stretch Mode - Viewport

En este modo, Godot renderiza el juego en una resolución interna fija (viewport) definida en la configuración del proyecto.

A partir de esa resolución base, todo el contenido del juego se dibuja primero en un espacio virtual, sin depender del tamaño real de la pantalla.

Una vez que la escena completa es renderizada, Godot toma esa imagen final y la escala para adaptarla a la resolución de la pantalla, teniendo en cuenta la configuración de Stretch Aspect.

Este modo es útil para juegos con pixel art porque trabaja con una resolución fija base, lo que ayuda a mantener un estilo consistente.

![Demo de Stretch Mode Viewport](../images/img-claseUserInterfaces/15-demo-stretch-viewport.gif)

> A diferencia de Canvas Items, la imagen se dibuja a la resolución base y después se agranda entera, así los píxeles crecen todos por igual.
