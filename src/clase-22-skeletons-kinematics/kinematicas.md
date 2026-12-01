# Cinemática Directa (FK) vs. Cinemática Inversa (IK)

Para mover las extremidades de un personaje en 3D, existen dos métodos:

**Forward Kinematics (FK) o Cinemática Directa**

Es el método tradicional de animación donde el movimiento se hereda de forma descendente, desde la raíz del esqueleto hacia la punta.

- Si querés que el personaje mueva la mano para tocar un objeto, tenés que rotar manualmente el hombro, luego el codo y finalmente la muñeca. Cada hueso arrastra al siguiente.

**Inverse Kinematics (IK) o Cinemática Inversa**

Es un método dinámico donde el cálculo matemático se realiza a la inversa, desde la punta de la extremidad hacia la raíz.

- En lugar de rotar los huesos uno a uno, simplemente definís la posición final donde querés que esté la mano o el pie mediante un punto objetivo (Target). El motor se encarga de calcular automáticamente la rotación del codo y del hombro para que la extremidad llegue a ese lugar.

![Paso 4](../images/Imagenes-rigging/rigging11.gif)

## FK

Por defecto, cualquier esqueleto (`Skeleton3D`) que importes o utilices en Godot funciona de forma nativa con Cinemática Directa (FK).

- **Cómo probarlo:** seleccioná el nodo `Skeleton3D`; en la barra superior del **Viewport** 3D aparece un botón con el ícono de un hueso y un cursor. Hacé clic ahí y asegurate de activar el **Edit Mode**. Si no lo activás, los huesos quedan bloqueados y no vas a poder hacerles clic en la pantalla para rotarlos.
- Activá la herramienta de **Rotación** (tecla E) y hacé clic en cualquiera de los puntos de las articulaciones.
- **El comportamiento:** al rotar `mixamorig_LeftArm`, vas a ver que todo el brazo, el antebrazo y la mano se mueven en conjunto, debido a la relación de padres e hijos.

![FK](../images/Imagenes-rigging/rigging.gif)

## IK

Como acabás de probar, controlar cadenas largas de huesos o extremidades complejas con FK se vuelve una tarea lenta y tediosa. Para solucionar esto, Godot nos permite implementar sistemas de Cinemática Inversa (IK).

- **¿Qué facilita la IK?** En lugar de tener que rotar uno por uno todos los huesos de la pierna (muslo, rodilla y tobillo) solo para lograr que el pie llegue a una posición específica, la IK te permite mover directamente el pie y dejar que el motor acomode el resto de la extremidad de forma automática.

Para implementar sistemas IK, Godot cuenta con una familia de nodos especializados basados en la clase `SkeletonModifier3D`.

- **¿Cómo funcionan?** Son nodos que se colocan directamente como hijos del esqueleto (`Skeleton3D`). Su función es tomar el control de una cadena de huesos y modificar su posición automáticamente para que sigan a un nodo objetivo (que suele ser un `Marker3D`).
- **Herramientas específicas:** Godot no utiliza un único nodo para todo. Ofrece diferentes nodos de IK donde cada uno está diseñado para resolver un problema específico (fijar la mirada, mover extremidades o animar cuerpos sinuosos).

## Nodos IK

- Nodo deprecado (`SkeletonIK3D`): si encontrás el nodo llamado `SkeletonIK3D` en el buscador del motor, tené en cuenta que está deprecado (obsoleto) y será eliminado en futuras versiones de Godot. No lo uses.
- `CCDIK3D`: calcula la posición de la cadena de huesos de forma secuencial, un hueso a la vez, desde la punta hacia la raíz. Ideal para brazos mecánicos o robóticos.
- `FABRIK3D`: un algoritmo avanzado que calcula movimientos de forma orgánica a través de aproximaciones hacia adelante y hacia atrás. Perfecto para extremidades orgánicas de más de dos articulaciones, como los brazos de un monstruo con múltiples codos, tentáculos articulados o dedos de las manos.
- `JacobianIK3D`: un método matemático de alta precisión, pero muy pesado para el procesador y consume muchos recursos. Rara vez se usa en videojuegos en tiempo real, a menos que se requiera una precisión física extrema.
- `SplineIK3D`: controla cadenas de huesos muy largas y continuas forzándolas a seguir el recorrido de una curva (nodo `Path3D`). Útil para el cuerpo de una serpiente que se arrastra, la cola de un personaje o látigos.
- `TwoBoneIK3D`: resuelve extremidades simples de exactamente dos huesos continuos. Es la opción ideal para las piernas (muslo y pantorrilla) o los brazos (brazo y antebrazo) de personajes humanos convencionales, ya que es extremadamente rápido para la computadora.

