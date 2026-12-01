# Manual de Parámetros: Configuración Básica

Una vez que tu malla cumple con los requisitos vistos en el capítulo anterior, el siguiente paso es configurar el nodo `SoftBody3D`. Al seleccionarlo en el árbol de escena, el Inspector muestra una sección llamada **SoftBody3D** con varios parámetros. En esta página vamos a revisar los cuatro parámetros básicos: qué hace cada uno y qué valores conviene usar según el resultado que busques.

![Insepector Parametros](../images/img-claseSoftBodies/parametros-basicos.png)

## Evitar Colisiones con el Padre (Parent Collision Ignore)

Permite seleccionar un nodo con el que el SoftBody no deberá chocar. Los nodos que pueden elegirse deben derivar de `CollisionObject3D`, como `StaticBody3D`, `RigidBody3D` o `CharacterBody3D`. De esta forma, el cuerpo blando ignorará las colisiones con ese objeto durante la simulación.

**Uso habitual:** se usa cuando el SoftBody está unido físicamente a otro objeto de la escena y no querés que ambos "peleen" entre sí. Por ejemplo, una bandera de tela atada a un mástil: si no se ignora la colisión con el mástil, la bandera puede quedar atascada o vibrar de forma extraña al tocarlo.

## Precisión de Simulación (Simulation Precision)

Controla la precisión con la que se calcula la física del SoftBody. Este valor indica cuántas veces por frame el motor revisa y corrige la posición de los vértices para mantener estable la malla. Su valor por defecto es **5**.

- **Valores altos:** aumentan la estabilidad de la simulación, reducen deformaciones incorrectas y disminuyen la posibilidad de comportamientos erráticos. Sin embargo, requieren más procesamiento.
- **Valores bajos:** mejoran el rendimiento al reducir los cálculos físicos, pero pueden generar deformaciones menos precisas, movimientos inestables o problemas ante impactos rápidos.

**Uso habitual:** conviene dejar el valor por defecto salvo que notes que la malla tiembla, se estira de más o se comporta de forma errática; en ese caso, subir este valor suele ser el primer ajuste a probar.

## Masa (Total Mass)

Define la masa total del SoftBody. Godot distribuye automáticamente este valor entre todos los vértices que componen la malla. Su valor por defecto es **1.0**.

- **Valor alto:** el objeto se siente más pesado, es más difícil de mover mediante fuerzas o impactos y presenta una mayor resistencia al movimiento.
- **Valor bajo:** el objeto se siente más ligero, responde con mayor facilidad a las fuerzas externas y puede mostrar movimientos más exagerados.

**Uso habitual:** se ajusta para que el peso "se sienta" acorde al objeto que representa: una masa alta para un colchón grande, una masa baja para un pañuelo de tela.

## Rigidez (Linear Stiffness)

Controla la resistencia del SoftBody a ser estirado o deformado. Este valor determina qué tan firmes son los enlaces internos entre los vértices de la malla. Su valor por defecto es **0.5**.

- **Valores altos (cercanos a 1.0):** el objeto conserva mejor su forma original, se deforma menos y presenta un comportamiento más rígido.
- **Valores bajos (cercanos a 0.0):** el objeto se deforma con mayor facilidad, mostrando un comportamiento más flexible, blando y maleable.

**Uso habitual:** valores bajos son ideales para telas, banderas o gelatinas; valores altos se usan cuando el objeto debe deformarse apenas, como un cojín firme o una pelota semi-rígida.
