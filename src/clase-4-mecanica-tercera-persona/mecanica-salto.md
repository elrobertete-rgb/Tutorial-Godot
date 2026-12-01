# Mecánica de salto

## 1. Escena y nodos necesarios

Para la mecánica de salto, el nodo `Jugador` debe tener la siguiente estructura:

```txt
Jugador (RigidBody3D)
├── CollisionShape3D
├── MeshInstance3D
├── RayCast3D
└── Script: control_jugador.gd
```

- `CollisionShape3D` se usa para la colisión física.
- `MeshInstance3D` es opcional y representa el aspecto visual del jugador.
- `RayCast3D` se usa para detectar el suelo desde abajo.

## 2. Configurar el RayCast3D

Al nodo `Jugador`, agregar un hijo `RayCast3D`.

Rotar o mover el `RayCast3D` para que apunte hacia abajo, desde el cuerpo hacia el suelo.

Activar la propiedad Enabled desde el Inspector.

El `RayCast3D` detectará si el jugador está tocando el piso.

## Script de salto

```gdscript
extends RigidBody3D

@export var magnitud_salto: float = 8.0
@onready var raycast = $RayCast3D

func _ready():
    raycast.enabled = true

func _physics_process(delta):
    if Input.is_action_just_pressed("Jump") and esta_en_piso():
        apply_impulse(Vector3.UP * magnitud_salto)

func esta_en_piso() -> bool:
    return raycast.is_colliding()
```

- **`magnitud_salto`:** la fuerza del salto.
- **`raycast`:** la referencia al `RayCast3D`.
- **`_ready()`:** activa el RayCast por seguridad.
- **`_physics_process()`:** si se presionó la acción `Jump` y el jugador está en el piso, aplica un impulso hacia arriba.
- **`esta_en_piso()`:** devuelve si el RayCast está tocando algo, o sea, el piso.

## Aclaraciones

Tené en cuenta lo siguiente sobre las capas de colisión (**Collision Layer**) y las máscaras (**Collision Mask**):

- El objeto `Jugador` debe estar asignado solo a una **Collision Layer** específica (por ejemplo, la capa 2). Esto se configura desde el Inspector, en la sección **Collision Layer**.
- Los objetos que habilitan el salto (el piso) deben estar en la capa 1 (la capa por defecto). Esto asegura que el `RayCast3D` del jugador los pueda detectar como suelo.
- El nodo `RayCast3D` (usado para detectar si el jugador está en el piso) debe tener activada solo la **Collision Mask** de la capa 1, para que solo detecte el piso y no otros objetos.
- Si no querés que el jugador salte sobre un piso determinado, ese objeto tiene que estar en otra capa (por ejemplo, la capa 3), y esa capa tiene que quedar desactivada en la **Collision Mask** del `Ray

<!-- ![Aclaraciones](../images/img-clase4/aclaraciones.png) -->

## Configurar la acción Jump

Abrí el menú **Project → Project Settings → Input Map**.

En el campo **Action**, escribí `Jump` y presioná **Add**.

Abajo, agregá una tecla: presioná **+**, elegí **Key**, presioná la barra espaciadora y confirmá con **OK**.

![Configurar Jump](../images/img-clase4/image22.png)
