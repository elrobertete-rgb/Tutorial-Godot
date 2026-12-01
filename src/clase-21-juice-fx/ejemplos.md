# Ejemplos

## 1. Screen Shake

La cámara vibra brevemente durante:

- **Explosiones:** la sacudida acompaña la onda expansiva.
- **Golpes:** se nota que el ataque conectó.
- **Disparos:** cada disparo se siente con retroceso.
- **Aterrizajes fuertes:** una caída desde lo alto transmite peso.

Esto transmite:

- **Fuerza:** el golpe parece más potente.
- **Impacto:** se siente que algo chocó de verdad.
- **Intensidad:** el momento se percibe más peligroso o caótico.

Ejemplo: En un juego de pelea, un golpe fuerte sin shake puede sentirse débil.

Con shake el impacto parece más potente. Eso sí, tiene que ser corto y suave: si dura mucho o es muy fuerte, marea.

![Screen Shake](../images/imagenes-juice/ScreenShake.gif)

## 2. Freeze Frames (Hit Stop)

El juego se congela durante milisegundos al golpear. Ese instante quieto le da tiempo al ojo para registrar el golpe.

Aunque dure muy poco, aumenta muchísimo la sensación de impacto: el golpe parece tener más peso.

Muy usado en:

- **Juegos de pelea:** marca cada golpe que conecta y ayuda a seguir el combate.
- **Hack and slash:** con muchos enemigos a la vez, hace que cada corte se sienta.
- **Shooters:** remarca el disparo que derriba a un enemigo.

Ejemplo: cuando el jugador destruye un enemigo, el juego se pausa 0.05 segundos. Es casi imperceptible, pero el golpe se siente más “pesado”.

En Godot, podés agregar esta función al script del jugador y llamarla cuando golpea a un enemigo:

```gdscript
func hit_stop(duracion: float = 0.05) -> void:
    Engine.time_scale = 0.0
    await get_tree().create_timer(duracion, true, false, true).timeout
    Engine.time_scale = 1.0
```

`Engine.time_scale = 0.0` congela el juego. El último `true` del timer hace que siga contando aunque el juego esté congelado; si no, nunca terminaría.

**Variante: cámara lenta.** Cuando muere el personaje (o cae el último enemigo), en vez de congelarse, el juego va más lento por un momento. Así el final se vuelve más dramático. Es la misma idea, con `time_scale` en 0.3 en lugar de 0:

```gdscript
func camara_lenta(escala: float = 0.3, duracion: float = 1.0) -> void:
    Engine.time_scale = escala
    await get_tree().create_timer(duracion, true, false, true).timeout
    Engine.time_scale = 1.0
```

![Freeze Frame](../images/imagenes-juice/FreezeFrames2.gif)

## 3. Zoom dinámico

La cámara puede:

- **Acercarse durante ataques:** la acción ocupa más pantalla y se siente más intensa.
- **Alejarse en exploración:** se ve más del mapa y de lo que viene.
- **Enfatizar momentos importantes:** por ejemplo, la aparición de un jefe.

Esto ayuda a dirigir la atención del jugador.

![Zoom Dinamico](../images/imagenes-juice/Zoom.gif)

En Godot se puede lograr cambiando entre Phantom Cameras con distinto **Zoom**, como en el capítulo de [Cámaras](../clase-20-camara/phantom-camera.md).

## 4. Squash & Stretch

El sprite se estira cuando se mueve rápido (por ejemplo, al saltar) y se aplasta cuando choca (al aterrizar). Mantiene el volumen: si se estira hacia arriba, se afina a los costados. Así el personaje parece elástico y con peso.

![Squash & Strech](../images/imagenes-juice/StrechQuash.gif)

Es uno de los principios de animación que vimos en [Principios de animacion](../clase-15-animacion/principios-animacion.md).

En Godot, se puede hacer con un Tween sobre la escala del sprite. Por ejemplo, llamando a esta función al aterrizar:

```gdscript
func squash() -> void:
    var tween := create_tween()
    tween.tween_property($Sprite2D, "scale", Vector2(1.3, 0.7), 0.08)
    tween.tween_property($Sprite2D, "scale", Vector2.ONE, 0.15)
```

Para el estiramiento al saltar, usá `Vector2(0.8, 1.2)`.

## 5. Diálogos con ritmo

El texto de un diálogo aparece letra por letra, como si el personaje estuviera hablando, con pausas en las comas y los puntos. Las palabras importantes pueden temblar para transmitir miedo, enojo o nervios. Así el diálogo tiene ritmo y emoción, en vez de aparecer todo de golpe.

![Dialogos con ritmo](../images/imagenes-juice/DialogoRitmo.gif)

En Godot se hace con un `RichTextLabel` que tenga activado **BBCode Enabled**.

**¿Qué es BBCode?** Es una forma de darle formato al texto con **etiquetas entre corchetes**. Una etiqueta abre (`[b]`) y otra igual con barra cierra (`[/b]`); el texto del medio recibe el efecto. Para que funcione, en el **Inspector** del `RichTextLabel` activá **BBCode Enabled** y escribí el texto en la propiedad **Text**.

Algunas etiquetas útiles:

