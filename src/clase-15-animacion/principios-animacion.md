# Principios de Animación

Los principios de animación son un conjunto de técnicas utilizadas para que los movimientos resulten más naturales, expresivos y creíbles. Aunque surgieron en la animación tradicional, actualmente se aplican también en videojuegos, animación 2D y animación 3D.

Es importante aclarar que estos principios **no son herramientas automáticas de Godot**, sino conceptos de diseño. Su objetivo es mejorar la calidad visual de las animaciones, transmitiendo mejor aspectos como el peso, la velocidad, la fuerza y la intención de los movimientos.

> Aunque históricamente existen 12 principios fundamentales de la animación (desarrollados por los animadores de Disney), en esta sección nos enfocaremos en algunos de los más importantes.

## Follow-Through (Continuidad del Movimiento)

El follow-through ocurre cuando una parte de un objeto o personaje continúa moviéndose después de que la acción principal terminó, debido a la inercia. El movimiento principal se detiene, pero algunas partes siguen desplazándose un poco antes de detenerse.

**Ejemplos:**

- Un personaje deja de correr, pero su cabello continúa moviéndose hacia adelante antes de caer.
- Una capa sigue balanceándose cuando el personaje ya está quieto.

La idea es mostrar que los objetos tienen peso, masa e inercia, evitando movimientos rígidos.

## Overlapping Action (Acción Superpuesta)

La overlapping action consiste en que las distintas partes de un personaje o un objeto no comienzan, se mueven ni terminan exactamente al mismo tiempo. Cada parte tiene un ritmo, una velocidad o un tiempo diferente. Los movimientos se superponen en lugar de ocurrir de forma perfectamente sincronizada.

**Ejemplos:**

- Al girar la cabeza, primero gira el cuello, luego el cabello y finalmente la cola de caballo.
- Al caminar, los brazos, las piernas y la ropa no siguen exactamente el mismo ritmo.
- Cuando un personaje levanta el brazo, la manga tarda un instante en acompañar el movimiento.

Esto hace que la animación se vea más natural y menos robótica.

![Demo de Follow-Through y Overlapping Action](../images/img-claseAnimacion/01-demo-followthrough-overlapping.gif)

## Follow-Through & Overlapping Action: Ejemplo Visual

Aunque son conceptos distintos, en la práctica casi siempre ocurren al mismo tiempo.

- **Follow-Through:** El círculo grande (cuerpo principal) frena en seco, pero la bolita de abajo (parte colgante) continúa viajando hacia adelante por inercia antes de detenerse. Eso es puro Follow-Through.
- **Overlapping Action:** El círculo y la bolita no se detienen al mismo tiempo: cuando el círculo ya está quieto, la bolita todavía oscila.

![Ejemplo visual detallado](../images/img-claseAnimacion/02-demo-followthrough-overlapping-visual.gif)

## Squash & Stretch (Aplastamiento y Estiramiento)

Es el principio más importante de la animación. Consiste en deformar un objeto para darle una sensación de peso, flexibilidad y vida, sin que pierda su volumen original.

- **Squash (Aplastar):** Ocurre cuando el objeto recibe un impacto o se prepara para un impulso. Se deforma hacia los lados y reduce su altura.
- **Stretch (Estirar):** Ocurre cuando el objeto se mueve a gran velocidad o gana aceleración. Se alarga verticalmente y se vuelve más delgado.

Este principio evita que los objetos animados se vean rígidos, duros o acartonados.

**Niveles de efecto al observar la pelota en caída libre:**

- **Nivel 1 - Sin Efecto:** La pelota cae de forma sólida. El impacto se siente rígido, duro y artificial (como si fuera una piedra).
- **Nivel 2 - Punto Intermedio:** La pelota se deforma de manera sutil. Tiene la flexibilidad justa para verse natural.
- **Nivel 3 - Efecto Exagerado:** La pelota se estira al máximo durante la caída y se aplasta por completo al impactar. Ideal para caricaturas o animaciones muy expresivas.

![Demo de Squash & Stretch en tres niveles](../images/img-claseAnimacion/03-demo-squash-stretch.gif)

## Anticipation (Anticipación)

La Anticipación consiste en realizar un pequeño movimiento previo que prepara al espectador para la acción principal. Este movimiento ayuda a comunicar mejor lo que está por ocurrir y hace que la animación resulte más clara y creíble.

**Ejemplos:**

- Un personaje se agacha antes de saltar.
- Un brazo se mueve hacia atrás antes de lanzar un objeto.
- Un jugador inclina el cuerpo antes de comenzar a correr.

**Niveles en la demo de la pelota:**

- **Nivel 1 - Sin Anticipación:** La pelota salta directo sin aplastarse. El movimiento se siente rígido y mecánico.
- **Nivel 2 - Anticipación Leve:** Se deforma solo un poco. El impulso es tan débil que el salto pierde fuerza visual.
- **Nivel 3 - Anticipación Correcta:** Primero se estira hacia arriba haciéndose más delgada y luego se aplasta por completo para abajo, bajando su altura notablemente para acumular toda la energía posible. El espectador entiende al instante el esfuerzo que hace antes de salir disparada hacia arriba.

![Demo de Anticipación en tres niveles](../images/img-claseAnimacion/04-demo-anticipacion.gif)

## Overshoot (Pasarse de Largo)

Es cuando un objeto se mueve hacia un destino, pero debido a la inercia, se pasa de largo por un instante antes de regresar a su posición final correcta. Evita que los movimientos se detengan de forma abrupta y muerta.

> **Nota:** El Overshoot no pertenece oficialmente a los 12 principios clásicos. Es una técnica práctica que los animadores usan para que los movimientos no se vean rígidos.

**Casos de uso:**

- **En Interfaces (UI):** Un menú flotante que aparece desde abajo, sube un poco más de su posición final y luego se acomoda suavemente en el centro.
- **En Personajes:** Un héroe que frena en seco tras correr a toda velocidad; su torso se inclina hacia adelante por la inercia antes de enderezarse por completo.

**Demo — Sin vs. Con Overshoot** (un personaje que choca contra una pared):

- **Sin Overshoot:** El personaje se aplasta lentamente contra la pared. El golpe se siente blando y sin fuerza.
- **Con Overshoot:** Llega tan rápido que se aplasta contra la pared más allá de su pose final, rebota un poco y vuelve a la pose correcta. El golpe se siente fuerte.

![Demo de Overshoot](../images/img-claseAnimacion/05-demo-overshoot.gif)
