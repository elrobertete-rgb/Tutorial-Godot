# Method Track

## ¿Qué es el Method Track?

A diferencia de otros Tracks, el Method Track no modifica propiedades ni reproduce sonidos directamente. Su función es **llamar métodos de un script** cuando la animación alcanza determinados Keyframes. Actúa como un puente directo entre el `AnimationPlayer` y tus scripts de código.

En lugar de programar temporizadores (`Timers`) o calcular mediante código el milisegundo exacto en el que ocurre una acción, dejás que la línea de tiempo de la animación se encargue de "despertar" a las funciones del script.

**Usos en la industria:**

- **Efectos de sonido:** Reproducir el sonido de pisadas exactamente en el frame donde el pie del personaje toca el suelo al correr.
- **Invulnerabilidad temporal (I-Frames):** Durante una voltereta o esquive, el Method Track puede activar y desactivar la inmunidad exactamente en los fotogramas deseados.
- **Efectos visuales:** Crear una pequeña nube de polvo o partículas justo cuando un objeto cae pesadamente.

## Práctica: Haciendo Hablar a la Pelota

### Paso 1 — Preparar el Script

En `ball.tscn`, seleccioná el nodo raíz `Ball (Area2D)` y creale un script con la siguiente función:

```gdscript
extends Area2D
func notificar_impacto():
    print("¡La pelota tocó el suelo!")
```

### Paso 2 — Crear la Pista de Métodos

1. Abrí el panel de `AnimationPlayer` con la animación `bounce` seleccionada.
2. Hacé clic en `+ Add Track` y elegí `Call Method Track`.
3. Seleccioná el nodo raíz `Ball` → `Ok`. Verás que se añade un nuevo track con un punto verde llamado `Functions`.

### Paso 3 — Insertar el Keyframe de Activación

1. Mové el cursor azul de la línea de tiempo al segundo `0.0`, el momento del impacto contra el suelo.
2. Hacé clic derecho sobre la línea verde del Method Track en ese segundo y seleccioná `Insert Key`.
3. Se abrirá una ventana con todas las funciones del script. Seleccioná `notificar_impacto` → `Open`.

### Paso 4 — Probar el Resultado

Ejecutá el proyecto con `Play`. En la pestaña `Output` (Consola) del panel inferior, vas a ver que el mensaje `¡La pelota tocó el suelo!` se imprime de forma automática y repetitiva cada vez que la pelota toca el suelo.

![Demo del Method Track imprimiendo en consola](../images/img-claseAnimacion/16-demo-method-track.gif)
