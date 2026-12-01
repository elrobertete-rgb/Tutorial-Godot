# Shaders

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Comprender qué es un shader y por qué se ejecuta en la GPU.
> - Diferenciar vertex, fragment y compute shaders.
> - Reconocer los tipos de materiales y crear un shader en Godot.
> - Usar Visual Shaders para crear un outline.
> - Escribir un shader que imite agua.
>
> **Requisitos previos:** nociones de materiales (ver [Importación de Blender a Godot y Materiales](../clase-7-importacion-materiales/introduccion.md)) y del editor 3D de Godot (ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)).

## ¿Qué es un shader?

Un shader es un programa que se ejecuta en la GPU (la placa de video). Nació en la computación gráfica para calcular cómo se dibuja cada objeto: su forma en pantalla, su color, cómo le afecta la luz.

Se usan shaders para:

- Diferenciar los gráficos de un juego y darle un estilo propio.
- Optimizar el procesamiento o la memoria, según la situación.
- Ayudar al equipo de arte: a veces es más fácil usar un shader que modelar, pintar o animar.
- Dar los primeros pasos en la computación gráfica.

**¿Por qué en la GPU?** La GPU (_Graphics Processing Unit_) es un hardware pensado en un principio para tareas gráficas. Tiene miles de núcleos que trabajan al mismo tiempo (alta concurrencia), y eso es justo lo que hace falta para dibujar una imagen.

Por ejemplo, una escena con meshes que suman miles de millones de triángulos, texturas de resolución 8K e iluminación en tiempo real, sin lightmaps ni _baking_. Un cuadro (_frame_) en 4K tiene 3840 × 2160 = 8.294.400 píxeles. Para llegar a 60 FPS (cuadros por segundo), cada frame tiene que renderizarse en menos de 16,6 ms, y en realidad en menos, porque el renderizado no es lo único que pasa en cada vuelta del bucle del juego. Para lograrlo hace falta:

- Un acceso veloz a los datos para alimentar la memoria de la GPU (VRAM).
- Miles de núcleos que procesen shaders al mismo tiempo durante el _rendering pipeline_.

![Shaders](../images/Imagenes-Shader/image8.png)

_Demo "Lumen in the Land of Nanite" de Unreal Engine 5: geometría con muchísimo detalle e iluminación en tiempo real._

Algunos ejemplos de lo que se puede lograr con shaders:

