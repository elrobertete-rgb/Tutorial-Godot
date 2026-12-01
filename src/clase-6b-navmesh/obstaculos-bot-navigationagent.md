# Obstáculos y bot con NavigationAgent3D

## Agregar el NavigationAgent3D al bot

Antes de escribir el script, necesitamos agregar un nodo `NavigationAgent3D` como **hijo** del `CharacterBody3D` del bot. Este nodo es el que calcula el camino dentro del Navmesh y nos da la siguiente posición a la que movernos.

Algunas de sus propiedades más importantes (visibles en el Inspector) son:

- **Radius:** el tamaño del agente, igual que vimos al configurar el `NavigationMesh`.
- **Path Desired Distance / Target Desired Distance:** qué tan cerca hay que estar de un punto del camino o del destino final para considerarlo "alcanzado".
- **Avoidance Enabled:** si está activado, el agente esquiva en tiempo real otros agentes u obstáculos cercanos.

## Obstáculos en Godot

En Godot no se hace **carving**: esto significa que no se talla un agujero directamente en el Navmesh cada vez que aparece un obstáculo. En cambio, el obstáculo se evita en tiempo real mientras el agente se mueve, usando el nodo `NavigationObstacle3D`.

`NavigationObstacle3D` se agrega como hijo del objeto que actúa de obstáculo (por ejemplo, un enemigo que se mueve o una caja que se puede empujar). A diferencia de la geometría estática del escenario (que ya quedó "horneada" dentro del Navmesh), estos obstáculos pueden moverse, y el `NavigationServer3D` recalcula los caminos de los agentes en tiempo real para esquivarlos.

Para que un agente (como nuestro bot) tenga en cuenta estos obstáculos, hay que activar la evasión desde el script:

```gdscript
navigation_agent.set_avoidance_enabled(true)
```

Esto hace que el agente esquive obstáculos y otros agentes de forma automática. Sin embargo, no es perfecto: para obstáculos muy impredecibles (que aparecen de golpe, por ejemplo) puede no reaccionar a tiempo, y a veces conviene combinarlo con lógica personalizada, como detectar colisiones con `RayCast3D`.

## Script del bot

El siguiente script se agrega al `CharacterBody3D` del bot (llamalo `ControlBotNav` o el nombre que uses para diferenciarlo del `ControlBot` de capítulos anteriores, si es un bot distinto).

Permite que el bot se mueva hacia destinos aleatorios dentro del Navmesh, y detecta si se queda atascado para asignarle un nuevo destino.

```gdscript
extends CharacterBody3D

@onready var navigation_agent: NavigationAgent3D = $NavigationAgent3D

var random := RandomNumberGenerator.new()
const SPEED := 3.0

var stuck_timer := 0.0
var last_target: Vector3 = Vector3.ZERO
var last_positions: Array = []

func _ready():
    random.randomize()
    navigation_agent.avoidance_enabled = true
    _set_random_destination()

func _physics_process(delta):
    last_positions.append(global_position)
    if last_positions.size() > 30:
        last_positions.pop_front()

    var moved := false
    for p in last_positions:
        if p.distance_to(global_position) > 0.05:
            moved = true
            break

    stuck_timer = stuck_timer + delta if not moved else 0.0

    if stuck_timer > 2.0:
        print("¡Bot atascado! Nuevo destino.")
        _set_random_destination()
        stuck_timer = 0.0
        last_positions.clear()

    if navigation_agent.is_navigation_finished():
        _set_random_destination()

    var next_pos = navigation_agent.get_next_path_position()
    var direction = (next_pos - global_position)

    if direction.length() > 0.1:
        velocity = direction.normalized() * SPEED
    else:
        velocity = Vector3.ZERO

    move_and_slide()

func _set_random_destination():
    var nav_map_rid = navigation_agent.get_navigation_map()
    var tries = 10

    while tries > 0:
        var random_point = Vector3(
            random.randf_range(-20, 20),
            global_position.y,
            random.randf_range(-20, 20)
        )

        var closest_point = NavigationServer3D.map_get_closest_point(nav_map_rid, random_point)

        if closest_point.distance_to(random_point) < 2.0 and closest_point.distance_to(last_target) > 1.5:
            navigation_agent.set_target_position(closest_point)
            last_target = closest_point
            break

        tries -= 1
```

- **`random`:** un generador de números aleatorios, para elegir destinos al azar dentro del mapa.
- **`stuck_timer`, `last_target` y `last_positions`:** guardan cuánto tiempo lleva el bot sin moverse, el último destino que se le asignó y las últimas posiciones por las que pasó.
- **`_ready()`:** inicializa el generador aleatorio, activa la evasión del `NavigationAgent3D` y le asigna un primer destino.
- **Detección de atasco:** en `_physics_process`, el bot guarda sus últimas 30 posiciones (medio segundo, a 60 FPS) y revisa si se alejó más de `0.05` de alguna. Si no se movió, `stuck_timer` suma `delta`; si se movió, vuelve a 0. Con más de 2 segundos sin moverse, se considera atascado y recibe un destino nuevo.
- **Movimiento:** si el bot llegó a su destino, se le asigna otro. Si no, `get_next_path_position()` devuelve el próximo punto del camino calculado por el `NavigationAgent3D`, y el bot va hacia ahí a `SPEED`.
- **`_set_random_destination()`:** prueba hasta 10 veces un punto al azar a menos de 20 unidades. `NavigationServer3D.map_get_closest_point()` busca el punto más cercano **dentro** del Navmesh, y solo se acepta si cumple dos condiciones:
  - está a menos de 2 unidades del punto al azar, para no elegir puntos muy alejados;
  - está a más de 1.5 del último destino, para que el bot no repita siempre el mismo lugar.

## Agregar jugador y bot a la escena principal

Agregamos las escenas del jugador y del bot a nuestra escena principal.

![Escena principal antes de agregar jugador y bot](../images/img-clase6/image47.png)

Debería quedar así:

![Escena principal con jugador y bot ya agregados](../images/img-clase6/image48.png)

## Visualización en ejecución

Durante la ejecución, Godot puede mostrar información visual del sistema de navegación (una línea que sale del agente marcando su camino calculado):

![Camino de navegación visible durante la ejecución](../images/img-clase6/image49.png)

Si esta visualización molesta, se puede desactivar desde el editor, en el menú **Debug → Visible Navigation** (activado por defecto):

![Menú Debug con la opción de navegación visible](../images/img-clase6/image51.png)

Esto permite ver la escena limpia durante la prueba final, sin las líneas de depuración:

![Escena en ejecución sin líneas de navegación visibles](../images/img-clase6/image50.png)

## Para seguir aprendiendo

- [Usar NavigationAgents](https://docs.godotengine.org/es/stable/tutorials/navigation/navigation_using_navigationagents.html): la documentación de Godot sobre los agentes de navegación (en español).
- [Pathfinding Visualizer](https://clementmihailescu.github.io/Pathfinding-Visualizer/#): una herramienta interactiva para ver cómo funcionan distintos algoritmos de búsqueda de caminos.
- [Unity ML-Agents](https://unity3d.com/machine-learning), [Experiments with Google](https://experiments.withgoogle.com/) y [este video](https://www.youtube.com/watch?v=Ix70KhmrYg8): recursos sobre inteligencia artificial aplicada a videojuegos.
