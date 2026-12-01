# Stretch Aspect y Stretch Scale

## Stretch Aspect

El segundo ajuste es el Stretch Aspect. Se debe tener en cuenta que esto solo tiene efecto si el Stretch Mode seleccionado para el proyecto **no** es `Disabled`.

![Menú de configuración de Stretch Aspect](../images/img-claseUserInterfaces/16-stretch-aspect-menu.png)

### Stretch Aspect - Ignore

No respeta la relación de aspecto original y estira la imagen para que ocupe toda la pantalla. Esto puede hacer que los elementos se vean deformes, pero evita espacios vacíos.

![Demo de Stretch Aspect Ignore](../images/img-claseUserInterfaces/17-demo-stretch-aspect-ignore.gif)

### Stretch Aspect - Keep

Mantiene la relación de aspecto del juego tal como fue diseñada. Si la pantalla no coincide con esa proporción, aparecen barras negras (arriba/abajo o lados) para evitar deformaciones.

![Demo de Stretch Aspect Keep](../images/img-claseUserInterfaces/18-demo-stretch-aspect-keep.gif)

### Stretch Aspect - Keep Width

Mantiene fijo el ancho de la resolución base y ajusta la altura según la pantalla. Si la pantalla es más ancha, aparecen barras a los costados; si es más alta, se ve más del juego hacia abajo.

![Demo de Stretch Aspect Keep Width](../images/img-claseUserInterfaces/19-demo-stretch-aspect-keep-width.gif)

### Stretch Aspect - Keep Height

Mantiene fija la altura de la resolución base y ajusta el ancho según la pantalla. Si la pantalla es más alta, aparecen barras arriba y abajo; si es más ancha, se ve más del juego a los costados.

![Demo de Stretch Aspect Keep Height](../images/img-claseUserInterfaces/20-demo-stretch-aspect-keep-height.gif)

### Stretch Aspect - Expand

Mantiene la proporción original, pero en lugar de usar barras negras, expande el área visible según el tamaño de la pantalla. Esto hace que en pantallas más grandes se vea más del mundo del juego.

![Demo de Stretch Aspect Expand](../images/img-claseUserInterfaces/21-demo-stretch-aspect-expand.gif)

## Stretch Scale

Stretch Scale en Godot es un ajuste que se aplica al final del proceso de escalado del juego, después de que ya se haya definido cómo se renderiza la imagen con Stretch Mode y cómo se adapta la proporción con Stretch Aspect.

Su función es simplemente aumentar o reducir el tamaño visual del resultado final, como si fuera un "zoom global" del juego. No modifica la resolución base, ni la relación de aspecto, ni la forma en que se adapta la pantalla. Solo multiplica el tamaño ya calculado.

![Opción Scale en Stretch](../images/img-claseUserInterfaces/22-stretch-scale-concepto.png)

A continuación veremos cómo afecta el ajuste Scale en un proyecto que tiene una resolución base de 1280 x 720 píxeles.

- **Scale = 1.0 (Default):** El juego se muestra con la escala original definida por la resolución base del proyecto.
- **Scale = 2.0:** El motor multiplica el tamaño visual de todos los elementos por 2. Es decir, los objetos se ven el doble de grandes y se ve la mitad de ancho y de alto del juego.
- **Scale = 0.5:** Todo se reduce a la mitad de su tamaño original, así se ve el doble de ancho y de alto del juego, con un efecto similar al de alejar la cámara.

<div class="imagenes-dobles">
  <img src="../images/img-claseUserInterfaces/23-scale-1-0-default.png" alt="Scale 1.0 Default">
  <img src="../images/img-claseUserInterfaces/24-scale-2-0.png" alt="Scale 2.0">
</div>

![Scale 0.5](../images/img-claseUserInterfaces/25-scale-0-5.png)

## Stretch: Scale Mode

El Scale Mode en Godot define la forma en que se calcula el escalado del juego cuando la resolución de la pantalla es diferente a la resolución base. Es decir, determina si Godot puede usar escalados con valores decimales o si debe limitarse a escalados enteros.

Los dos modos de Scale Mode son **Fractional** e **Integer**.

![Opción Scale Mode: fractional o integer](../images/img-claseUserInterfaces/26-stretch-scale-mode-fractional-integer.png)

**Fractional**

En este modo, Godot permite utilizar factores de escala fraccionarios (por ejemplo, 1.25x o 1.75x). Esto proporciona una adaptación más precisa a distintas resoluciones y aprovecha mejor el espacio disponible en pantalla. Sin embargo, al no escalar en valores enteros, la imagen puede verse borrosa, especialmente en juegos con gráficos pixel art.

**Integer**

En este modo, Godot solo usa factores de escala enteros (1x, 2x, etc.). Esto mantiene los píxeles perfectamente alineados, produciendo una imagen más nítida y evitando el desenfoque. Es la opción recomendada para juegos pixel art, aunque puede dejar bordes vacíos o no aprovechar completamente el espacio disponible en algunas resoluciones.

Si se selecciona modo Integer y la escala es fraccionaria (por ejemplo, 1.5), Godot la redondea hacia abajo al aplicarla: se usa 1.
