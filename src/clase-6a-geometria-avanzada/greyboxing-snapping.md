# Greyboxing y Snapping

## Greyboxing

Existe una técnica muy utilizada llamada **Greyboxing** (también conocida como **level blockout**), que consiste en usar formas simples para armar un borrador del nivel y probar si funciona bien antes de dedicar tiempo a los detalles finales. En esta etapa no importa la estética, sino la estructura general: tamaño de habitaciones, ubicación de paredes, posición de puertas, caminos posibles, obstáculos y espacios de movimiento.

Godot facilita mucho esta técnica mediante los nodos CSG. Por ejemplo, se puede usar `CSGBox3D` para paredes, pisos o bloques; `CSGCylinder3D` para columnas o perforaciones; y `CSGPolygon3D` para formas personalizadas. Esto permite armar niveles complejos combinando formas simples, y es común usar este blockout como base para después llevarlo a Blender y modelarlo en detalle.

![Nivel de prueba armado con formas CSG combinadas (cajas, cilindros y polígonos)](../images/img-clase6/image12.png)
_Ejemplo de greyboxing: un nivel completo armado solo con formas CSG básicas, sin texturas ni detalles._

## Snapping en Godot

El **snapping** es un sistema que hace que, al mover, rotar o escalar un objeto, este "salte" (se ajuste) a valores fijos en vez de quedar en cualquier posición intermedia. Por ejemplo, en vez de que un objeto se mueva de forma libre y termine en una posición como `X=1.37`, el snapping lo obliga a caer en valores prolijos como `X=1.0` o `X=1.5`, según el intervalo configurado. Esto sirve para alinear objetos entre sí (que dos paredes queden perfectamente pegadas, por ejemplo) sin tener que calcular las posiciones a mano.

Godot incluye herramientas de snapping de forma integrada, sin necesidad de plugins adicionales. Permite alinear objetos con un clic, algo muy útil para que paredes, pisos y otros elementos del escenario queden bien ubicados. Godot soporta snapping de posición, rotación y escala, para trabajar con mayor precisión en las transformaciones.

La configuración se maneja desde dos lugares distintos:

- **Tamaño de la grilla:** `Editor → Editor Settings → 3D → Grid`. Desde ahí se cambia cómo se ve la grilla en el editor 3D; con el snapping activado, los objetos se ajustan automáticamente a esa grilla.
- **Valores de snapping (movimiento, rotación, escala):** `Transformar → Configurar Ajustes`. Ahí se define cada cuánto se mueve, rota o escala un objeto cuando el snapping está activo.

Además, hay dos teclas que modifican el snapping mientras se transforma un objeto:

- **Ctrl:** mantenerla presionada ignora el snapping temporalmente, útil para mover un objeto libremente sin que se pegue a la grilla.
- **Shift:** activa un modo de mayor precisión, reduciendo los valores configurados de snapping para traslación, rotación y escala (la reducción no sigue una proporción fija, depende del tipo de transformación).

## Combinaciones: el ejemplo de la ventana

Un ejemplo típico de cómo combinar formas CSG es crear una ventana en una pared:

1. Agregamos un `CSGCylinder3D` como **hijo** de la pared (que es un `CSGBox3D`).
2. Lo rotamos para que quede atravesando la pared en el ángulo que queremos que tenga la ventana. Para esto conviene activar el **modo rotación** en la barra de herramientas del viewport.
3. Cambiamos la propiedad **Operation** del `CSGShape3D` de `Union` a **Subtraction**: en vez de sumarse a la pared, el cilindro "recorta" su forma, dejando un hueco con la forma del cilindro — la ventana.

![CSGCylinder3D como hijo de la pared, rotado y en modo Subtraction](../images/img-clase6/image15.png)
_Arriba: el cilindro ubicado y rotado dentro de la pared, con el modo rotación activado. Abajo: el resultado, con Operation en Subtraction y el panel de propiedades del CSGShape3D a la derecha._

El resultado debería verse así:

Si además jugamos con la propiedad **Sides** del cilindro (cantidad de lados de su contorno), podemos cambiar la forma del hueco: a más lados, más redondeado; a menos lados, más facetado y poligonal.

![Resultado del hueco y variantes cambiando la cantidad de Sides](../images/img-clase6/image16.png)
_A la izquierda, el hueco resultante en la pared. A la derecha, el mismo procedimiento con un cilindro de más Sides (60), logrando un hueco más redondeado tipo arco._
