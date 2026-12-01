# Skeletons, Kinematics y Ragdolls

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Configurar rigging y `Skeleton2D`/`Skeleton3D`.
> - Diferenciar cinemática directa (FK) e inversa (IK).
> - Usar joints y crear ragdolls físicos.
>
> **Requisitos previos:** nociones de física (ver [Física y colisiones](../clase-34-sistema-nodos/fisica-colisiones.md)) y modelos 3D en Godot (ver [Importación de Blender a Godot y Materiales](../clase-7-importacion-materiales/introduccion.md)).

## Introducción

En este capítulo se explica cómo configurar sistemas de rigging y simulación de físicas para personajes en Godot 4.8. El objetivo es comprender las herramientas esenciales para dar dinamismo a los personajes y lograr que reaccionen con el entorno.

Todos los ejemplos y capturas de pantalla de esta guía se aplicarán sobre las escenas que crearemos desde cero, utilizando los modelos 3D y elementos descargados de fuentes externas.

Contenidos:

- Rigging (Skeleton 2D)
- Skeleton 3D
- Forward Kinematics (FK) vs. Inverse Kinematics (IK)
- Joints (Articulaciones)
- Ragdolls
