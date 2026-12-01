# AnimationTree: State Machines, BlendTree y OneShot en 3D

## ¿Qué es AnimationTree?

Cuando un proyecto contiene varias animaciones, reproducirlas únicamente mediante `AnimationPlayer` puede resultar insuficiente. `AnimationTree` es un nodo que permite combinar, mezclar y controlar múltiples animaciones mediante diferentes sistemas de reproducción.

**Principales ventajas:**

- Transiciones más suaves entre animaciones.
- Mezcla de movimientos sin cortes bruscos.
- Control avanzado del comportamiento de personajes.

## Estructuras del AnimationTree

Para que el AnimationTree funcione, es necesario asignarle un tipo de reproducción principal en su propiedad Tree Root (Raíz del Árbol). Al hacer clic derecho en su panel inferior, vas a ver que ofrece diferentes estructuras lógicas que se pueden configurar y combinar. Las más importantes son:

- **AnimationNodeStateMachine:** Controla la lógica mediante estados separados por flechas (transiciones). Decide en qué situación global se encuentra el personaje, asegurando que no se mezclen acciones incompatibles.
- **AnimationNodeBlendTree:** Lienzo de flujo continuo que conecta la salida de una función con la entrada de otra (como cables). No usa flechas de estado, sino que modifica la animación en tiempo real agregando herramientas como interruptores de un solo uso (OneShot).
- **AnimationNodeBlendSpace1D / 2D:** Herramienta matemática que toma un valor numérico (como la velocidad del personaje) y calcula automáticamente la transición entre dos o más animaciones.

**Jerarquía y anidación flexible:** La gran ventaja de este sistema es que funciona de manera modular: permite meter unas estructuras dentro de otras como si fueran cajas conectadas, adaptándose por completo a lo que necesite el proyecto sin un orden único u obligatorio.

Por ejemplo: una `StateMachine` en la raíz para separar el suelo del aire, un `BlendTree` dentro del estado del suelo para cablear un festejo, y un `BlendSpace1D` dentro para gestionar la suavidad del paso al correr.

## Blend y One-Shot

El **Blend** mezcla dos o más animaciones para que el paso de una a otra sea gradual, en lugar de cortar una y empezar la otra de golpe. El nivel de mezcla se controla con un número: a medida que cambia, una animación gana influencia y la otra la pierde. Esto es lo que hacen `BlendSpace1D` y `BlendSpace2D`.

Las **One-Shot Animations** reproducen una animación una sola vez, para acciones temporales como ataques, disparos o festejos. Al terminar, el personaje vuelve solo a la animación que tenía antes, sin necesidad de crear un estado extra para cada acción.

## Práctica: Mago 3D con AnimationTree

### Paso 1 — Importar el Modelo

