# LOD (Level of Detail)

## ¿Qué pasa si importamos un objeto con mucha geometría que se usará repetidas veces?

- **El peligro de la multiplicación:** Al duplicar un objeto pesado 20, 50 o 100 veces para armar el entorno (como un bosque), la tarjeta gráfica se ahoga procesando millones de polígonos en simultáneo, provocando caídas graves de FPS (el juego se vuelve lento).
- **El desperdicio a la distancia:** La GPU satura recursos valiosos calculando detalles milimétricos de objetos que están lejísimos y que el jugador apenas ve como un grupo de píxeles en la pantalla.
- **La solución:** Aquí es donde entra LOD (Level of Detail), un sistema que reduce automáticamente los polígonos de los objetos a medida que se alejan de la cámara para salvar el rendimiento.

## ¿Qué es el LOD?

El "Nivel de Detalle" es una técnica de optimización que consiste en crear varias versiones de un mismo modelo 3D, cada una con menos polígonos que la anterior.

**¿Cómo funciona?**

- **Cerca:** El motor renderiza el modelo original con el 100% de sus vértices (máximo detalle).
- **Lejos:** A medida que la cámara se aleja, el motor intercambia el objeto de forma invisible por una versión de baja calidad (pocos polígonos). Como está lejos, el ojo del jugador no nota la diferencia, pero el rendimiento del juego mejora drásticamente.

![Niveles de detalle de un mismo modelo](../images/img-claseBlender/image9.png)

## Automatización Total en Godot

Antiguamente, los artistas 3D tenían que modelar a mano cada versión de baja calidad en Blender y exportarlas una por una. En Godot 4 esto se hace con un solo clic.

**Cómo se activa:**

1. Seleccionar el archivo importado (`.gltf` o `.glb`) en el panel del `FileSystem`.
2. Ir a la pestaña de `Import` (ubicada al lado de la pestaña `Scene`).
3. Buscar la opción `LODs` y marcar la casilla `Enable`.
4. Hacer clic en el botón `Reimport` en la parte inferior.

El motor procesará el objeto matemáticamente y generará todos los niveles de deformación simplificados en un segundo.