| Etiqueta                          | Qué hace                                                                 | Ejemplo                                    |
| --------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------ |
| `[b]…[/b]`                        | Negrita                                                                  | `[b]Importante[/b]`                        |
| `[i]…[/i]`                        | Cursiva                                                                  | `[i]susurro[/i]`                           |
| `[color=…]…[/color]`              | Cambia el color                                                          | `[color=red]peligro[/color]`               |
| `[font_size=…]…[/font_size]`      | Cambia el tamaño                                                         | `[font_size=32]¡NO![/font_size]`           |
| `[shake rate=… level=…]…[/shake]` | Hace temblar el texto. `rate` es la velocidad y `level`, cuánto se mueve | `[shake rate=20 level=5]¡Cuidado![/shake]` |
| `[wave amp=… freq=…]…[/wave]`     | Mueve las letras en onda                                                 | `[wave amp=50 freq=5]Hola~[/wave]`         |
| `[rainbow]…[/rainbow]`            | Cambia los colores como un arcoíris                                      | `[rainbow]¡Ganaste![/rainbow]`             |

Las etiquetas se pueden combinar: `[color=red][shake]¡Corré![/shake][/color]`.

- **Texto que tiembla:** se escribe con la etiqueta `[shake]`, por ejemplo `[shake rate=20 level=5]¡Cuidado![/shake]`.
- **Letra por letra con pausas:**

```gdscript
func escribir(texto: String) -> void:
    $RichTextLabel.text = texto
    $RichTextLabel.visible_characters = 0
    var letras = $RichTextLabel.get_parsed_text()
    for letra in letras:
        $RichTextLabel.visible_characters += 1
        var espera := 0.03
        if letra in ".,!?":
            espera = 0.25
        await get_tree().create_timer(espera).timeout
```

`get_parsed_text()` devuelve el texto sin las etiquetas, y `visible_characters` cuenta solo las letras visibles. Por eso las etiquetas BBCode no se "escriben" letra por letra.

## 6. Sonido con variación

Cada acción (un salto, un golpe, agarrar una moneda) tiene su sonido. Si siempre suena idéntico, termina cansando. Cambiar un poco el tono (pitch) en cada repetición lo hace más natural.

En Godot, en vez de llamar directo a `play()`, podés usar esta función:

```gdscript
func sonar(sonido: AudioStreamPlayer) -> void:
    sonido.pitch_scale = randf_range(0.9, 1.1)
    sonido.play()
```

## 7. Knockback (retroceso)

Al recibir un golpe, el personaje o el enemigo sale empujado un poco en dirección contraria. El golpe se siente con fuerza y el jugador entiende de dónde vino.

![Knockback](../images/imagenes-juice/KnockBack.gif)

En un `CharacterBody2D`, esta función le da la velocidad del empujón; el `move_and_slide()` y la fricción que ya tenga el personaje se encargan de frenarlo:

```gdscript
func recibir_golpe(desde: Vector2, fuerza: float = 300.0) -> void:
    var direccion := (global_position - desde).normalized()
    velocity = direccion * fuerza
```

## 8. Números de daño

Un número aparece donde golpeaste, sube y se desvanece. Confirma cuánto daño hiciste. Es muy usado en RPG y roguelikes.

![Numeros de daño](../images/imagenes-juice/DamageNumber.gif)

En Godot, esta función crea un `Label` encima del enemigo, lo sube y lo vuelve transparente con un Tween, y después lo borra:

```gdscript
func mostrar_numero(cantidad: int) -> void:
    var label := Label.new()
    label.text = str(cantidad)
    label.position = Vector2(0, -20)
    add_child(label)
    var tween := create_tween().set_parallel()
    tween.tween_property(label, "position:y", label.position.y - 30, 0.6)
    tween.tween_property(label, "modulate:a", 0.0, 0.6)
    tween.chain().tween_callback(label.queue_free)
```

## 9. Vibración del control

El joystick vibra en golpes, explosiones o aterrizajes fuertes. El impacto se siente también en las manos. Solo funciona si se juega con control.

En Godot alcanza con una línea:

```gdscript
Input.start_joy_vibration(0, 0.5, 0.8, 0.2)
```

Los valores son, en orden: el número de control (0 es el primero), la fuerza del motor suave, la del motor fuerte (de 0 a 1) y la duración en segundos.

## 10. Efectos visuales complementarios

También forman parte del juice:

- **Partículas:** chispas, polvo o humo que salen en golpes, saltos o al romper algo (en Godot, con `GPUParticles2D` o `CPUParticles2D`).
- **Flashes blancos:** el sprite se pone blanco un instante al recibir daño, para que se note el golpe.
- **Rebotes:** objetos o menús que rebotan un poco al aparecer, en vez de aparecer de golpe.
- **Trails:** la estela que deja algo rápido, como una espada, una bala o un personaje corriendo.
- **Animaciones exageradas:** movimientos más grandes que en la realidad, como una anticipación marcada antes de un golpe.

## Para seguir aprendiendo

- [Presentación interactiva sobre game feel](https://earnest-bavarois-5cb011.netlify.app/): demos para activar y desactivar cada capa de un impacto (hit stop, screen shake, partículas, sonido) y comparar cómo se siente, además de temas como el easing y la latencia. La última parte muestra una herramienta para Unity, pero los conceptos sirven igual en Godot (en español).
