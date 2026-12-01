# Mecánica en tercera persona

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Prototipar una mecánica en tercera persona desde una escena base.
> - Implementar el movimiento del jugador y la cámara en tercera persona.
> - Agregar coleccionables, colisiones, UI, salto y materiales físicos.
> - Generar la build final del juego.
>
> **Requisitos previos:** GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y nociones de escenas/nodos 3D (ver [Sistema de Nodos y TSCN](../clase-34-sistema-nodos/introduccion.md)).

En este capítulo se desarrolla una mecánica en tercera persona utilizando Godot.

Se trabaja desde la preparación de la escena base hasta el movimiento del jugador, cámara, objetos recolectables, colisiones, interfaz de usuario, salto, materiales físicos y build final del juego.

## ¿Cómo crear una mecánica de juego?

Se comienza prototipando para:

- Verificar que se entendió lo que hay que hacer.
- Verificar que sea divertida la idea.

Se debe tener una metodología de desarrollo clara.

## Metodología para desarrollar una mecánica

**1. Relevar qué quieren los diseñadores:** juego de plataformas en tercera persona en el que una pelota tenga que recorrer un escenario para recolectar una cantidad de objetos determinada que permita pasar de nivel.

**2.Dividir los requerimientos en partes:**

- Creación de la geometría básica del escenario.
- Captura de los movimientos del jugador.
- Representación de la pelota y que se mueva acorde.
- Representación de objetos recolectables.
- Movimiento de cámara.
- Detección de objetos recolectados para saber cuándo pasó el nivel.
- UI.
- Realizar la build del juego.

**3. Reconocer los objetos esenciales para la mecánica y cómo colaboran entre sí:**

- Pelota: mover y recolectar.
- Objetos recolectables.
- Regla Nº 1: si la pelota recolecta todos los objetos, el jugador pasa de nivel.

**4. Programar la solución.** Recién en este paso se empieza a escribir código, siguiendo el orden definido en el punto 2.

**5. Probar y mejorar.** Jugar lo hecho, detectar problemas o cosas que no se sienten bien, y ajustar.

## Orden de ejecución en Godot versión 4.8

El orden de ejecución simplificado en Godot es:

- **`_enter_tree()`:** se ejecuta una vez al entrar en la escena.
- **`_ready()`:** se ejecuta una vez cuando el nodo y sus hijos están listos.
- **`_physics_process(delta)`:** se ejecuta a intervalos constantes, independiente del framerate.
- **`_process(delta)`:** se ejecuta una vez por frame, pero su frecuencia puede variar si la tasa de cuadros no es constante. Usar `delta` te permite suavizar las actualizaciones según el tiempo transcurrido.

Un par de datos adicionales para tener en cuenta:

- Es común usar `_process()` en nodos hijos, por ejemplo cámaras.
- Para UI, Godot usa nodos `Control`; para dibujos personalizados, existe la función `_draw()`.
