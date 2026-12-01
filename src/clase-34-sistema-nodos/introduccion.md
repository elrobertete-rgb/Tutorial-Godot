# Sistema de Nodos y TSCN

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Comprender qué son las escenas y el formato `.tscn`.
> - Reconocer los nodos base para física, renderizado, cámaras e iluminación.
> - Identificar nodos de partículas, audio, animación y UI.
>
> **Requisitos previos:** nociones básicas del editor de Godot (ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)).

## Escenas

Las escenas son uno de los elementos principales para desarrollar proyectos, ya que permiten organizar nodos dentro de una misma estructura reutilizable.

Una escena puede representar distintos elementos del juego, como un personaje, enemigo, menú, nivel, proyectil o incluso un objeto pequeño como una moneda. Gracias a esto, es posible trabajar de forma más ordenada y modular durante el desarrollo.

La utilidad principal de las escenas es facilitar la organización y reutilización. Por ejemplo, un personaje 2D puede agrupar en una única escena todos los nodos que necesita:

```text
Jugador (CharacterBody2D)
├── AnimatedSprite2D
├── CollisionShape2D
└── Camera2D
```

También conviene generar escenas genéricas, ya que permiten reutilizar estructuras sin necesidad de volver a crear los mismos nodos desde cero. Esto ayuda a ahorrar tiempo, mantener un proyecto más organizado y realizar cambios más fácilmente. Por ejemplo, una escena genérica de enemigo puede utilizarse para distintos tipos de enemigos cambiando únicamente algunas propiedades como velocidad, vida o animaciones.

## Organización de nodos

Los nodos de Godot pueden agruparse en las siguientes categorías:

- [Nodos base y estructura](nodos-base-estructura.md)
- [Física y colisiones](fisica-colisiones.md)
- [Visuales](renderizado-visuales.md): renderizado, escenarios y mapas, cámaras, iluminación y ambiente
- [Animación, movimiento, partículas y audio](animacion-movimiento-audio.md)
- [Interfaz de usuario, red y herramientas](interfaz-red-herramientas.md)

Antes de las categorías, [Escenas guardadas: .tscn y .scn](packed-scenes.md) muestra cómo guarda Godot una escena en un archivo.

En cada categoría se detallan sus nodos principales, para qué se usa cada uno y sus propiedades fundamentales.
