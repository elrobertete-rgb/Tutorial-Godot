# Corrección por Subdivisiones y Resultado final

Este es el último ajuste antes de dar por terminado el escenario: vamos a corregir un problema de colisión que aparece por tener pocas subdivisiones en la malla, y ver el resultado final con la corrección aplicada.

## Problema de Colisión por Baja Subdivisión

Al utilizar un `PlaneMesh` con:

- `Subdivide Width = 2`
- `Subdivide Depth = 2`

la malla posee muy pocos vértices para representar correctamente las deformaciones del SoftBody.

**Consecuencia:** La esfera del objeto de colisión puede atravesar parcialmente la tela o quedar hundida en ella, generando colisiones poco precisas y deformaciones poco realistas.

**Solución:** Aumentar la cantidad de subdivisiones de la malla para proporcionar más vértices a la simulación física.

![Problema de colisión por baja subdivisión](../images/img-claseSoftBodies/problema-baja-subdivision.gif)

## Corrección Mediante Subdivisiones Adicionales

1. Seleccionar el `PlaneMesh` del SoftBody.
2. Configurar:
   - `Subdivide Width = 5`
   - `Subdivide Depth = 5`
3. Guardar y cerrar la escena, y volver a abrirla.

   > Este paso es necesario porque al cambiar la subdivisión del mesh, la cantidad e índices de los vértices cambian. Guardar y reabrir la escena hace que el editor actualice esa información antes de continuar.

4. Eliminar los Pinned Points anteriores (quedaron asociados a los vértices de la malla vieja, que ya no existen con la nueva subdivisión).
5. Crear nuevamente los cuatro Pinned Points en las esquinas de la nueva malla.
6. Guardar y cerrar la escena, y volver a abrirla.
7. Volver a asignar los Attachments correspondientes a cada barra de soporte.

![Configuración de subdivisiones adicionales](../images/img-claseSoftBodies/correccion-subdivisiones.png)

## Resultado

Al disponer de más vértices, las deformaciones y colisiones se calculan con mayor precisión, reduciendo la penetración de objetos y mejorando el comportamiento general del SoftBody.

![Resultado final del SoftBody con subdivisiones corregidas](../images/img-claseSoftBodies/resultado-final-softbody.gif)