- [Shadertoy](https://www.shadertoy.com/)
- [Godot Shaders](https://godotshaders.com/)
- [Compilado de Shadertoy (video)](https://youtu.be/7BB8TkY4Aeg)

## Tipos de shaders

Los dos que hacen falta como mínimo para dibujar algo son:

- **Vertex shaders:** corren al menos una vez por cada vértice de cada modelo (2D o 3D). Se ejecutan antes de la rasterización y pueden mover los vértices.
- **Fragment shaders** (o _pixel shaders_): corren al menos una vez por cada píxel en pantalla y definen su color final. Se ejecutan después de la rasterización.

Otros shaders:

- **Compute shaders:** hacen cálculos fuera del pipeline gráfico.
- **Tessellation shaders:** subdividen una superficie con poco detalle en muchas primitivas más chicas, para subir el nivel de detalle. Se ejecutan antes de la rasterización. **Godot no los soporta.**

![Shaders](../images/Imagenes-Shader/image24.png)

**Rasterización.** Es el paso que hay entre el vertex shader y el fragment shader: toma los triángulos ya ubicados en la pantalla y calcula qué píxeles cubre cada uno. Después, el fragment shader decide el color de cada uno de esos píxeles.

**Anatomía de un frame.** Un frame de un juego se arma en muchas pasadas: primero la geometría, después las luces, las sombras, los reflejos y el posprocesado. En este [estudio de los gráficos de DOOM (2016)](https://www.adriancourreges.com/blog/2016/09/09/doom-2016-graphics-study/) (en inglés) se ve paso a paso cómo se construye uno:

![Shaders](../images/Imagenes-Shader/image7.png)

## Lenguajes de shaders

Cada API gráfica usa su propio lenguaje:

- OpenGL → GLSL.
- Vulkan → SPIR-V (generalmente se escribe en GLSL y se compila).
- DirectX → HLSL.
- Godot → su propio lenguaje de shaders (_Godot shading language_), muy parecido a GLSL pero adaptado a la arquitectura de Godot.

## Materiales

Un material es un recurso que combina un shader con un conjunto de parámetros (colores, texturas, valores) para controlarlo. En Godot hay cuatro tipos principales:

- `StandardMaterial3D`: el material por defecto para objetos 3D.
- `ORMMaterial3D`: una variante de `StandardMaterial3D` que guarda la oclusión, la rugosidad y el metalizado (_Occlusion, Roughness, Metallic_) en una sola textura, para usar menos memoria.
- `ShaderMaterial`: usa un shader propio, escrito en el lenguaje de shaders de Godot o con Visual Shaders.
- `CanvasItemMaterial`: el material para objetos 2D. Permite cambiar el modo de mezcla y cómo le afecta la iluminación.

Algunos estilos de sombreado que se usan en Godot:

- **PBR** (_Physically Based Rendering_): es el que usan por defecto `StandardMaterial3D` y `ORMMaterial3D`. Las superficies no reflejan más luz de la que reciben, y el aspecto se controla con parámetros como **Roughness** y **Metallic**. Busca el fotorrealismo.
- **Unshaded:** ignora la iluminación de la escena. En un `StandardMaterial3D` se activa con **Shading → Shading Mode** en `Unshaded`; en un shader propio, con `render_mode unshaded;`. Sirve para interfaces y estilos no realistas.
- **Iluminación precalculada:** los objetos estáticos pueden recibir luz precalculada con `LightmapGI`. Se explica en [Iluminación global](../clase-31-iluminacion-postprocesing/iluminacion-global.md).
- **Shaders propios:** con un `ShaderMaterial` se puede hacer desde un shader que solo pinta un color hasta efectos de transparencia, distorsión o estilizados.

## Crear un shader en Godot

**1. Crear el objeto.** En una escena 3D, agregar un `MeshInstance3D` con **Mesh** → **New BoxMesh**.

**2. Crear el material.** En el **Inspector** del `MeshInstance3D`, en **Surface Material Override → 0**, elegir **New ShaderMaterial**:

![Shaders](../images/Imagenes-Shader/image10.png)

El `ShaderMaterial` también se puede crear como archivo: clic derecho en el panel **FileSystem** → **Create New → Resource…**, buscar `ShaderMaterial` y tocar **Create**. Después se arrastra al **Surface Material Override**.

![Shaders](../images/Imagenes-Shader/image11.png)

**3. Crear el shader.** Hacer clic en el `ShaderMaterial` para desplegarlo y, en **Shader**, elegir **New Shader**. Nombrarlo `mi_shader.gdshader` y tocar **Create**. El cubo se ve blanco, que es el color por defecto de un shader vacío.

**4. Pintar el cubo.** Hacer doble clic en `mi_shader.gdshader` para abrirlo en el editor de shaders y reemplazar el código por este:

```c
shader_type spatial;

void fragment() {
	ALBEDO = vec3(1.0, 0.0, 0.0);
}
```

El cubo se pone rojo: para cada píxel del cubo, el fragment shader le asigna el color (rojo, verde, azul) = (1, 0, 0).

**Color magenta.** Si el shader tiene un error y no puede compilar, el objeto se ve de color magenta. El error aparece abajo, en el editor de shaders:

![Shaders](../images/Imagenes-Shader/image2.png)

## Estructura de un shader

Todo shader empieza indicando su tipo con `shader_type`:

| Tipo          | Para qué se usa                        |
| ------------- | -------------------------------------- |
| `spatial`     | Objetos 3D                             |
| `canvas_item` | Objetos 2D                             |
| `particles`   | Partículas                             |
| `sky`         | El cielo                               |
| `fog`         | Niebla volumétrica (nodos `FogVolume`) |

Este ejemplo muestra las partes más comunes. Se puede probar en el mismo cubo: después de guardarlo, aparece **Shader Parameters → Mi Textura** en el `ShaderMaterial`, y ahí se arrastra `icon.svg`. El `BoxMesh` reparte la textura entre sus caras, así que cada cara muestra una parte del ícono.

```c
shader_type spatial;

render_mode unshaded;

uniform sampler2D mi_textura : source_color;

void fragment() {
	vec4 color_textura = texture(mi_textura, UV);
	ALBEDO = color_textura.rgb;
}
```

- **`shader_type`:** el tipo de shader, de la tabla anterior.
- **`render_mode`:** modos especiales de renderizado, como sin iluminación (`unshaded`), el culling o el modo de mezcla.
- **`uniform`:** una variable que se puede cambiar desde el **Inspector**, en **Shader Parameters**.
- **`fragment()`:** se ejecuta una vez por cada píxel que cubre la malla y define su color final. La usan los shaders `spatial` y `canvas_item`. Acá lee la textura en las coordenadas `UV` y la usa como color.

## Ver el shader mientras se escribe

Desde Godot 4.7, el editor de shaders muestra cómo se ve el shader en una línea del código mientras se escribe, sin mirar la escena. Sirve para ver paso a paso cómo se arma un efecto y encontrar en qué línea algo sale distinto de lo esperado.

**1. Agregar una vista previa.** Abrir `mi_shader.gdshader` con el código del cubo rojo (paso 4 de «Crear un shader en Godot») y pasar el mouse por el margen izquierdo del editor, al lado del número de la línea `ALBEDO = vec3(1.0, 0.0, 0.0);`. Aparece un ícono de ojo: hacer clic. Otra forma es dejar el cursor en la línea y usar **Go To → Shader Previews → Toggle Shader Preview**. A la izquierda del código aparece la vista previa, unida a esa línea. Como el shader es `spatial`, se ve sobre una esfera; al pasar el mouse por encima aparecen botones para cambiar la malla (esfera, cubo o plano) y para prender o apagar las luces.

**2. Usar los valores del Inspector.** Si el shader usa `uniform`, como el de la textura de «Estructura de un shader», la vista previa no toma sola los **Shader Parameters** del material. Tocar **Update**, abajo a la izquierda del editor de shaders, para que use los valores que están en el Inspector. Hay que volver a tocarlo cada vez que se cambia un parámetro.

**3. Leer los colores.** La vista previa pinta la variable de la línea como un color:

- `float`: en rojo (`vec4(valor, 0.0, 0.0, 1.0)`).
- `vec2`: en rojo y verde. Por ejemplo, `UV` se ve como un degradé que va de negro a rojo, verde y amarillo.
- `vec3`: como un color RGB.
- `vec4`: tal cual.

La vista previa se actualiza sola al editar el código, y también se actualizan las líneas que dependen de la que cambió.

**4. Quitarla.** Hacer clic otra vez en el ojo, o pasar el mouse por la vista previa y tocar la **X**. El número de línea que aparece arriba de la **X** lleva a esa línea del código. Para sacarlas todas, tocar el ícono de tacho, al lado de **Update**, o usar **Go To → Shader Previews → Remove All Shader Previews**.

![Vista Previa Shader](../images/Imagenes-Shader/vista-previa-shader.gif)

**Limitaciones:**

- Solo funciona en líneas de `fragment()`. Para ver otra función, guardar su resultado en una variable dentro de `fragment()`.
- No funciona dentro de un `for` o un `while`.
- En shaders 2D (`canvas_item`), `TEXTURE` (la textura del sprite) se ve como un cuadro blanco. Para verla, usar un `uniform sampler2D`.
- Cada vista previa es un shader más que corre, así que conviene quitar las que ya no se usan.

## Visual Shaders

Los Visual Shaders permiten crear shaders sin escribir código, conectando nodos en un editor visual integrado en Godot. Están pensados para quienes no tienen experiencia programando shaders pero quieren personalizar materiales. Por ejemplo, este grafo multiplica una textura por un color y lo usa como emisión:

![Shaders](../images/Imagenes-Shader/image26.png)

Para que se abra el editor visual, el shader tiene que ser de tipo `VisualShader`, no un `Shader` común. Se puede crear con clic derecho en el panel **FileSystem** → **Create New → Resource…**:

![Shaders](../images/Imagenes-Shader/image30.png)

Buscar `VisualShader` y tocar **Create**:

![Shaders](../images/Imagenes-Shader/image28.png)

## Outline con Visual Shader

El outline (contorno) se hace con una segunda pasada del material: se dibuja una copia de la malla un poco más grande, de un solo color, y se muestran solo sus caras de atrás. Así, la copia asoma como un borde alrededor del objeto.

**1. Crear el objeto.** Agregar un `MeshInstance3D` con **Mesh** → **New SphereMesh**. En **Surface Material Override → 0**, elegir **New StandardMaterial3D** y, en **Albedo → Color**, elegir el color del objeto, por ejemplo rojo:

![Shaders](../images/Imagenes-Shader/image33.png)

**2. Agregar la segunda pasada.** En el mismo `StandardMaterial3D`, al final, en **Next Pass**, elegir **New ShaderMaterial**. Desplegarlo y, en **Shader**, elegir **New VisualShader** (o arrastrar el que se creó en la sección anterior). Hacer clic en el `VisualShader` para abrir el editor visual.

![Shaders](../images/Imagenes-Shader/image16.png)

**3. Agrandar la malla (Vertex).** En la barra del editor visual, elegir la vista **Vertex**:

![Shaders](../images/Imagenes-Shader/image32.png)

Con clic derecho se abre el buscador de nodos. Agregar estos nodos y conectarlos como en la imagen:

- un **Input** en `normal` y un **FloatParameter** con **Default Value Enabled** activado y **Default Value** `0.05`, que entran a un **VectorOp** (`Vector3`, `Multiply`);
- ese resultado y un **Input** en `vertex` entran a otro **VectorOp** (`Vector3`, `Add`), que va a **Vertex** en la salida.

Así, cada vértice se mueve un poco hacia afuera, en la dirección de su normal.

![Shaders](../images/Imagenes-Shader/image18.png)

![Shaders](../images/Imagenes-Shader/image38.png)

**4. Elegir el color del borde (Fragment).** Cambiar a la vista **Fragment**:

![Shaders](../images/Imagenes-Shader/image19.png)

Agregar un **ColorParameter** y conectarlo a **Albedo**:

![Shaders](../images/Imagenes-Shader/image43.png)

**5. Mostrar solo el borde.** Hasta acá, la copia agrandada tapa la esfera y todo se ve del color del borde. Para que se dibujen solo sus caras de atrás, seleccionar el `VisualShader` y, en el **Inspector**, en **Modes**, poner **Cull** en `Front`:

![Shaders](../images/Imagenes-Shader/image20.png)

La esfera queda con un contorno:

![Shaders](../images/Imagenes-Shader/image40.png)

**6. Ajustar el outline.** En el material, en **Next Pass → Shader Parameters**, **Float Parameter** cambia el grosor del borde y **Color Parameter**, su color. El color de la esfera se sigue cambiando en **Albedo → Color** del `StandardMaterial3D`.

![Shaders](../images/Imagenes-Shader/image42.png)

## Shader de agua

**1. Crear el plano.** Agregar a la escena un `MeshInstance3D` llamado `Agua`, con **Mesh** → **New PlaneMesh** de **Size** `(4, 4)`.

**2. Crear el shader.** En **Geometry → Material Override**, elegir **New ShaderMaterial**. Desplegarlo y, en **Shader**, elegir **New Shader**, nombrarlo `agua.gdshader` y tocar **Create**.

**3. Agregar la textura de ruido.** Abrir `agua.gdshader`, agregar esta línea debajo de `shader_type spatial;` y guardar:

```c
uniform sampler2D water_normal_noise;
```

En el `ShaderMaterial` aparece **Shader Parameters → Water Normal Noise**. Ahí, elegir **New NoiseTexture2D**:

![Shaders](../images/Imagenes-Shader/image44.png)

**4. Configurar el ruido.** Desplegar la `NoiseTexture2D` y, en **Noise**, elegir **New FastNoiseLite**. En el `FastNoiseLite`, poner **Fractal → Type** en `Ridged`:

![Shaders](../images/Imagenes-Shader/image39.png)

En la `NoiseTexture2D`, activar **Seamless**, para que la textura se repita sin cortes, y **As Normal Map**, para usarla como normal map:

![Shaders](../images/Imagenes-Shader/image25.png)

**5. Escribir el shader.** Reemplazar el código de `agua.gdshader` por este. Mueve las coordenadas de la textura con el tiempo (`TIME`), para que el relieve ondule:

```c
shader_type spatial;

uniform sampler2D water_normal_noise;
uniform vec3 water_color : source_color;

void fragment() {
	vec2 _uv = UV;

	_uv.x += sin(TIME + (_uv.x + _uv.y) * 25.0) * 0.01;
	_uv.y += cos(TIME + (_uv.x - _uv.y) * 25.0) * 0.01;

	ALBEDO = water_color;
	NORMAL_MAP = texture(water_normal_noise, _uv).rgb;
	NORMAL_MAP_DEPTH = 0.5;
	ROUGHNESS = 0.2;
}
```

`NORMAL_MAP_DEPTH` controla cuánto se marca el relieve, y `ROUGHNESS` bajo hace que el agua brille.

**6. Elegir el color.** En **Shader Parameters → Water Color**, elegir el color del agua, por ejemplo `000069`:

![Shaders](../images/Imagenes-Shader/image29.png)

El resultado:

![Shaders](../images/Imagenes-Shader/image31.png)

## El rol del technical artist

En los estudios, los shaders suelen estar a cargo del _technical artist_: un perfil mitad artista, mitad programador, con la programación y la matemática suficientes para escribir buen código y ojo de artista para el acabado visual. Desarrolla los shaders del equipo (tela, humedad, barro), la iluminación y el posprocesado (grano, efectos bajo el agua), y ayuda al resto del equipo de arte con problemas de herramientas, assets o rendimiento.

Por ejemplo, este material de una pared húmeda combina varias capas en un solo shader:

![Shaders](../images/Imagenes-Shader/image1.jpg)

_Material de The Last of Us Part II (Naughty Dog), por Matthew Trevelyan Johns._

## Para seguir aprendiendo

- [The Book of Shaders](https://thebookofshaders.com/?lan=es): una guía paso a paso de los fragment shaders (en español).
- [Shading language](https://docs.godotengine.org/en/stable/tutorials/shaders/shader_reference/shading_language.html): la documentación de Godot sobre su lenguaje de shaders (en inglés).
- [Debug shaders with preview breakpoints](https://www.gdquest.com/library/shader_preview_breakpoints/), de GDQuest: guía de la vista previa de shaders, con ejemplos 2D y cómo resolver sus limitaciones (en inglés).
- [Shader Basics, Blending & Textures](https://www.youtube.com/watch?v=kfM-yu0iQBk), de Freya Holmér: una introducción visual a los shaders (video, en inglés).
- [Handmade Hero, día 369](https://guide.handmadehero.org/code/day369/): una introducción a los vertex y fragment shaders (video, en inglés).
- [2D Shader Development: Foundations](https://2dshaders.com/), de Francisco Tufró: un libro gratuito sobre shaders 2D, con ejemplos en Unity.
- [El arte técnico requiere matemática](https://youtu.be/8--5LwHRhjk): por qué la matemática es la base del trabajo con shaders (video).
- [SIGGRAPH](https://www.siggraph.org/): la conferencia anual de gráficos por computadora, donde estudios y universidades presentan técnicas nuevas de renderizado y shaders (en inglés).
