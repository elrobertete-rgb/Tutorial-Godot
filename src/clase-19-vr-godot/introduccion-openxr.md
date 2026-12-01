# Creación de un Videojuego de Realidad Virtual en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Configurar OpenXR en Godot y la escena del personaje XR.
> - Implementar movimiento, agarre de objetos e interacción en VR.
> - Usar snapzones, hand tracking y exportar a Android.
>
> **Requisitos previos:** Godot 4.8 instalado (ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)), nociones de escenas/nodos 3D (ver [Sistema de Nodos y TSCN](../clase-34-sistema-nodos/introduccion.md)) y GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)).

## ¡Bienvenido!

El objetivo de este tutorial es que puedas crear tu propio videojuego de realidad virtual en Godot.

Va a ser un prototipo sencillo que contenga las mecánicas esenciales de cualquier juego VR, para que tengas las herramientas básicas por si después querés desarrollar algo más complejo.

Para lograrlo, vas a tener que seguir paso a paso lo explicado en este capítulo.

Lo mejor de todo es que no necesitás experiencia previa en realidad virtual **ni un casco VR**: vamos a probar el juego con un simulador.

## ¿Qué es OpenXR?

Antes de crear el proyecto, empecemos por una breve explicación inicial.

Godot usa OpenXR, desarrollado por The Khronos Group, para la creación de videojuegos de XR (Realidad Extendida). XR es un término general que abarca tanto a la realidad virtual (VR), como a la realidad aumentada (AR) y a la realidad mixta (MR).

OpenXR es un estándar abierto y gratuito que permite que tu juego funcione en múltiples dispositivos de XR sin necesidad de reprogramarlo para cada hardware específico.

Antes, si un desarrollador creaba una aplicación de realidad extendida, estaba obligado a crear una versión distinta para cada marca de cascos del mercado. Pero ahora, podemos ahorrar mucho tiempo y recursos al construir una única solución que podrá ser ejecutada en casi cualquier visor, ya que casi todo visor moderno soporta OpenXR.

Además, y como lo explica Ron Bessems (Ingeniero de Software en Meta), esto baja muchísimo la barrera de entrada y le abre la puerta a nuevos desarrolladores e ideas.

## ¿Y por Qué Godot Usa OpenXR?

Godot usa OpenXR porque este logró convertirse en el estándar dentro de la industria, y nos facilita un montón a nosotros el desarrollo para múltiples dispositivos distintos. Pero ese no es el único motivo.

Godot es un motor de videojuegos gratuito y de código abierto bajo la licencia MIT, por lo que no debemos pagar ninguna regalía y eso nos permite quedarnos con el 100% de las ganancias generadas por nuestros videojuegos.

OpenXR entonces va en sintonía con la forma de hacer las cosas de Godot, siendo ambos gratuitos, de código abierto y rechazando el vendor lock-in, es decir, evitando volvernos dependientes de un único proveedor.
