# Manual de Parámetros: Configuración Avanzada

Estos parámetros del nodo `SoftBody3D` controlan el comportamiento físico más fino del cuerpo blando: cuánto se encoge, qué tan inflado está, qué tan rápido frena su movimiento, cómo lo afecta el aire (en teoría), cómo interactúa con el resto de la escena (Raycasts, activación/desactivación) y cómo se puede anclar a otros objetos.

![Parametros Avanzados](../images/img-claseSoftBodies/parametros-avanzados.png)

## Factor de Encogimiento (Shrinking Factor)

Controla cuánto tiende el SoftBody a reducir su tamaño durante la simulación. Para ello, escala el largo de reposo de las conexiones entre vértices de la malla. Su valor por defecto es **0.0**.

- **Valores positivos (mayores a 0.0):** El objeto se contrae progresivamente, haciendo que la malla se ajuste más sobre sí misma. Valores excesivos pueden provocar deformaciones extremas o el colapso del objeto hacia su centro.
- **Valores negativos:** Al contrario de lo que se podría suponer, expanden la malla en vez de encogerla.
- **Valor 0.0:** El objeto mantiene prácticamente su tamaño original y no presenta encogimiento ni expansión.

**Uso habitual:** Se utiliza para simular telas ajustadas, prendas elásticas o materiales que tienden a contraerse. Funciona mejor combinado con **Vértices Anclados** (más abajo), ya que necesita puntos fijos de referencia para que el encogimiento se note de forma controlada en vez de colapsar toda la malla hacia el centro.

## Presión (Pressure Coefficient)

Controla la presión interna del SoftBody, simulando la acumulación de aire o fluido dentro del objeto. Su valor por defecto es **0.0**.

- **Valores bajos:** El objeto presenta poca presión interna, por lo que se deforma con mayor facilidad y puede colapsar más ante fuerzas externas.
- **Valores altos:** La presión interna aumenta, haciendo que el objeto mantenga mejor su volumen y recupere su forma más fácilmente después de una deformación.

**Uso habitual:** Se utiliza para simular globos, pelotas, cojines, colchones inflables y otros objetos que contienen aire o algún fluido en su interior.

**Valores recomendados para pruebas:** Los efectos suelen ser poco perceptibles con valores entre 0 y 10. A partir de 20 a 50 la presión comienza a notarse más, mientras que entre 50 y 100 el efecto suele ser mucho más marcado. Valores superiores a 150 pueden utilizarse para demostraciones o pruebas extremas.

## Amortiguación (Damping Coefficient)

Controla qué tan rápido el SoftBody reduce su movimiento después de recibir una fuerza o impacto. Además de disminuir las vibraciones, también hace que el objeto se mueva con mayor o menor libertad durante la simulación. Su valor por defecto es **0.01**.

- **Valores bajos (cercanos a 0.0):** El objeto cae con mayor rapidez, rebota más y presenta oscilaciones prolongadas.
- **Valores altos:** El objeto se mueve de forma más lenta y estable, reduce considerablemente los rebotes y recupera el reposo en menos tiempo. Valores muy elevados pueden hacer que parezca caer en cámara lenta.

**Uso habitual:** Se utiliza para simular materiales con una alta resistencia al movimiento, como objetos sumergidos en agua o fluidos densos, así como materiales blandos que absorben impactos con facilidad.

## Resistencia del Aire (Drag Coefficient)

Representa la resistencia que el aire ejerce sobre el SoftBody mientras se mueve a través del espacio. Su valor por defecto es **0.0**.

**Estado actual en Godot:** Aunque este parámetro existe, la documentación oficial indica que actualmente no es utilizado por la implementación física predeterminada de Godot. Por este motivo, modificar su valor no produce efectos visibles en la simulación estándar del motor.

**Cómo funcionaría en teoría:** Valores más altos deberían aumentar la resistencia al aire, reduciendo la velocidad de caída y haciendo que el objeto se comporte de forma más flotante.

![Parametros Interaccion Anclaje](../images/img-claseSoftBodies/parametros-interaccion.png)

## Selección por Puntero (Ray Pickable)

Determina si el SoftBody puede ser detectado por Raycasts o por el cursor del ratón durante la ejecución del juego. Este parámetro no produce cambios visuales por sí mismo, es más bien una propiedad de soporte para programación. Solo afecta a sistemas que utilizan Raycasts o selección mediante scripts. Su valor por defecto es **Activado (True)**.

- **Activado (True):** El objeto puede ser seleccionado o detectado mediante clics, Raycasts y otras consultas físicas realizadas desde scripts.
- **Desactivado (False):** El objeto será ignorado por los Raycasts y el cursor del ratón, impidiendo la interacción directa mediante este tipo de consultas.

**Uso habitual:** Se activa cuando el jugador necesita seleccionar, inspeccionar o interactuar con el SoftBody mediante clics o Raycasts.

## Modo de Desactivación (Disable Mode)

Define qué ocurre con la simulación física del SoftBody cuando el nodo es desactivado mediante la propiedad `Process Mode`. Su valor por defecto es **Remove**.

**¿Qué es Process Mode?**

Es una propiedad presente en todos los nodos de Godot que controla si el nodo debe ejecutarse normalmente, pausarse o desactivarse. En el Inspector suele encontrarse en `Process > Mode`.

**Valores de Disable Mode:**

- **Remove:** Al establecer el Process Mode en `Disabled`, el SoftBody se elimina temporalmente de la simulación física, dejando de calcular colisiones, deformaciones e interacciones.
- **Keep Active:** Aunque el Process Mode esté en `Disabled`, la simulación física continúa funcionando normalmente.

**Cómo probar su efecto:** Para observar diferencias entre ambos modos, primero es necesario establecer `Process Mode = Disabled`. Si el nodo permanece activo, el valor de Disable Mode no producirá ningún efecto visible.

**Uso habitual:** Se usa cuando el SoftBody puede quedar fuera de la vista de la cámara o desactivarse temporalmente (por ejemplo, para ahorrar rendimiento), y hay que decidir si su física se detiene por completo o se mantiene calculándose en segundo plano.

## Vértices Anclados (Pinned Points)

Permiten fijar vértices específicos de la malla para que permanezcan unidos a una posición o a otro objeto de la escena.

**Cómo funcionan:** Los vértices anclados dejan de comportarse como parte libre del cuerpo blando y siguen el movimiento del nodo al que están vinculados, mientras el resto de la malla continúa deformándose normalmente.

**Uso habitual:** Se utilizan para sujetar telas, banderas, capas, cuerdas o cualquier objeto blando que necesite permanecer conectado a otro elemento de la escena.
