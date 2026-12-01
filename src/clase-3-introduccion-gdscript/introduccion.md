# Introducción a GDScript - Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Crear y ejecutar un script en el editor de Godot y depurar sus errores.
> - Usar variables, tipos, funciones y signals.
> - Controlar el flujo con condicionales y bucles, y organizar datos con arrays y diccionarios.
> - Aplicar los conceptos básicos de programación orientada a objetos: clases, herencia y polimorfismo.
>
> **Requisitos previos:** nociones básicas del editor de Godot (ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)).

En este capítulo se introduce el lenguaje GDScript dentro de Godot.

Se trabajarán conceptos básicos como el uso del IDE, scripts, variables, funciones, estructuras de control, estructuras de datos y conceptos de programación orientada a objetos.

![Capitulo 2 - Introducción a GDScript](../images/img-clase3/diapo1.png)

## ¿Qué utilizan los programadores?

Los programadores pueden utilizar distintas herramientas para desarrollar software, dependiendo del lenguaje, el motor, el flujo de trabajo y las necesidades del proyecto.

En esta clase se trabajará con el IDE incluido por defecto en Godot.

## IDE

IDE significa:
**Entorno de Desarrollo Integrado**

Un IDE es usado principalmente para:

- Editar archivos de código fuente
- Automatizar la compilación
- Depurar programas

Algunos IDE proveen compilador, intérprete o ambos.

## Funciones adicionales de un IDE

Un IDE puede incluir herramientas como:

- Syntax highlighting para varios lenguajes.
- Ventana de comandos.
- Completud de código.
- Tests de unidad.
- Métricas.
- Versionado.
- Pila de llamadas.
- Buscador de clases.
- Diagrama de jerarquía de clases/objetos.

## Herramientas combinadas

Algunos desarrolladores mezclan herramientas para optimizar el tiempo.

Por ejemplo:

- Editor 4Coder.
- Depurador RemedyBG.

## Manos a la obra

Vamos a crear un proyecto en Godot y una nueva escena, y le vamos a agregar un script.

1. Creá un nodo `MeshInstance3D`.
2. En el Inspector, asignale un recurso `BoxMesh` para que tenga forma de cubo. <!-- TODO: confirmar si este paso se explica así en la clase original, o si el BoxMesh se asigna de otra forma -->
3. Creá un script y llamalo `Aprendiendo`.
4. Asignaselo al cubo haciendo click derecho sobre el nodo y eligiendo "Añadir Script".

<div class="imagenes-dobles">
  <img src="../images/img-clase3/diapo2.png" alt="GDScript">
  <img src="../images/img-clase3/diapo3.png" alt="GDScript">

</div>