Descargá el pack gratuito [Brackeys 3D Game Tutorial Assets](https://brackeysgames.itch.io/brackeys-3d-game-tutorial-assets) (licencia CC0). Dentro de `brackeys_3d_game_assets`, arrastrá únicamente la carpeta `skeleton` al panel `FileSystem` de Godot.

1. Hacé doble clic en `skeleton_mage.glb` para abrir la ventana de importación.
2. Seleccioná el primer elemento de la lista (`Scene`). En el panel derecho, cambiá `Root Type` a `CharacterBody3D`.
3. Configurá el Loop Mode de las animaciones:
   - `Idle` y `Running_A` → **Linear** (loop continuo).
   - `Jump_Full_Short` y `Cheer` → **None** (se reproducen una sola vez).
4. Hacé clic en `Reimport`.

### Paso 2 — Escenario de Pruebas 3D

Creá una nueva escena con nodo raíz `Node3D` (nombrala `Main`):

```text
Main (Node3D)
├── CSGBox3D       → Size: X:80, Y:5, Z:80 | Position Y: -2.5 | Use Collision: activado
└── Camera3D       → Position: (0, 4, 8) | Rotation X: -25
```

![Main](../images/Imagenes-Animacion/image35.png)

Con `Position Y: -2.5`, la cara de arriba del piso queda en `y = 0`.

Para la luz y el cielo, en la barra superior del visor 3D abrí el menú **⋮** (al lado de los íconos de sol y de globo) y elegí **Add Sun to Scene** y **Add Environment to Scene**. Se agregan un `DirectionalLight3D` y un `WorldEnvironment` ya configurados.

### Paso 3 — Escena del Jugador

1. Clic derecho sobre `skeleton_mage.glb` → `New Inherited Scene`.
2. Renombrá el nodo raíz a `Player` (ya es `CharacterBody3D` por el Paso 1).
3. Añadí un hijo `CollisionShape3D` con forma `CapsuleShape3D`: **Radius** `0.5`, **Height** `2.2` y **Position Y** `1.1`, para cubrir el cuerpo del mago.
4. Guardá como `player.tscn`.
5. Arrastrá `player.tscn` a la escena `Main` y dejalo en `(0, 0, 0)`. Poné `Main` como escena principal (`Project → Project Settings → Application → Run → Main Scene`).

### Paso 4 — AnimationTree y State Machine

1. En `player.tscn`, seleccioná el nodo `Player` y añadile un hijo de tipo `AnimationTree`.
2. En el Inspector del `AnimationTree`:
   - `Anim Player`: seleccioná el `AnimationPlayer` integrado del modelo.
   - `Tree Root`: seleccioná `New AnimationNodeStateMachine`.
3. En el panel inferior `AnimationTree`:
   - Clic derecho → `Add BlendTree`.
   - Clic derecho → `Add Animation` → seleccioná `Jump_Full_Short`.
4. Conectá:
   - `Start` → `BlendTree` (el mago empieza en el suelo).
   - `BlendTree` → `Jump_Full_Short`.
   - `Jump_Full_Short` → `BlendTree`.
5. Ajustá las flechas (hacé clic sobre cada una y editala en el Inspector):
   - Flecha `BlendTree → Jump_Full_Short`: dejá `Advance Mode = Enabled` (el valor por defecto: solo se usa cuando el código llama a `travel()`).
   - Flecha `Jump_Full_Short → BlendTree`: `Switch Mode = At End` y `Advance Mode = Auto` (regresa sola al terminar el salto).

> **Nota:** El nodo `End` queda sin conectar. Solo se usa cuando las animaciones deben terminar para siempre, por ejemplo al morir el personaje.

![Diagrama de la State Machine](../images/img-claseAnimacion/18-state-machine-diagrama.png)

### Paso 5 — BlendTree y OneShot de Festejo

Ahora vamos a definir qué pasa mientras el mago está en el suelo: el movimiento continuo y el festejo de un solo uso.

1. Hacé clic en el ícono del lápiz del nodo `BlendTree` (o doble clic sobre él) para entrar a su lienzo interno. Vas a ver solo un nodo llamado `Output`.
2. Hacé clic derecho en el fondo del lienzo y añadí estos tres nodos:
   - `BlendSpace1D`.
   - `OneShot`.
   - `Animation`. En su lista desplegable, asignale la animación de festejo, `Cheer`.
3. Conectalos así:
   - La salida de `BlendSpace1D` a la entrada `in` (animación base) de `OneShot`.
   - La salida de `Cheer` a la entrada `shot` (animación que interrumpe) de `OneShot`.
   - La salida de `OneShot` a la entrada `output` del nodo `Output`.

![Configuración del BlendTree](../images/img-claseAnimacion/19-blendtree-visual.png)

### Paso 6 — BlendSpace1D (Idle y Running)

El `BlendSpace1D` mezcla las dos animaciones de caminar según la velocidad del mago.

1. Hacé clic en el lápiz del nodo `BlendSpace1D`.
2. En los campos de abajo del editor, configurá los límites:
   - Izquierda: `0.0` → jugador completamente quieto.
   - Derecha: `1.0` → jugador corriendo a velocidad máxima.
3. Configurá los dos extremos de la línea horizontal:
   - Clic derecho sobre el extremo izquierdo (0.0) → seleccioná `Idle`.
   - Clic derecho sobre el extremo derecho (1.0) → seleccioná `Running_A`.
4. Para volver, hacé clic en `Root` en la barra `Path` de arriba a la izquierda.

![Editor del BlendSpace1D con sus dos puntos](../images/img-claseAnimacion/20-blendspace1d-completo.png)

![Punto en 0.0: Idle](../images/img-claseAnimacion/21-blendspace1d-min-max.png)

![Punto en 1.0: Running_A](../images/img-claseAnimacion/22-blendspace1d-config.png)

### Paso 7 — Script del Movimiento y Control del AnimationTree

Seleccioná el nodo `Player`, añadí un script y pegá el siguiente código:

```gdscript
extends CharacterBody3D
const SPEED = 5.0
const JUMP_VELOCITY = 4.5
@onready var animation_tree: AnimationTree = $AnimationTree
@onready var state_machine = animation_tree["parameters/playback"]

func _physics_process(delta: float) -> void:
    if not is_on_floor():
        velocity += get_gravity() * delta

    if Input.is_action_just_pressed("ui_accept") and is_on_floor():
        velocity.y = JUMP_VELOCITY
        state_machine.travel("Jump_Full_Short")

    var input_dir := Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    var direction := (transform.basis * Vector3(input_dir.x, 0, input_dir.y)).normalized()

    if direction:
        velocity.x = move_toward(velocity.x, direction.x * SPEED, SPEED * 0.08)
        velocity.z = move_toward(velocity.z, direction.z * SPEED, SPEED * 0.08)
    else:
        velocity.x = move_toward(velocity.x, 0, SPEED * 0.1)
        velocity.z = move_toward(velocity.z, 0, SPEED * 0.1)

    move_and_slide()

    if is_on_floor():
        var velocidad_horizontal = Vector3(velocity.x, 0, velocity.z).length()
        var valor_blend = velocidad_horizontal / SPEED
        animation_tree.set("parameters/BlendTree/BlendSpace1D/blend_position", valor_blend)

        if Input.is_action_just_pressed("ui_cancel"):
            animation_tree.set("parameters/BlendTree/OneShot/request", AnimationNodeOneShot.ONE_SHOT_REQUEST_FIRE)
```

- **`state_machine.travel("Jump_Full_Short")`:** al saltar, la State Machine viaja al estado de salto.
- **`move_toward()`:** suaviza la velocidad. Con dirección acelera de a poco, como mucho un 8 % de `SPEED` por frame; sin dirección frena de a poco, un 10 % por frame.
- **¿Por qué se suaviza la velocidad?** Las teclas no tienen puntos medios: están sueltas (0) o apretadas (1). Si la velocidad pasara de 0 al máximo en un solo frame, el `BlendSpace1D` saltaría de `Idle` a `Running_A` sin mezclarlas. Con `move_toward`, la velocidad pasa por valores intermedios (0.2, 0.5, 0.7…) y se ve cómo una animación se funde con la otra.
- **`valor_blend`:** la velocidad horizontal convertida en un valor de 0 (quieto) a 1 (máxima), que se le pasa al `BlendSpace1D`.
- **`ui_cancel`:** Esc dispara el festejo del `OneShot`.

## Probar el Resultado

Se usan las teclas que Godot trae configuradas por defecto, así que no hace falta configurar el Input Map:

| Tecla                           | Acción                                                      |
| ------------------------------- | ----------------------------------------------------------- |
| Flechas                         | Mueven al mago. La animación pasa de `Idle` a `Running_A`.  |
| Barra Espaciadora (`ui_accept`) | Salta y la State Machine viaja al estado `Jump_Full_Short`. |
| Tecla ESC (`ui_cancel`)         | Dispara el `OneShot` para reproducir el festejo (`Cheer`).  |

**Comportamiento al jugar:**

1. **Festejo en el suelo:** Si el mago está quieto o corriendo y presionás `ESC`, el `OneShot` interrumpe el movimiento para reproducir `Cheer`. Al terminar, vuelve solo a caminar o quedarse quieto.
2. **Festejo ignorado en el aire:** Si presionás `ESC` durante un salto, el mago no festeja y sigue con su pose de salto.

Esto pasa por dos razones:

- **Por código:** el disparo del `OneShot` está dentro de `if is_on_floor():`.
- **Por jerarquía:** el `OneShot` vive dentro del `BlendTree`. Al saltar, la State Machine sale del `BlendTree` y pasa a `Jump_Full_Short`, así que el `OneShot` no se reproduce.

![Demo final del AnimationTree 3D en acción](../images/img-claseAnimacion/24-demo-animationtree-3d.gif)