## Configurando TwoBoneIK3D

**1. Preparar los objetivos (nodos de control).** En el panel **Scene**, agregá estos nodos como hijos del nodo padre de `Skeleton3D` (el X Bot):

- Un `Marker3D`, renombrado `Target`, ubicado exactamente en la base del pie izquierdo.
- Otro `Marker3D`, renombrado `Pole`, ubicado a la altura de la rodilla pero desplazado hacia adelante (actúa como un imán para la dirección del doblez).

**2. Agregar y configurar el modificador.** Hacé clic derecho sobre el nodo `Skeleton3D` y agregá un `TwoBoneIK3D`. Seleccionalo y configurá sus propiedades:

1. **Target Node**: hacé clic y seleccioná el nodo `Target`.
2. **Pole Node**: hacé clic y seleccioná el nodo `Pole`.
3. **Root Bone Name**: abrí el desplegable y buscá `mixamorig_LeftUpLeg` (el muslo).
4. **Middle Bone Name**: seleccioná `mixamorig_LeftLeg` (la pantorrilla).
5. **End Bone Name**: seleccioná `mixamorig_LeftFoot` (el pie).

## Truco — Automatizando el Alineamiento (Snap)

Ubicar manualmente el nodo `Target` exactamente sobre el hueso del pie es lento y suele dejar las extremidades torcidas si le errás por un milímetro. Para solucionarlo, vamos a crear una herramienta personalizada de alineación automática (Snap Tool).

- La solución: un script que agrega un botón y un selector en el **Inspector** de nuestro `Marker3D` para teletransportarlo a la posición exacta del hueso con un solo clic.
- El secreto detrás del truco: la palabra clave `@tool` al principio del código, que le permite a Godot ejecutar el script en vivo dentro del editor y crear estas opciones personalizadas en el **Inspector**.

## Creación del Script para el Target

Antes de escribir el código, creamos el archivo de forma ordenada dentro del proyecto.

1. En el panel **FileSystem** (abajo a la izquierda), hacé clic derecho, elegí **New Folder** y llamala `scripts`.
2. Seleccioná el nodo `Target` (el `Marker3D` que creamos para el pie) en el panel **Scene**.
3. En la parte superior de ese panel, hacé clic en el botón de agregar script (el ícono de un pergamino con un "+" verde).

   ![Target](../images/Imagenes-rigging/rigging12.png)

4. En la ventana que aparece, dejá todo por defecto (no cambies **Inherits** ni la plantilla).
5. Solo modificá el campo **Path**: hacé clic en la carpetita de la derecha, buscá la carpeta `scripts` que acabás de crear y guardá el archivo como `target.gd`. Hacé clic en **Create**.
6. Borrá todo el contenido del script y pegá el siguiente código. Al guardarlo con Ctrl + S, vas a ver cómo aparecen las nuevas opciones en el **Inspector** gracias a `@tool`.
7. Si al guardar el script las opciones no aparecen enseguida en el panel derecho, hacé clic en cualquier otro nodo de la escena y volvé a seleccionar `Target` para que el **Inspector** se recargue.

```gdscript
@tool
extends Marker3D
@export var skeleton: Skeleton3D
@export var bone_name: String = ""
@export var snap_now: bool = false : 
	set(value):
		if value == true:
			snap_to_bone()
		snap_now = false
func snap_to_bone():
	if not skeleton:
		print("Error: ¡Asigna un Skeleton3D primero!")
		return
	var bone_idx = skeleton.find_bone(bone_name)
	if bone_idx == -1:
		print("Error: Hueso no encontrado: '", bone_name, "'")
		return
	var bone_global_transform = skeleton.global_transform * skeleton.get_bone_global_pose(bone_idx)
	global_position = bone_global_transform.origin
	print("Snap completado")
```

![Target](../images/Imagenes-rigging/rigging13.gif)

**¿Cómo utilizar la herramienta en el Inspector?**

