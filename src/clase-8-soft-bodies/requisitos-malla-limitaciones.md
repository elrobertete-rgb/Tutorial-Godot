# Requisitos de Malla y limitaciones

## El impacto de la Malla (mesh) en la Física

Un error común al comenzar a trabajar con `SoftBody3D` es pensar que puede aplicarse a cualquier modelo 3D. En realidad, la calidad de la simulación depende directamente de la geometría de la malla.

Cada vértice del modelo participa en la simulación física, actuando como un punto que puede moverse y deformarse respecto a sus vecinos. Por este motivo, la forma en que está construida la malla influye directamente en el comportamiento, estabilidad y rendimiento del Soft Body.

## Topología y Densidad de Malla (mesh)

Para obtener deformaciones suaves y estables, la malla debe cumplir dos principios fundamentales:

- **Cantidad de vértices:** cuantos más vértices tenga la malla, mayor será la precisión de la simulación, pero también aumentará el costo de procesamiento.
- **Distribución uniforme:** los polígonos deben estar repartidos de manera homogénea. Mallas con zonas muy densas y otras muy vacías pueden producir deformaciones poco naturales, tirones o comportamientos inestables.

**Recomendación:** utilizar mallas de bajo o medio poligonaje y añadir únicamente las subdivisiones necesarias para lograr el efecto deseado.

![Distribucion Recomendada](../images/img-claseSoftBodies/malla-distribucion-recomendada.png)

## Principales Limitaciones de SoftBody3D

- **Costo computacional elevado:** cada vértice participa en la simulación física, por lo que aumentar las subdivisiones incrementa considerablemente el consumo de recursos.
- **Errores de interpenetración (clipping):** objetos rápidos o mallas con poca resolución pueden atravesar parcialmente otras superficies o producir colisiones imprecisas.
- **Inestabilidad numérica:** fuerzas extremas, impactos violentos o configuraciones inadecuadas pueden provocar deformaciones exageradas, vibraciones o comportamientos erráticos.
- **Sin auto-colisión:** Godot no permite que un Soft Body colisione consigo mismo, por lo que determinadas deformaciones pueden provocar que la malla atraviese sus propias superficies.
- **Configuración sensible:** pequeños cambios en masa, rigidez, presión o amortiguación pueden modificar significativamente el comportamiento de la simulación.
- **No recomendado para grandes cantidades:** debido a su complejidad, los Soft Body suelen reservarse para objetos específicos y no para grandes cantidades de elementos simultáneos.
