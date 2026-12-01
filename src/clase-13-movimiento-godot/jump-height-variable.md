# Jump Height Variable

La Jump Height Variable (o altura de salto variable) es una mecánica que hace que la altura del salto de un personaje cambie dinámicamente según cuánto tiempo se mantiene presionado el botón de salto.

Presionar rápidamente el botón hace que el personaje dé un salto más corto, mientras que si lo mantenemos presionado, el personaje llegará a su altura de salto máxima. De esta manera se consigue que el jugador pueda hacer que el personaje realice saltos con mayor precisión.

![Demo de Jump Height Variable](../images/img-claseMovimientoGodot/36-jump-height-variable.gif)

Agregá esto en `_physics_process()`, debajo del bloque del salto:

```gdscript
    if Input.is_action_just_released("jump") and velocity.y < 0:
        velocity.y /= 2
```

- **`is_action_just_released("jump")`:** detecta que el jugador soltó el botón de salto en este frame.
- **`velocity.y < 0`:** el personaje todavía sube, porque en Godot la `y` crece hacia abajo.
- **`velocity.y /= 2`:** la velocidad vertical se reduce a la mitad y el personaje empieza a caer antes.
