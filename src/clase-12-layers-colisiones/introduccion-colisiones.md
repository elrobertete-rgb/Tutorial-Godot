# Layers de Colisiones en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Diferenciar Collision Layers y Collision Masks.
> - Configurar capas de colisión con nombres en el proyecto.
> - Detectar objetos con `RayCast2D`.
>
> **Requisitos previos:** haber hecho el capítulo anterior, [Layers de Rendering](../clase-12-layers-rendering/introduccion-rendering.md), donde se arma el juego de ejemplo.

Este capítulo continúa el anterior, Leyes de Rendering, y usa el juego que armamos ahí: un pequeño juego de plataformas donde el jugador puede cambiar entre cuatro colores (azul, verde, rojo y violeta) y **solo choca con las plataformas de su color**; las demás las atraviesa. Ahora vamos a ver en detalle cómo funcionan las colisiones por capas que usa.

## Collision Layer y Collision Mask

Cada objeto con física (`StaticBody2D`, `CharacterBody2D`, `Area2D`, etc.) tiene dos configuraciones:

- **Collision Layer:** indica a qué capa **pertenece** el objeto, es decir, su "categoría". Por ejemplo: la plataforma azul está en la capa _Azul_ y el jugador en la capa _Jugador_.
- **Collision Mask:** indica qué capas **detecta** el objeto, o con cuáles choca. Funciona como un filtro.

|              | Collision Layer            | Collision Mask                  |
| ------------ | -------------------------- | ------------------------------- |
| **Define**   | En qué capa está el objeto | Qué capas detecta el objeto     |
| **Pregunta** | "¿Quién soy?"              | "¿Con qué choco o qué detecto?" |

Un objeto puede estar en varias capas y detectar varias capas a la vez.

**La regla clave:** un objeto A choca con (o detecta a) un objeto B cuando **la Mask de A incluye la Layer de B**. Dos ejemplos del juego:

- La plataforma azul está en la Layer _Azul_. Cuando el jugador es azul, su Mask incluye _Azul_ y se puede parar sobre ella. Si cambia a verde, su Mask pasa a ser _Verde_: la plataforma azul sigue ahí, pero el jugador la atraviesa.
- La moneda es un `Area2D` cuya Mask incluye solo la capa _Jugador_. Por eso únicamente el jugador puede juntarla; un enemigo que pase por encima no la activa.

## Tipos de Layers en Godot

- **Physics Layers:** controlan las colisiones. Son las que vemos en este capítulo.
- **Rendering (Visual) Layers:** controlan qué se dibuja en pantalla y no afectan las colisiones. Las vimos en el capítulo anterior, Layers de Rendering.
- **Navigation Layers:** indican por qué zonas pueden moverse los personajes con IA. No se usan en este tutorial.
