# Interacciones y Colisiones del SoftBody3D

Un SoftBody puede colisionar con dos tipos de objetos: los que no se mueven (estáticos) y los que reaccionan a la física (dinámicos). Entender cómo se comporta en cada caso ayuda a anticipar problemas de rendimiento y de deformación antes de armar tu propio escenario.

## Colisión con Objetos Estáticos

Al impactar contra paredes, suelos u otros objetos estáticos, los vértices que entran en contacto se detienen primero, mientras el resto de la malla continúa moviéndose, provocando deformaciones y aplastamientos. Como por ejemplo en este [video](https://youtube.com/shorts/ryqQFnx7-Gc?si=zwgqzDL1xX96PadR)

**Posibles problemas:** Si el objeto estático es muy delgado o el SoftBody se mueve a gran velocidad, pueden producirse errores de interpenetración, haciendo que el objeto atraviese parcialmente la superficie.

**Ejemplos:** Paredes, pisos, columnas, rocas o estructuras del escenario.

## Interacción con Cuerpos Dinámicos (RigidBody3D)

Los cuerpos rígidos pueden deformar al SoftBody al transferirle energía durante una colisión. Cuanto mayor sea la masa o velocidad del Rigidbody, mayor será la deformación producida.

**Impacto en el rendimiento:** Las interacciones entre SoftBodies y múltiples RigidBodies aumentan la cantidad de cálculos físicos necesarios, especialmente cuando existen muchas colisiones simultáneas.

**Ejemplos:** Pelotas, cajas, barriles, rocas o cualquier objeto controlado por físicas.
