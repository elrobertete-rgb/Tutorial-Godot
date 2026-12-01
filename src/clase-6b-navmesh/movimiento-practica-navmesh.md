# Movimiento de personaje y práctica con Navmesh

## Movimiento de personajes en Godot

En Godot existen varias formas de mover objetos, y cada opción depende del tipo de movimiento que queremos lograr. Algunas posibilidades son:

- Actualizar directamente los valores de Transform con`position`.
- Aplicar fuerzas con `apply_force()` o `apply_central_impulse()` en un `RigidBody3D`.
- Usar `AnimationPlayer` o `AnimationTree` para animaciones predefinidas.
- Crear un agente que recorra un `NavigationMesh` con `NavigationAgent3D`.

En este capítulo nos vamos a enfocar en la última opción: mover un personaje usando el sistema de navegación.

## Navmesh en Godot

El sistema de navegación en Godot permite, entre otras cosas:

- Generar superficies navegables (el Navmesh que ya vimos).
- Calcular caminos automáticamente usando el algoritmo A\* por defecto.
- Definir áreas navegables y áreas bloqueadas.
- Usar `NavigationObstacle3D` para obstáculos dinámicos.
- Trabajar con máscaras de navegación, para separar distintos tipos de agentes.

## Preparación de la escena

Para esta práctica, creamos una escena con:

- `NavigationRegion3D`.
- `Camera3D`.
- `DirectionalLight3D`.

Luego generamos una `CSGBox3D` que va a funcionar como suelo, y agregamos objetos para armar un pequeño mapa. Es importante que tanto el suelo como los objetos tengan colisión (`CollisionShape3D`) además de su mesh visual, y conviene agregarles materiales de color distintos para diferenciarlos fácilmente en el viewport.

![CSGBox3D usada como suelo del mapa](../images/img-clase6/image37.png)

### Escena del jugador

En otra escena generamos el jugador, compuesto por:

- `CharacterBody3D`.
- `MeshInstance3D`.
- `CollisionShape3D`.
- `NavigationAgent3D`.

Con esos nodos armamos el mesh visual del jugador (la forma que va a verse en el juego).

![Mesh del jugador armado en su propia escena](../images/img-clase6/image38.png)

Más adelante, cuando agreguemos el script de movimiento, vamos a poder ver en el editor el camino calculado por el `NavigationAgent3D` — eso nos va a servir para comprobar si el agente sigue correctamente la ruta generada por el Navmesh.

### Escena del bot

Repetimos el mismo proceso para el bot, en su propia escena:

![Mesh del bot armado en su propia escena](../images/img-clase6/image43.png)

### Bake del NavigationMesh

Cuando el mapa ya está armado, seleccionamos el `NavigationRegion3D` y presionamos el botón para generar el Navmesh. Según la versión de Godot, este botón puede aparecer como **Bake NavigationMesh** o **Bake Navmesh** — es el mismo botón, con distinto nombre visible.

Después del bake, podemos ver qué zonas del escenario quedaron marcadas como navegables:

![Resultado del bake mostrando las zonas navegables del mapa](../images/img-clase6/image44.png)

### Script del jugador: moverse con click

El siguiente script se agrega al `CharacterBody3D` del jugador (podés llamarlo `ControlJugadorClick`, para diferenciarlo del `ControlJugador` con movimiento por teclado de capítulos anteriores). Permite hacer click en el mundo 3D y mover el personaje hacia el punto seleccionado.

```gdscript
extends CharacterBody3D

@onready var navigation_agent_3d: NavigationAgent3D = $NavigationAgent3D

func _unhandled_input(event: InputEvent) -> void:
    if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
        var mouse_pos = event.position
        var camera = get_viewport().get_camera_3d()

        var space_state = get_world_3d().direct_space_state
        var from = camera.project_ray_origin(mouse_pos)
        var to = from + camera.project_ray_normal(mouse_pos) * 1000.0

        var query = PhysicsRayQueryParameters3D.create(from, to)
        query.exclude = [self]

        var result = space_state.intersect_ray(query)

        if result:
            var target_position = result.position
            navigation_agent_3d.set_target_position(target_position)
            print("New target position: ", target_position)

func _physics_process(delta: float) -> void:
    var destination = navigation_agent_3d.get_next_path_position()
    var direction = (destination - global_position).normalized()

    velocity = direction * 5.0
    move_and_slide()
```

### Explicación del script del jugador

Cuando se detecta un click izquierdo, el script proyecta ese click en el mundo 3D: tira un rayo desde la cámara hasta el punto donde se hizo click, usando `project_ray_origin()` y `project_ray_normal()` para calcular su origen y dirección.

Si ese rayo colisiona con algo (el suelo, por ejemplo), toma el punto de colisión como destino y se lo pasa al `NavigationAgent3D`:

```gdscript
navigation_agent_3d.set_target_position(target_position)
```

Después, en `_physics_process`, el personaje pregunta cuál es la siguiente posición del camino calculado hacia ese destino:

```gdscript
navigation_agent_3d.get_next_path_position()
```

Con esa posición calcula una dirección, arma la velocidad, y se mueve automáticamente hacia el punto asignado como destino con `move_and_slide()`.
