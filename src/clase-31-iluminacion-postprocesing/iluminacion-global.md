# Iluminación global

La iluminación global (*Global Illumination*, GI) simula la luz **indirecta**: cómo la luz rebota en las superficies y llega a los objetos cercanos. Sin GI, una superficie recibe solo la luz que le llega directo de una lámpara o del sol. Con GI:

- una pared roja tiñe un poco el piso de rojo;
- una lámpara ilumina indirectamente los rincones de una habitación;
- las zonas sin luz directa no quedan completamente negras.

Godot tiene varias técnicas de GI. En este capítulo se usan dos:

| | `LightmapGI` | `VoxelGI` |
| --- | --- | --- |
| Cuándo calcula | Antes de ejecutar (*baked*): guarda la luz en texturas | En tiempo real |
| Rendimiento al jugar | Muy bueno | Consumo alto de GPU |
| Luces y objetos que se mueven | No se actualizan: hay que volver a hornear | Sí |
| Ideal para | Escenarios estáticos | Escenas chicas o medianas con luces dinámicas |
| Requisitos | Meshes con UV2 | Renderizador Forward+ |

## Luces precalculadas con LightmapGI

En este ejemplo, una habitación cerrada se ilumina solo con un panel que emite luz, y la luz se precalcula con un nodo `LightmapGI`. Las capturas tienen el editor en español.

**1. Crear la habitación.** Crear una escena 3D nueva, `habitacion.tscn`, y agregarle un `Node3D` llamado `Structure` con estos hijos:

- Un `StaticBody3D` con un `MeshInstance3D` llamado `Piso` (**Mesh** → `BoxMesh` de **Size** `(10, 0.2, 10)`) y un `CollisionShape3D` (**Shape** → `BoxShape3D` del mismo tamaño).
- Cuatro `MeshInstance3D` llamados `Wall`, `Wall2`, `Wall3` y `Wall4`, cada uno con un `BoxMesh` de **Size** `(10, 3, 0.2)`. `Wall` va en **Position** `(0, 1.5, -5)` y `Wall2` en `(0, 1.5, 5)`. `Wall3` y `Wall4` van en `(-5, 1.5, 0)` y `(5, 1.5, 0)`, con **Rotation** y `90`.

En cada `BoxMesh` activar **Add UV2**: el lightmap se pinta sobre el objeto usando ese segundo mapa de coordenadas (UV2).

Agregar también una `Camera3D` en **Position** `(0, 1.5, 4)` con **Current** activado, para ver el resultado al ejecutar.

**2. Oscurecer la vista del editor.** En la barra del visor 3D, desactivar la previsualización de la luz solar (el ícono del sol) y la del entorno (el ícono del globo). **Es importante comprobar cuándo están activas y cuándo no, para no confundirse.**

![Ilumincacion](../images/Imagenes-Iluminacion/image7.png)

**3. Agregar un `WorldEnvironment`.** En **Environment**, crear un **Nuevo Environment** y, en **Background**, poner **Mode** en `Sky` y **Energy Multiplier** en `0`. Así el cielo no ilumina el interior.

![Ilumincacion](../images/Imagenes-Iluminacion/image8.png)

**4. Crear el panel que ilumina.** Agregar un `MeshInstance3D` llamado `Light Emissor` con **Mesh** → `PlaneMesh` y activar **Add UV2**. Ubicarlo junto a la pared `Wall`, en **Position** `(0, 1.5, -4.85)` con **Rotation** x `90`, para que quede parado mirando hacia adentro. Si no se ve, girarlo 180° en Y: el plano tiene una sola cara.

En el `PlaneMesh`, en **Material**, crear un `StandardMaterial3D`. En **Emission**, marcar **Activado**, subir **Energy Multiplier** a `4.5` y arrastrar `icon.svg` a **Texture**.

![Ilumincacion](../images/Imagenes-Iluminacion/image9.png)

Los meshes que no son primitivas (por ejemplo, un `ArrayMesh`) no tienen **Add UV2**. En ese caso, seleccionar el `MeshInstance3D` y usar el menú **Malla → Desenvuelva UV2 para Lightmap/AO** de la barra del visor:

![Ilumincacion](../images/Imagenes-Iluminacion/image11.png)

**5. Agregar un `LightmapGI` y hornear.** Agregar un nodo `LightmapGI` a la escena y guardar la escena. Con el `LightmapGI` seleccionado, tocar **Bake Lightmaps** en la barra superior del visor 3D. Puede tardar, según la cantidad de luces y la resolución de los lightmaps.

