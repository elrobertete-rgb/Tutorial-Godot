# Ragdoll

Un Ragdoll (muñeco de trapo) es un sistema de animación procedimental que reemplaza las animaciones pregrabadas de un personaje por una simulación física en tiempo real.

**Casos de uso comunes**

- Efecto de muerte: cuando eliminás a un enemigo y su cuerpo cae al suelo de forma natural.
- Impactos y empujones: cuando el personaje es golpeado por una explosión o un auto y sale volando.
- Caídas: cuando el personaje rueda por una colina o se cae por unas escaleras adaptándose a la forma del suelo.

## Cómo generar el Ragdoll

Para que un Ragdoll pueda existir en Godot, es obligatorio tener un nodo `Skeleton3D`. Sin este esqueleto, el motor no tiene forma de saber dónde están las extremidades del personaje ni cómo se estructura su cuerpo.

**Paso a paso para la generación**

Godot incluye una herramienta automatizada que hace todo el trabajo duro por vos. No necesitás crear los huesos físicos uno por uno.

Antes de empezar, abrí la escena llamada `Model` (la escena del personaje X Bot que creamos y preparamos en la sección de Skeleton 3D). Una vez dentro de la escena, seguí estos pasos:

1. En el panel **Scene**, seleccioná el nodo `Skeleton3D` de tu personaje.
2. Mirá la barra de herramientas superior (justo arriba del **Viewport** 3D): aparece un nuevo menú llamado **Skeleton3D**.
3. Hacé clic en ese menú y elegí **Create Physical Skeleton**.

![Ragdoll](../images/Imagenes-rigging/rage1.png)

## Los nuevos nodos generados

Al hacer clic en esa opción, vas a notar que la jerarquía de tu personaje cambió y aparecieron varios nodos nuevos. Esto es lo que significa cada uno:

- `PhysicalBoneSimulator3D`: es el nodo padre que se coloca justo arriba de los nuevos huesos. Su única función es controlar la simulación; funciona como un interruptor general para encender o apagar las físicas del Ragdoll.
- `PhysicalBone3D`: Godot genera uno de estos nodos por cada hueso real del personaje. Este nodo contiene el peso, la masa y la sección interna de **Joint** (articulación), que hereda la lógica que aprendiste en la sección anterior (Joints) para decidir cómo se dobla el cuerpo.
- `CollisionShape3D`: se genera automáticamente como hijo de cada `PhysicalBone3D`. Define el volumen o la "caja invisible" de cada extremidad para que el brazo, la pierna o el torso puedan chocar contra el suelo y no lo atraviesen.

## Limpiar y optimizar el esqueleto

Por cada `PhysicalBone3D` que el motor necesita simular, existe un costo de rendimiento. Conviene eliminar todos los huesos que sean demasiado pequeños para influir en la simulación, así como los huesos auxiliares. El jugador jamás va a notar si el dedo meñique chocó de forma independiente contra el suelo al caer; con que la mano entera colisione es más que suficiente.

**Limpieza en nuestro X Bot**

Vamos a limpiar la jerarquía que Godot acaba de generar para dejar solo lo importante. Asegurate de estar en la escena `Model`, mirá la lista de nodos hijos que aparecieron debajo de `PhysicalBoneSimulator3D` y eliminá los siguientes huesos físicos, tanto de la mano izquierda (`LeftHand`) como de la derecha (`RightHand`):

- `Thumb` (Pulgar) del 1 al 3.
- `Index` (Índice) del 1 al 3.
- `Middle` (Medio) del 1 al 3.
- `Ring` (Anular) del 1 al 3.
- `Pinky` (Meñique) del 1 al 3.

## Preparación del entorno de pruebas

Una vez que el personaje tiene sus huesos físicos, necesitamos un lugar para verlo en acción. Para esto, creamos una escena nueva (**3D Scene**), renombramos la raíz a `Main` y agregamos:

