# Animación en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Aplicar los principios de animación.
> - Usar `AnimationPlayer` con keyframes, tracks y method tracks.
> - Crear animaciones con Tweens y `AnimationTree` (state machines).
>
> **Requisitos previos:** conocimientos básicos de Godot (crear escenas, añadir nodos y guardar archivos; ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)), uso básico de TileMapLayer para pintar un suelo simple (ver [Tilemaps](../clase-29-tilemaps/tilemaps.md)) y nociones básicas de GDScript (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)).

## Introducción

En este capítulo se estudiarán las principales herramientas de animación de Godot, aprendiendo a crear movimientos, controlar transiciones entre animaciones y mejorar la calidad visual de los personajes y objetos dentro de un videojuego.

A lo largo del capítulo se trabajará con **AnimationPlayer**, **AnimationTree** y **Tweens**, además de técnicas para organizar animaciones, sincronizar eventos y aplicar principios de animación que aporten mayor realismo y expresividad.

## ¿Qué es una Animación?

La animación es el proceso mediante el cual se modifican propiedades de un objeto a lo largo del tiempo para generar la ilusión de movimiento o cambio. En los videojuegos, se utiliza para dar vida a personajes, interfaces, cámaras, efectos visuales y elementos del escenario.

Una animación no se limita únicamente al movimiento de un objeto. También puede emplearse para cambiar su apariencia, tamaño, orientación o comportamiento de forma gradual o instantánea.

**Propiedades que pueden animarse:** posición, rotación, escala, color, transparencia, visibilidad, intensidad de luces y parámetros de materiales, cámaras o sonidos.

**Ejemplos:** un personaje caminando, una puerta que se abre, un botón que aumenta de tamaño al pasar el cursor, una luz que parpadea o un objeto que aparece y desaparece gradualmente.

![Ejemplo Animacion](../images/Imagenes-Animacion/animation_tree.gif)