Solo entran en el cálculo los meshes con **Global Illumination → Mode** en `Static`, que es el valor por defecto. Al terminar, el panel ilumina las paredes y el piso:

![Ilumincacion](../images/Imagenes-Iluminacion/image10.png)

En el `LightmapGI`, en **Data → Light Data**, se pueden ver las texturas generadas y la memoria que usan:

![Ilumincacion](../images/Imagenes-Iluminacion/image12.png)

**Luces en el bake.** Si la escena tiene luces (`OmniLight3D`, `SpotLight3D` o `DirectionalLight3D`), cada una tiene la propiedad **Bake Mode**:

- `Dynamic` (por defecto): se precalcula solo la luz indirecta; la directa y las sombras siguen en tiempo real.
- `Static`: se precalcula todo. Es más liviano, pero la luz ya no se puede mover.
- `Disabled`: la luz no participa del bake.

**Ajustes del `LightmapGI`** (sección **Tweaks**):

- **Quality:** calidad general del bake.
- **Bounces:** cantidad de rebotes de la luz.
- **Bounce Indirect Energy:** intensidad de la luz indirecta.
- **Texel Scale:** resolución del lightmap. Un valor mayor da más detalle, pero el bake tarda más y ocupa más memoria.
- **Use Denoiser:** reduce el ruido.
- **Bias:** se ajusta si aparecen errores visuales en las sombras.
- **Directional:** mejora la calidad del sombreado.

Si se cambian las luces o la geometría, hay que volver a hornear.

**Modelos importados.** Para que un modelo 3D importado (por ejemplo, un `.glb` hecho en Blender) tenga UV2, seleccionarlo en el **Sistema de Archivos** y, en el panel **Importar**, poner **Meshes → Light Baking** en `Static Lightmaps` y tocar **Reimportar**.

## Light probes

Los objetos que se mueven no forman parte del lightmap. Para que igual reciban la luz indirecta, el `LightmapGI` genera *probes*: puntos en el espacio que guardan la iluminación precalculada. Se generan automáticamente cuando **Gen Probes → Subdiv** tiene un valor distinto de `Disabled`.

![Ilumincacion](../images/Imagenes-Iluminacion/image13.png)

![Ilumincacion](../images/Imagenes-Iluminacion/image14.png)

## Iluminación global en tiempo real con VoxelGI

`VoxelGI` divide una zona de la escena en cubitos (*voxels*) y calcula los rebotes de la luz mientras el juego corre, así que acompaña a las luces que se mueven. Se prueba en la misma habitación, para comparar con el lightmap.

**1. Verificar el renderizador.** `VoxelGI` solo funciona con **Forward+**. En la esquina superior derecha del editor tiene que decir `Forward+`; si dice `Mobile` o `Compatibility`, hacer clic ahí, elegir `Forward+` y reiniciar el editor si lo pide.

**2. Ocultar el lightmap.** Desactivar **Visible** del `LightmapGI` para que no se mezclen las dos técnicas. Los meshes de la habitación ya están en **Global Illumination → Mode** `Static`, que es lo que necesita `VoxelGI`.

**3. Agregar el `VoxelGI`.** Agregar a la escena un nodo `VoxelGI` en **Position** `(0, 1.5, 0)` y, en el **Inspector**, poner **Size** en `(10, 4, 10)`. La caja tiene que cubrir el piso, las paredes y las luces, pero no conviene que sea mucho más grande que la escena, porque baja la calidad.

**4. Hornear.** Con el `VoxelGI` seleccionado, tocar **Bake** (o **Procesar**) en la barra superior del visor 3D y esperar. Si Godot pide dónde guardar los datos, aceptar el nombre que propone.

**5. Comparar.** Ejecutar la escena y alternar el **Visible** del `VoxelGI` y del `LightmapGI`. Con `VoxelGI`, el panel emisivo también ilumina la habitación, y si se agrega una `OmniLight3D` de un color intenso cerca de una pared, se ve cómo su luz rebota en las superficies cercanas.

En resumen: `VoxelGI` conviene cuando la iluminación cambia durante el juego, y `LightmapGI` cuando el escenario es estático y se busca rendimiento.

## Otros nodos útiles

- **Volumetric Fog:** se activa en el `Environment` del `WorldEnvironment` y simula niebla y polvo que interactúan con la luz.
- **`ReflectionProbe`:** captura el entorno para generar reflejos. Se ubica en interiores o cerca de superficies que reflejan.