- Iluminación (`DirectionalLight3D` y `WorldEnvironment`): fundamental para que el personaje no se vea como una silueta negra.
- El suelo (`CSGBox3D`): necesitamos una superficie sólida para que el personaje tenga dónde caer. Agregá este nodo, andá al **Inspector** y cambiá su tamaño (**Size**) a X: `10` y Z: `10` para crear una plataforma amplia. Después buscá la propiedad **Use Collision** y activala: así el bloque actúa como un suelo físico sin necesidad de agregar más nodos.
- Cámara (`Camera3D`): para observar la caída desde el ángulo correcto.
- Instancia del personaje: arrastramos nuestra escena `Model` dentro de este escenario y la elevamos un poco sobre el suelo.

## Script de activación

Si le das **Play** a la escena `Main` ahora mismo, vas a notar que el personaje se queda flotando en el aire. A diferencia de otros objetos del motor, el Ragdoll no se activa de forma automática: tenemos que indicarle a Godot cuándo debe empezar la simulación.

Vamos a activar el interruptor general con un pequeño script. Seleccioná `Main`, hacé clic derecho → **Attach Script**, dejá **Inherits** en `Node3D` y tocá **Create**. Después, reemplazá el contenido del script por este código, que despierta al simulador dentro de `_ready()`:

```gdscript
extends Node3D
@onready var physical_bone_simulator_3d: PhysicalBoneSimulator3D = $"Model/X Bot/Skeleton3D/PhysicalBoneSimulator3D"
func _ready():
	physical_bone_simulator_3d.physical_bones_start_simulation()
```

Si en vez de la escena `Model` arrastraste directamente el archivo `.fbx`, la ruta empieza en `X Bot/…` (sin `Model/`).

## Primer resultado: Efecto Gelatina

Dale **Play** (F5) a tu proyecto. Vas a ver que el personaje cae por gravedad y colisiona con el suelo, pero también algo muy extraño: el cuerpo se deforma de manera exagerada, los brazos se giran al revés y parece que el personaje está hecho de gelatina.

Esto es completamente normal y es el comportamiento por defecto de Godot.

![Ragedoll](../images/Imagenes-rigging/rage2.gif)

## Joints en Ragdoll

Al examinar el **Inspector** de cualquier nodo `PhysicalBone3D`, se puede encontrar una sección llamada **Joint**. Si se despliega, se comprueba que contiene los mismos tipos de Joints que se analizaron en la sección anterior.

En la jerarquía de tu personaje no vas a ver nodos sueltos como `PinJoint3D` o `ConeTwistJoint3D`. En su lugar, Godot integró esa tecnología de forma interna dentro de cada nodo `PhysicalBone3D`.

**El origen del "Efecto Gelatina"**

Por defecto, la propiedad **Type** de esta sección viene configurada en **None**. Esto significa que la articulación está completamente suelta y sin límites: el hueso puede rotar hacia cualquier dirección de forma caótica y estirarse, destruyendo la anatomía del personaje al caer.

Para lograr un Ragdoll realista, nuestro trabajo consiste en activar el tipo de Joint correcto para cada extremidad.

![Ragedoll](../images/Imagenes-rigging/rage3.png)

## Ajustando los Joints del Ragdoll

**Paso a paso para estabilizar el personaje**

1. Selección masiva: andá a la escena `Model`. Mantené presionada la tecla Ctrl (o Cmd en Mac) y seleccioná todos los nodos `PhysicalBone3D`.
2. Configuración base: con todos seleccionados, andá a **Inspector → Joint** y cambiá la propiedad **Type** de **None** a **ConeJoint** (es el ConeTwist que vimos en Joints).
3. ¿Por qué ConeJoint? Imita una articulación de esfera (como el hombro). Permite que los huesos giren de forma libre pero dentro de un límite, eliminando el efecto gelatina al instante y haciendo que el cuerpo se comporte como un muñeco de goma realista al caer.

¡Dale Play y probá el resultado! A partir de acá, podés probar con otros tipos de Joints y jugar con sus configuraciones en el **Inspector** para lograr diferentes efectos físicos en tu personaje.

![Ragedoll](../images/Imagenes-rigging/rage4.gif)
