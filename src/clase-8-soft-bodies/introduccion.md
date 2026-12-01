# Soft Bodies

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Diferenciar cuerpos rígidos de cuerpos blandos (Soft Bodies).
> - Configurar los parámetros básicos y avanzados de un `SoftBody`.
> - Usar pinned points y attachments, y corregir por subdivisiones.
>
> **Requisitos previos:** nociones de física (ver [Física y colisiones](../clase-34-sistema-nodos/fisica-colisiones.md)) y mallas 3D en Godot (ver [Armar una escena](../clase-2-introduccion-git-godot/escenas-nodos-recursos.md)).

## Introducción

En este tutorial se explicará cómo configurar y optimizar sistemas de Soft Bodies (Cuerpos Blandos) para videojuegos. El objetivo es comprender las herramientas esenciales para dar un realismo orgánico a los objetos y personajes, logrando que se deformen y reaccionen de manera fluida con el entorno.

Todos los ejemplos y ejercicios de esta guía se aplicarán paso a paso, aprendiendo a diferenciar estos sistemas de las físicas rígidas tradicionales y entendiendo cómo configurar cada parámetro para evitar errores comunes de rendimiento.

**Contenidos:**

- Rigid Bodies vs. Soft Bodies
- Limitaciones
- Parámetros
- Interacción y Colisiones