1. Asignar el esqueleto: en la propiedad **Skeleton**, hacé clic en **Assign...** y seleccioná el nodo `Skeleton3D` de tu personaje.
2. Definir el hueso: en el campo **Bone Name**, escribí el nombre exacto del hueso al que te querés teletransportar (para nuestra práctica: `mixamorig_LeftFoot`).
3. Ejecutar: activá la casilla **Snap Now** y el marcador se alinea con el pie al instante.

## Probar el funcionamiento

Asegurate de que la casilla de activación (**Active**) del modificador esté encendida.

Seleccioná el nodo `Target` en tu escena y movelo: vas a ver cómo la rodilla se dobla de forma realista apuntando siempre hacia el `Pole`, tal como se muestra en el GIF.

Ahora seleccioná el nodo `Pole` y movelo de izquierda a derecha (eje X). Vas a notar que la rodilla gira de inmediato siguiendo ese movimiento. Esto demuestra cómo el `Pole` funciona como un imán que dicta hacia dónde apunta la articulación, y te permite corregir la postura del personaje de forma instantánea.

![Target](../images/Imagenes-rigging/rigging14.gif)

## Secretos de TwoBoneIK3D

¿Por qué este nodo es el más utilizado en la industria para brazos y piernas?

- Fórmula matemática directa (analítica): a diferencia de otros métodos, `TwoBoneIK3D` no "adivina" ni tantea dónde deben estar los huesos. Utiliza una fórmula matemática exacta que calcula la posición en un solo paso. Es el nodo más rápido y optimizado de todo el motor.
- ¿Por qué no tiene restricciones de eje? Porque el **Pole Node** ya actúa como la restricción. Al colocar ese "imán", le estás diciendo al motor: "Doblá la articulación como una bisagra perfecta orientada hacia este punto". No necesitás bloquear los ejes X, Y o Z a mano.
- ¿Se pueden poner límites de ángulo? No, el nodo original no permite poner límites de grados (por ejemplo, "no dobles el codo más de 90°") para no perder velocidad.
  - La solución en videojuegos: el límite no se pone en los huesos, se programa en el Target. Se restringe por código la distancia a la que el objetivo puede moverse para evitar que el brazo se estire o se doble de forma irreal.
- Aclaración técnica (¿por qué pide 3 nombres si se llama TwoBone?): aunque el nodo calcula únicamente 2 huesos (el muslo y la pantorrilla), el **Inspector** pide configurar 3 articulaciones: la raíz (Root), el medio (Middle) y el extremo final (End). El extremo final se define solo como punto de referencia para saber dónde termina la extremidad y dónde se engancha el objetivo (Target).

## ¿Qué pasa si la cadena supera los 2 huesos?

Si tu modelo tiene extremidades más largas o complejas, se recomienda utilizar principalmente estos dos nodos (existen otros dos nodos IK en el motor, pero son para casos muy específicos que raramente vas a usar):

- `FABRIK3D` (Cadenas Articuladas): toda la cadena de huesos se mueve buscando un único punto objetivo (`Marker3D`) en el espacio. El motor calcula cómo doblar cada articulación intermedia.
- `SplineIK3D` (Cadenas Flexibles): los huesos ignoran los puntos individuales y se curvan de forma fluida siguiendo la trayectoria de una línea curva (`Path3D`).

Si necesitás que la punta de una extremidad larga llegue a una posición exacta en el espacio, usá FABRIK. Si la extremidad larga debe serpentear o moldearse como una manguera, usá SplineIK.

## SplineIK3D

Este nodo no busca un único punto objetivo. Su funcionamiento consiste en obligar a toda una cadena de huesos a alinearse y deformarse suavemente siguiendo el recorrido de una línea curva en el escenario (provista por un nodo `Path3D`).

- ¿Cómo se logra que tenga movimiento (látigos, colas, serpientes)? Para que los huesos se muevan, lo único que necesitamos es que los puntos de la curva se muevan. Esto se puede resolver de dos formas según lo que necesite tu juego:
  1. Con animación manual (sin código): usás un nodo `AnimationPlayer` para animar directamente los puntos del `Path3D` en la línea de tiempo. Al deformar la curva a mano, los huesos imitan ese movimiento automáticamente (ideal para ataques fijos o golpes de látigo).
  2. Con scripts (movimiento dinámico): creás un script sobre el `Path3D` para que sus puntos cambien de posición de forma automática en tiempo de ejecución. Así la estructura reacciona dinámicamente al movimiento del personaje o a las fuerzas del entorno.
