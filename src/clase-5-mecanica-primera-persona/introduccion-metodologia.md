# Mecánica en primera persona

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Aplicar una metodología para prototipar una mecánica en primera persona.
> - Implementar el desplazamiento del jugador y el control de cámara.
> - Usar raycasting y disparo por proyectiles.
> - Programar bots enemigos y un Game Manager de ronda.
>
> **Requisitos previos:** GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y nociones de escenas/nodos 3D (ver [Sistema de Nodos y TSCN](../clase-34-sistema-nodos/introduccion.md)).

En este capítulo se desarrolla una mecánica en primera persona utilizando Godot.

Se trabaja el movimiento del jugador, el control de cámara, el disparo por raycasting y por proyectiles, la creación de bots enemigos, su comportamiento al recibir daño y perseguir al jugador, un temporizador de ronda y la administración general del juego mediante un Game Manager.

## Metodología para desarrollar una mecánica en primera persona

Antes de escribir una sola línea de código, conviene ordenar el trabajo en pasos. Esta metodología se puede reutilizar para cualquier mecánica de juego, no solo esta:

**1. Relevar qué quieren los diseñadores.** Definir en una frase simple qué se quiere lograr. En este caso: un juego en primera persona en el que haya que eliminar bots que persigan al jugador durante 30 segundos.

**2. Dividir los requerimientos en partes.** Separar el problema grande en tareas más chicas y manejables:

- Creación de la geometría básica del escenario.
- Movimiento de la cámara y del jugador.
- Disparo por raycasting y por proyectiles.
- Instanciación de bots enemigos.
- Comportamiento de los bots al recibir daño y al perseguir al jugador.
- Implementación de un timer para la ronda.
- Generación de la build final del juego.

**3. Reconocer los objetos esenciales para la mecánica y cómo colaboran entre sí.** Antes de programar, identificar qué "actores" participan y qué hace cada uno:

- **Jugador:** se mueve, apunta y dispara.
- **Bots:** persiguen al jugador y reciben daño.
- **Reglas del juego:** las rondas duran 30 segundos, cada bot soporta 3 disparos y los bots persiguen constantemente al jugador.

**4. Programar la solución.** Recién en este paso se empieza a escribir código, siguiendo el orden definido en el punto 2.

**5. Probar y mejorar.** Jugar lo hecho, detectar problemas o cosas que no se sienten bien, y ajustar.

## Por qué registrar el trabajo

A medida que se van resolviendo las tareas del punto anterior, conviene llevar un registro en una planilla de cálculo. Esto ayuda a mejorar la capacidad de estimación a futuro y además:

- Transmite seguridad a uno mismo y al resto del equipo.
- Facilita la planificación de las próximas tareas.
- Facilita armar un presupuesto si el proyecto lo requiere.

En la planilla conviene anotar:

- Las tareas a programar.
- Cuánto tiempo se estima que va a llevar cada una.
- Cuánto tiempo llevó realmente.
- Tareas nuevas que hayan surgido en el camino (por bugs, falta de especificación inicial, etc.), ya que casi siempre aparecen imprevistos que no se tuvieron en cuenta al principio.
