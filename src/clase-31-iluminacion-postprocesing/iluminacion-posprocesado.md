# Iluminación y Posprocesado

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Distinguir la iluminación directa de la indirecta, y las luces precalculadas (_baked_) de las de tiempo real.
> - Iluminar una escena 2D con luces, modos de mezcla, normal maps y sombras.
> - Usar las luces 3D, el `WorldEnvironment` y el cielo, y crear una linterna y una luz que parpadea.
> - Precalcular la iluminación global con `LightmapGI` y calcularla en tiempo real con `VoxelGI`.
> - Aplicar efectos de posprocesado con `WorldEnvironment`.
>
> **Requisitos previos:** nociones de escenas/nodos 2D y 3D en Godot (ver [Sistema de Nodos y TSCN](../clase-34-sistema-nodos/introduccion.md)).

## ¿Qué es la iluminación en un videojuego?

La iluminación es el conjunto de técnicas que simulan cómo una o varias fuentes de luz afectan a los objetos de una escena. En un videojuego no sirve solo para que los elementos se vean. Una buena iluminación puede:

- Hacer que los objetos no parezcan planos y dar sensación de profundidad.
- Llamar la atención del jugador sobre un objeto importante.
- Hacer la información más evidente para que el jugador tome una decisión, e indicar si la decisión tomada es correcta o no.
- Evocar sensaciones: una luz cálida transmite fuego, seguridad o un interior; una azul, frío, noche o misterio; una luz débil, tensión o peligro.

![Iluminación](../images/Imagenes-Iluminacion/image2.png)

En 2D, los sprites son planos, pero con luces, sombras y normal maps se puede simular volumen y relieve. En 3D, la luz además interactúa con la geometría, los materiales y el entorno, y genera reflejos, rebotes y sombras más complejas.

## Cómo viaja la luz

Los rayos de una fuente de luz pueden ir directamente a nuestros ojos o bien interactuar previamente con los materiales de nuestros meshes como se muestra a continuación:

![Iluminación](../images/Imagenes-Iluminacion/image4.png)

Los rayos de luz pueden modificarse de diferentes formas al tocar un objeto dependiendo de su material:

![Ilumincacion](../images/Imagenes-Iluminacion/image5.png)

Según el camino que hizo el rayo, la iluminación es:

- **Directa:** el rayo de luz no interactuó con superficies antes de llegar al ojo.
- **Indirecta:** el rayo de luz interactuó con una o más superficies antes de llegar al ojo.

## Cálculos de iluminación

El motor gráfico puede realizar los cálculos de iluminación antes o durante la ejecución de la escena:

- **Antes de la ejecución (_baked_):** para objetos estáticos. El motor calcula la iluminación una sola vez y la guarda en texturas aparte, llamadas _lightmaps_, que se pintan encima de los objetos. Este proceso se llama _baking_ ("hornear" las luces).
- **Durante la ejecución (_realtime_):** para objetos y luces que se mueven. La iluminación se calcula de nuevo en cada frame.

Esto se hace para saber qué color tendrá cada pixel (ecuación de rendering). A diferencia de las películas animadas, en videojuegos, los cálculos se tienen que hacer constantemente. Cada motor gráfico tiene su implementación particular para definir cómo se iluminará una escena.

## Proyectos del capítulo

- **Iluminación 2D** y el glow de **Posprocesado** se hacen sobre el juego de plataformas de Scorpion, el mismo del capítulo de localización: [Juego 2D Base](https://drive.google.com/file/d/1BMF95Wa3SVftAv25ye0-tDdXRJ0FD82T/view?usp=sharing). Se puede usar otro proyecto 2D propio, siempre que tenga una escena donde agregar luces.
- **Luces 3D** e **Iluminación global** se arman en escenas 3D nuevas, dentro del mismo proyecto.
