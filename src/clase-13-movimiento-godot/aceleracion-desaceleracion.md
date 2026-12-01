# Aceleración y Desaceleración

La aceleración y la desaceleración son las mecánicas y físicas que controlan cómo el personaje u objeto gana o pierde velocidad progresivamente.

Esto hace que, en lugar de ir desde 0 a su velocidad máxima instantáneamente, se crea un movimiento fluido con peso e inercia.

![Demo de aceleración y desaceleración](../images/img-claseMovimientoGodot/33-aceleracion-alta-vs-baja.gif)

## Aceleración

La aceleración define qué tan rápido el personaje llega a su velocidad máxima cuando el jugador se mueve.

**Aceleración alta:** El personaje alcanza la velocidad máxima más rápido.

![Demo con aceleración alta](../images/img-claseMovimientoGodot/22-aceleracion-alta.gif)

**Aceleración baja:** El personaje tarda más en alcanzar la velocidad máxima, creando una sensación de movimiento más "pesado", con mayor inercia.

![Demo con aceleración baja](../images/img-claseMovimientoGodot/23-aceleracion-baja.gif)

## Fricción

La fricción define qué tan rápido se detiene el personaje cuando se suelta el movimiento.

**Fricción alta:** El personaje se detiene casi instantáneamente cuando se suelta el movimiento. Hay poco o nada de deslizamiento, permitiendo un control más preciso.

![Demo con fricción alta](../images/img-claseMovimientoGodot/24-friccion-alta.gif)

**Fricción baja:** El personaje tarda en detenerse cuando se suelta el movimiento, generando efecto de deslizamiento.

Esto puede ser útil, por ejemplo, para aplicar efecto de resbalado cuando el jugador está sobre piso de hielo.

![Demo con fricción baja](../images/img-claseMovimientoGodot/25-friccion-baja.gif)

## Cómo Aplicar Aceleración / Desaceleración

Para aplicar la aceleración y desaceleración al proyecto, primero se deben declarar dos variables: una que defina la aceleración del personaje y otra que represente la fricción, usada para reducir gradualmente la velocidad cuando el jugador deja de desplazarse.

Agregalas debajo de `SPEED` y `JUMP_VELOCITY`:

```gdscript
const ACCELERATION = 1200.0
const FRICTION = 1500.0
```

En `_physics_process()`, reemplazá el bloque de la dirección por este:

```gdscript
    var direction := Input.get_axis("move_left", "move_right")

    if direction:
        velocity.x = move_toward(velocity.x, direction * SPEED, ACCELERATION * delta)
    else:
        velocity.x = move_toward(velocity.x, 0, FRICTION * delta)

    move_and_slide()
```

- **Con dirección:** `move_toward()` acerca `velocity.x` a la velocidad máxima (`direction * SPEED`), como mucho `ACCELERATION * delta` por frame.
- **Sin dirección:** `move_toward()` acerca `velocity.x` a 0, como mucho `FRICTION * delta` por frame, y el personaje frena de a poco.
