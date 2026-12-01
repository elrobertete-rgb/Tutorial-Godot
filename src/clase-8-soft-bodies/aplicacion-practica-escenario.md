# Aplicación Práctica: Escenario de prueba

Con los parámetros y las limitaciones ya claras, en este capítulo vas a armar un escenario de prueba completo: una tela (`SoftBody3D`) apoyada entre dos barras de soporte, con una esfera (`RigidBody3D`) que cae sobre ella para ver cómo se deforma.

![Video Resultado](../images/img-claseSoftBodies/VideoSoftBodies.gif)

## Preparación de la Escena Base

1. Crear una nueva escena 3D con raíz `Node3D`.
2. Agregar los siguientes nodos, necesarios para poder ver e iluminar la escena al ejecutar el juego:
   - `WorldEnvironment`
   - `DirectionalLight3D`
   - `Camera3D`

## Creación de las Barras de Soporte

1. Crear dos nodos `MeshInstance3D`.
2. En ambos, asignar un `BoxMesh`.
3. Configurar el `BoxMesh` con `Size X = 0.2`, `Size Y = 1.0` y `Size Z = 2.0`.
4. Posicionar las barras a cada lado de la tela:
   - Barra izquierda → `Transform` → `Position X = -1`
   - Barra derecha → `Transform` → `Position X = 1`

   Estas barras actuarán como puntos de anclaje para los vértices del SoftBody.

![Configuración del BoxMesh para las barras de soporte](../images/img-claseSoftBodies/barras-soporte-boxmesh.png)

## Objeto de Colisión

1. Crear un nodo `RigidBody3D`.
2. Como hijos, agregar:
   - `MeshInstance3D` con un `SphereMesh`.
   - `CollisionShape3D` con un `SphereShape3D`.
3. Establecer `Position Y = 2` en el `RigidBody3D`.

![Árbol de nodos del objeto de colisión](../images/img-claseSoftBodies/objeto-colision-transform.png)
![Transform del RigidBody3D](../images/img-claseSoftBodies/objeto-colision-rigidbody.png)

## Preparación del SoftBody

### Creación de la tela

1. Crear una nueva escena con un nodo `SoftBody3D`.
2. En la propiedad `Mesh`, asignar un `PlaneMesh`.
3. Desplegar las propiedades del `PlaneMesh` y configurar `Size X = 2` y `Size Y = 2`, para que la tela cubra el espacio entre las dos barras.
4. Configurar además:
   - `Subdivide Width = 2`
   - `Subdivide Depth = 2`

Esto generará una malla con vértices adicionales que podrán ser anclados posteriormente.

![Preparación del PlaneMesh en el SoftBody3D](../images/img-claseSoftBodies/preparacion-planemesh.png)

### Armado del escenario completo

1. Volver a la escena principal del escenario de prueba (la creada en el primer paso).
2. Instanciar la escena de la tela (el `SoftBody3D` con el `PlaneMesh`) entre las dos barras de soporte.
3. Ajustar su posición para que quede apoyada entre ambas barras, con el `RigidBody3D` (objeto de colisión) por encima de ella. Como el `PlaneMesh` ya mide 2x2 (igual que la separación entre las barras), no hace falta escalarla.

![Escenario Completo](../images/img-claseSoftBodies/armado-escenario-completo.png)
