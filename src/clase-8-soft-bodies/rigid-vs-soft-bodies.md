# Rigid Bodies vs. Soft Bodies

## Definición de Soft Body

Un Soft Body (cuerpo blando) es un objeto virtual cuya estructura geométrica puede deformarse en tiempo real como respuesta a fuerzas externas, colisiones o la gravedad. En Godot, este comportamiento se implementa con el nodo `SoftBody3D`.

A diferencia de los objetos estáticos, el motor de física calcula constantemente cómo se desplazan los vértices de la malla (mesh, la geometría que forma la superficie visible del objeto). Esto permite simular materiales elásticos, flexibles o maleables, logrando que el objeto cambie su forma exterior dinámicamente durante el gameplay sin perder su identidad estructural.

## Definición de Rigid Body

Un Rigid Body (cuerpo rígido) es un objeto directamente controlado por el motor de física para simular el comportamiento de sólidos perfectos e indeformables. En Godot, este comportamiento se implementa con el nodo `RigidBody3D`.

Para que el motor calcule sus colisiones y movimiento, un Rigid Body requiere que se le asignen una o más formas de colisión. La característica clave del Rigid Body es que, sin importar la fuerza del impacto o la velocidad a la que se mueva, la distancia entre los vértices de su malla jamás cambia; el objeto nunca se deforma.

## Rigid Body vs. Soft Body

Para entender cuándo implementar cada sistema en el desarrollo de un videojuego, es necesario analizar cómo gestionan el movimiento, su geometría y su impacto en el rendimiento.

![Rigid Body vs Soft Body](../images/img-claseSoftBodies/rigidbody-softbody.gif)

**Diferencias:**

- **Movimiento y transformaciones:** los Rigid Body aplican fuerzas al objeto completo, modificando únicamente su posición y rotación. Los Soft Body calculan el movimiento de sus vértices, permitiendo deformaciones dinámicas.
- **Geometría:** la malla de un Rigid Body es rígida e indeformable, manteniendo siempre su forma original. En un Soft Body, la geometría cambia en tiempo real según las fuerzas e interacciones del entorno.
- **Colisiones:** los Rigid Body utilizan colliders simples y optimizados para detectar impactos. Los Soft Body deben actualizar constantemente sus colisiones sobre una geometría que cambia de forma.
- **Rendimiento:** los Rigid Body tienen un bajo costo computacional y permiten simular numerosos objetos simultáneamente. Los Soft Body requieren muchos más cálculos, por lo que su impacto en el rendimiento es considerablemente mayor.

**¿Cuando usar cada uno?**

La regla general para un desarrollador es optimizar. Por lo tanto, se debe elegir el componente en función de las necesidades del gameplay y el rendimiento:

- Se debe usar **Rigid Body** para cualquier elemento del escenario u objeto interactivo que deba reaccionar a la gravedad y colisiones pero mantenga su estructura sólida. Es la opción predeterminada para la inmensa mayoría de los objetos de un juego, como cajas de madera, rocas, vehículos, proyectiles, barriles o armas tiradas en el suelo.
- Se debe usar **Soft Body** exclusivamente cuando la deformación visual del objeto sea una mecánica central del juego o aporte un valor estético indispensable que justifique el sacrificio de rendimiento. Los casos de uso estándar incluyen la simulación de ropa o capas de personajes, banderas ondeando, neumáticos que se aplastan bajo el peso de un vehículo pesado, o la creación de personajes gelatinosos y monstruos orgánicos.
