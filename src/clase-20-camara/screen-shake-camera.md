# Screen Shake

El objetivo es hacer que la cámara tiemble brevemente cuando el jugador toca una moneda. Esto sirve como ejemplo de Juice FX. En el ejemplo se usa una moneda, pero se puede aplicar igual a disparos, golpes o cualquier otro impacto.

## Creación paso a paso

**1. Preparar la cámara principal.** Seleccioná `Camera2D`, hacé clic derecho → **Attach Script**, dejá **Inherits** en `Camera2D`, poné un nombre (por ejemplo `camera_2d.gd`) y tocá **Create**. Después, reemplazá el contenido del script por este código:

```gdscript
extends Camera2D

var shake_strength := 0.0
var shake_decay := 8.0

func _process(delta):
	if shake_strength > 0:
		offset = Vector2(
			randf_range(-shake_strength, shake_strength),
			randf_range(-shake_strength, shake_strength)
		)
		shake_strength = move_toward(shake_strength, 0, shake_decay * delta)
	else:
		offset = Vector2.ZERO

func shake(amount: float):
	shake_strength = amount
```

**2. Agregar la cámara al grupo `main_camera`.** Con `Camera2D` seleccionada, en la pestaña **Grupos (Groups)** agregá el grupo `main_camera`. Tiene que quedar marcado en **Grupos Locales**. Así se puede encontrar la cámara desde otros scripts.

![Screen Shake](../images/Imagenes-PhantomCamera/Shake1.png)

**3. Crear la moneda.** Creá una escena de moneda con esta estructura:

```text
Coin (Area2D)
├── AnimatedSprite2D
├── CollisionShape2D
└── AnimationPlayer
```

La raíz es un `Area2D` porque tiene que detectar cuando el jugador la toca. Esta parte depende de dónde se quiera aplicar el efecto.

**4. Configurar la colisión.** Al `CollisionShape2D` asignale una forma, por ejemplo `CircleShape2D`, que cubra la moneda.

**5. Crear la animación `pickup`.** En el `AnimationPlayer`, creá una animación llamada `pickup`. Dentro se puede agregar:

- Ocultar la moneda
- Llamar a queue_free() al final

Si la moneda desaparece tarde, mové el keyframe de `queue_free()` en la línea de tiempo.

**6. Script de la moneda.** Seleccioná `Coin`, hacé clic derecho → **Attach Script**, dejá **Inherits** en `Area2D`, poné un nombre (por ejemplo `coin.gd`) y tocá **Create**. Después, reemplazá el contenido del script por este código:

```gdscript
extends Area2D
func _on_body_entered(body: Node2D) -> void:
	if body.name == "Scorpion":
		get_tree().get_first_node_in_group("main_camera").shake(10)
		$AnimationPlayer.play("pickup")
		$AnimatedSprite2D.visible = false
		$CollisionShape2D.disabled = true
		print("+1 coin")
```

Si el nodo visual no se llama `AnimatedSprite2D`, cambiá `$AnimatedSprite2D.visible = false` por el nombre real, por ejemplo `$Sprite2D.visible = false`.

**7. Conectar la señal.** Con el script ya agregado, seleccioná `Coin`, andá a la pestaña **Señales (Signals)** y conectá `body_entered` al mismo `Coin`.

**8. Probar el efecto.** Ejecutá la escena. Cuando Scorpion toca la moneda:

- Se activa el shake
- Se reproduce la animación pickup
- La moneda desaparece
- Se desactiva su colisión
- Se imprime +1 coin

## Explicación conceptual

El Screen Shake es un efecto de cámara usado para transmitir impacto. No cambia la mecánica del juego, pero hace que una acción se sienta más fuerte y satisfactoria.

En este caso, al recoger una moneda, la cámara se mueve rápidamente en direcciones aleatorias durante un instante. Eso genera una sensación de respuesta visual inmediata.

## Video Demostración

<video width="100%" controls>
  <source src="../images/Imagenes-PhantomCamera/0523.mp4" type="video/mp4">
  Tu navegador no soporta la reproducción de videos.
</video>
