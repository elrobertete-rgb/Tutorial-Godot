# Física y colisiones

## CharacterBody

`CharacterBody` es el nodo principal para crear personajes que se mueven por código, ya sea en 2D con `CharacterBody2D` o en 3D con `CharacterBody3D`.

![Un CharacterBody2D camina, salta a una plataforma y se frena contra una pared](../images/Imagenes-SistemaNodos/character-body.gif)

Este nodo es muy útil para el jugador y para los enemigos: el script decide cómo se mueven y el nodo se encarga de que no atraviesen paredes ni pisos.

Algunas propiedades fundamentales de este nodo son `velocity`, un vector que indica hacia dónde y qué tan rápido se mueve el personaje, y la función `move_and_slide()`, que lo mueve con esa velocidad y lo hace deslizarse sobre los objetos con colisión en lugar de atravesarlos. Por último, `is_on_floor()` indica si está en el piso o no.

## StaticBody

`StaticBody` es el nodo principal para modelar elementos que no van a moverse, como podrían ser paredes, piedras o una plataforma. Está presente tanto en 2D como `StaticBody2D`, como en 3D como `StaticBody3D`.

![Piso, plataforma y pared hechos con StaticBody2D, con las colisiones visibles](../images/Imagenes-SistemaNodos/static-body.png)

Este nodo no tiene demasiadas propiedades ya que está diseñado para ser algo con poca interacción; las características más relevantes son la capacidad de colisionar con él y/o rebotar. Este puede ser útil para definir plataformas en algún juego platformer o para definir límites de mapa en un juego top view.

## CollisionShape

`CollisionShape` sirve para darle una forma de colisión a distintos objetos dentro de una escena, ya sea en 2D con `CollisionShape2D` o en 3D con `CollisionShape3D`.

![Formas de colisión de rectángulo, círculo y cápsula sobre tres objetos](../images/Imagenes-SistemaNodos/collision-shape.png)

Sin este nodo, los objetos físicos no podrían detectar colisiones correctamente dentro del juego. Es muy utilizado en personajes, paredes, enemigos y objetos interactivos.

Algunas propiedades fundamentales de este nodo son `shape`, que permite definir la forma de colisión del objeto, pudiendo ser un rectángulo, círculo, cápsula, entre otros. También posee propiedades relacionadas con el tamaño y la posición de la colisión para ajustarla correctamente al objeto visual.

## Area

`Area` sirve para detectar interacciones y objetos dentro de una zona determinada, ya sea en 2D con `Area2D` o en 3D con `Area3D`.

![El personaje entra en el Area2D de una moneda y la moneda desaparece](../images/Imagenes-SistemaNodos/area.gif)

Este nodo es muy útil para crear sistemas de detección como monedas coleccionables, zonas de daño, puertas automáticas o áreas que detectan cuando un jugador entra o sale de una región específica.

Algunas propiedades y funciones fundamentales de este nodo son la detección de cuerpos mediante señales como `body_entered` y `body_exited`, además de la utilización de `CollisionShape` para definir el área de detección. También puede utilizar máscaras y capas de colisión para decidir qué objetos puede detectar.

## RayCast

`RayCast` sirve para detectar colisiones mediante un rayo invisible, ya sea en 2D con `RayCast2D` o en 3D con `RayCast3D`.

![Un RayCast2D que gira y marca el punto donde choca con las cajas](../images/Imagenes-SistemaNodos/raycast.gif)

Este nodo es muy útil para detectar paredes, pisos, enemigos u objetos a distancia, siendo utilizado frecuentemente en sistemas de disparo, detección de suelo, interacción con objetos y visión de enemigos.

Algunas propiedades fundamentales de este nodo son `target_position`, que permite definir la dirección y distancia del rayo, y `enabled`, utilizada para activar o desactivar la detección. También posee funciones como `is_colliding()` para verificar si el rayo está chocando con algún objeto y `get_collider()` para obtener el objeto detectado.

## RigidBody

`RigidBody` sirve para crear objetos controlados por el motor de físicas, ya sea en 2D con `RigidBody2D` o en 3D con `RigidBody3D`.

![Cajas y pelotas RigidBody2D que caen y chocan entre sí](../images/Imagenes-SistemaNodos/rigid-body.gif)

Este nodo es muy útil para crear cajas, pelotas, vehículos u objetos que necesiten reaccionar de manera realista a fuerzas, gravedad y colisiones dentro del juego.

Algunas propiedades fundamentales de este nodo son `mass`, que define el peso del objeto, y `gravity_scale`, utilizada para controlar cómo afecta la gravedad al cuerpo. También posee funciones para aplicar fuerzas e impulsos, permitiendo generar movimientos y reacciones físicas más realistas.

## CollisionPolygon2D / CollisionPolygon3D

`CollisionPolygon` sirve para definir una zona de colisión mediante una forma personalizada, ya sea en 2D con `CollisionPolygon2D` o en 3D con `CollisionPolygon3D`.

![Pelotas apoyadas sobre un terreno irregular con CollisionPolygon2D](../images/Imagenes-SistemaNodos/collision-polygon.png)

Este nodo es muy útil para objetos que necesitan colisiones más específicas que un rectángulo, círculo o cápsula, como terrenos irregulares, plataformas con formas complejas, paredes inclinadas o zonas de detección personalizadas.

Algunas propiedades fundamentales de este nodo son los puntos del polígono, que permiten definir manualmente la forma de la colisión, y su posición dentro de la escena. También puede utilizarse junto con cuerpos físicos como `StaticBody`, `Area` o `CharacterBody` para que el objeto pueda detectar o bloquear colisiones correctamente.

## PhysicalBone2D / PhysicalBone3D

`PhysicalBone` sirve para aplicar comportamiento físico a huesos de un esqueleto, ya sea en 2D con `PhysicalBone2D` o en 3D con `PhysicalBone3D`.

Este nodo es muy útil para crear movimientos físicos en personajes o criaturas, como caídas, golpes, ragdolls o partes del cuerpo que reaccionan a la física.

Algunas propiedades fundamentales de este nodo están relacionadas con la conexión al hueso que controla, sus límites de movimiento y su comportamiento físico. También suele utilizarse junto con `Skeleton2D` o `Skeleton3D` para lograr animaciones más realistas cuando un personaje recibe una fuerza o pierde el control normal de sus animaciones.

## SoftBody3D

`SoftBody3D` sirve para crear objetos 3D deformables mediante físicas.

![Una tela SoftBody3D que cae sobre una caja y se deforma](../images/Imagenes-SistemaNodos/soft-body.gif)

Este nodo es muy útil para simular telas, gelatina, cuerdas, redes, superficies flexibles o elementos que necesiten deformarse al recibir movimiento, gravedad o colisiones.

Algunas propiedades fundamentales de este nodo están relacionadas con la malla deformable, la simulación física y la rigidez del objeto. También puede interactuar con otros cuerpos físicos de la escena para generar movimientos más naturales y flexibles.

**Para practicarlo:** [Layers de Colisiones](../clase-12-layers-colisiones/introduccion-colisiones.md), [Tutorial de Movimiento en Godot](../clase-13-movimiento-godot/introduccion.md), [Soft Bodies](../clase-8-soft-bodies/introduccion.md) y [Skeletons, Kinematics y Ragdolls](../clase-22-skeletons-kinematics/skeletons-kinematics-ragdolls.md).
