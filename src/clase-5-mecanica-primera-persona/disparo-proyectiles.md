# Disparo por proyectiles

## Script ControlProyectil

Este script se asigna al nodo raíz de la escena del proyectil (`RigidBody3D`), que representa un objeto físico que se mueve y puede colisionar con otros.

```gdscript
extends RigidBody3D

var tiempo_vida = 5.0

func _ready():
    contact_monitor = true
    max_contacts_reported = 1
    self.body_entered.connect(_on_body_entered)

func set_lifetime(tiempo):
    tiempo_vida = tiempo
    await get_tree().create_timer(tiempo_vida).timeout
    queue_free()

func _on_body_entered(body):
    if body.has_method("recibir_dano"):
        body.recibir_dano()
        queue_free()
```

- **`contact_monitor = true` y `max_contacts_reported = 1`:** por defecto un `RigidBody3D` no reporta colisiones; estas líneas lo habilitan para que pueda detectar contactos con otros cuerpos.
- **`body_entered.connect(_on_body_entered)`:** conecta la señal de colisión a la función `_on_body_entered`, que se ejecuta automáticamente cada vez que el proyectil choca con algo.
- **`_on_body_entered(body)`:** si el objeto contra el que chocó tiene un método `recibir_dano()` (por ejemplo, un bot), se lo llama, y luego se destruye el proyectil con `queue_free()`.
- **`set_lifetime(tiempo)`:** es una salvaguarda por si el proyectil no choca contra nada — sin esto, seguiría existiendo para siempre. Después del tiempo indicado, se autodestruye igual.

## Invocar el proyectil desde el script del jugador

Este código se agrega al script `ControlJugador`: la variable exportada va arriba, junto a las demás, y el disparo va dentro de `_unhandled_input(event)`.

```gdscript
@export var proyectil_escena: PackedScene

if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT and event.pressed:
    if proyectil_escena:
        # ... (rotación horizontal, escape, y/o raycasting ya existentes)

        var instancia = proyectil_escena.instantiate()
        get_parent().add_child(instancia)

        instancia.global_transform.origin = camara.global_transform.origin + (-camara.global_transform.basis.z * 1.5)
        instancia.global_transform.basis = camara.global_transform.basis

        var direccion = -camara.global_transform.basis.z.normalized()

        if instancia is RigidBody3D:
            instancia.linear_velocity = direccion * 50

        instancia.call_deferred("set_lifetime", 5.0)
```

- **`proyectil_escena.instantiate()`:** crea una instancia nueva de la escena del proyectil.
- **`get_parent().add_child(instancia)`:** la agrega a la escena, como hijo del nodo padre del jugador (para que no quede "pegada" al jugador y se mueva independiente).
- **`camara.global_transform.origin + (-camara.global_transform.basis.z * 1.5)`:** posiciona el proyectil un poco adelante de la cámara (1.5 unidades), para que no aparezca dentro del propio jugador.
- **`instancia.global_transform.basis = camara.global_transform.basis`:** orienta el proyectil en la misma dirección hacia la que mira la cámara.
- **`direccion = -camara.global_transform.basis.z.normalized()`:** calcula el vector de dirección hacia el que se va a disparar (recordar: en Godot, "adelante" es Z negativo).
- **`instancia.linear_velocity = direccion * 50`:** le da velocidad al proyectil en esa dirección, solo si es un `RigidBody3D`.
- **`call_deferred("set_lifetime", 5.0)`:** llama a `set_lifetime` de forma diferida (después de que el proyectil termine de insertarse en la escena), para evitar errores de inicialización, y le da 5 segundos de vida máxima.
