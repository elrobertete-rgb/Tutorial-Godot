# Crear un HeatMap en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Explicar qué es un heatmap y para qué se usa en el desarrollo de juegos.
> - Guardar datos del juego en Google Sheets usando Apps Script como servidor.
> - Enviar y recibir datos con `HTTPRequest` y JSON.
> - Dibujar un heatmap de muertes encima de un nivel con `_draw()`.
>
> **Requisitos previos:** GDScript intermedio (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y Autoloads (ver [Game.gd: el script global](../clase-16-gestion-escenas/game-manager-global.md)). Ayuda conocer JSON (ver [Guardado de Slots](../clase-11-save-slots/introduccion.md)).

## ¿Qué es un heatmap?

Un heatmap (mapa de calor) muestra sobre el nivel dónde pasa algo muchas veces: las zonas con pocos eventos se pintan de verde y las que tienen muchos, de rojo. En este capítulo, el evento es **la muerte del jugador**.

Sirve para analizar un juego con datos reales en lugar de suposiciones: si muchos jugadores mueren en el mismo salto, ese salto probablemente es demasiado difícil, o el peligro no se ve a tiempo. Para que tenga sentido, tiene que juntar las muertes de **muchas partidas y muchos jugadores**, no solo las de una computadora. Por eso las muertes se guardan en internet, en una planilla de Google Sheets.

## Cómo funciona

El sistema tiene tres piezas:

- **Godot (el juego):** cada vez que el jugador muere, manda la posición y la causa.
- **Apps Script (el servidor):** un programa gratuito de Google que recibe esos datos por HTTP.
- **Google Sheets (la base de datos):** una planilla donde cada muerte es una fila.

```text
Godot  ── muerte (x, y, causa) ──▶  Apps Script  ──▶  Google Sheets (hoja Muertes)
Godot  ◀── lista de muertes ─────  Apps Script  ◀──  Google Sheets
   │
   └─▶ HeatmapOverlay dibuja la lista encima del nivel (tecla H)
```

## Proyecto base

Se usa el juego de plataformas de Scorpion, el mismo del capítulo de localización: [Proyecto base](https://drive.google.com/file/d/1BMF95Wa3SVftAv25ye0-tDdXRJ0FD82T/view?usp=sharing). Ya trae el nivel (`game.tscn`), el jugador (`Scorpion`) y un enemigo que patrulla (`Enemy`, el ojo volador).

Al proyecto se le agregan dos formas de morir, el envío de las muertes y el heatmap:

```text
res://scripts/analitica.gd        → Autoload "Analitica": habla con Apps Script
res://scripts/peligro.gd          → en cada zona que mata al jugador
res://scripts/heatmap_overlay.gd  → dibuja el heatmap
```

```text
Game (Node2D)
├── … (el resto del nivel: TileMap, Scorpion, Enemy, etc.)
├── ZonaMuerte (Area2D)          → peligro.gd (causa = "vacio")
│   └── CollisionShape2D
├── HeatmapOverlay (Node2D)      → heatmap_overlay.gd
└── HeatmapUI (CanvasLayer)
    └── Botones (HBoxContainer)
        ├── Todas (Button)
        ├── Enemigo (Button)
        ├── Vacio (Button)
        └── Total (Label)
```

```text
Enemy (Node2D)                   → enemy.gd
├── AnimatedSprite2D
└── Hitbox (Area2D)              → peligro.gd (causa = "enemigo")
    └── CollisionShape2D
```

El capítulo sigue este orden: primero se arma el servidor (la planilla y Apps Script), después el juego manda las muertes y, por último, se dibuja el heatmap.
