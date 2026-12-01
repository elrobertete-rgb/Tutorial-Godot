# Hand Tracking

El seguimiento de manos en Realidad Virtual es una tecnología que permite a las gafas de RV rastrear los movimientos de tus manos y dedos en tiempo real, permitiéndote interactuar con el entorno virtual de forma natural sin necesidad de usar mandos físicos.

Mediante algoritmos de visión artificial, el sistema identifica más de 20 puntos de articulación en cada mano.

Tus movimientos reales se replican al instante en el espacio 3D, permitiéndote agarrar, tocar botones o hacer gestos.

En Godot, los mismos desarrolladores de Godot XR Tools, el plugin oficial para desarrollo VR en Godot, crearon un addon que nos permite detectar las poses de nuestras manos.

## Instalar el Hand Pose Detector

El Hand Pose Detector no está en el Asset Store, así que lo instalamos a mano desde GitHub:

1. Entramos al repositorio [Malcolmnixon/GodotXRHandPoseDetector](https://github.com/Malcolmnixon/GodotXRHandPoseDetector) y descargamos el código con **Code → Download ZIP**.
2. Descomprimimos el archivo y copiamos la carpeta `addons/hand_pose_detector` dentro de la carpeta `addons` de nuestro proyecto.

## Activar Hand Tracking en el proyecto

Andá a **Project → Project Settings**, activá **Advanced Settings** y entrá a **XR → OpenXR**. En **Extensions**, marcá **Hand Tracking**. Poné también **Environment Blend Mode** en **Alpha**.

![Activar Hand Tracking en Project Settings](../images/img-claseVR/122-project-settings-hand-tracking.png)

## Configuración de la escena de Hand Tracking

Creamos una nueva escena para el nivel de Hand Tracking, con su `XROrigin3D`, `XRCamera3D` y los dos controles (`LeftHand` y `RightHand`) con sus funciones, como en la imagen. Además:

1. Dentro de `XROrigin3D`, agregá dos `XRNode3D`, uno por mano (`LeftXRNode3D` y `RightXRNode3D`). En su **Tracker**, poné `/user/hand_tracker/left` o `/user/hand_tracker/right`, según la mano.
2. Arrastrá a cada uno el modelo de mano que viene con el addon, en `res://addons/hand_pose_detector/hands`. Hacé clic derecho sobre el modelo → **Editable Children** para poder editar sus hijos.
3. En el `Skeleton3D` de cada mano, agregá un `XRHandModifier3D` y poné en **Hand Tracker** el mismo valor que su `XRNode3D`.

![Configuración de los nodos de Hand Tracking](../images/img-claseVR/123-xrhandmodifier3d-nodos.png)

### ¿Para qué sirven estos nodos?

- **`XRNode3D`** es un nodo básico de posicionamiento espacial que se vincula a un dispositivo de seguimiento en la vida real (como un visor o un control táctil).
- **`XRHandModifier3D`** toma los datos de rastreo de manos (el hand tracking) proporcionados por tu dispositivo VR a través de OpenXR y los transfiere directamente a los huesos de un modelo de mano 3D.

### ¿Y cómo leemos inputs con Hand Tracking?

Al no usar mandos físicos, los inputs ya no dependen de botones o palancas, sino de gestos y poses que hace el usuario con las manos (como hacer un puño o pellizcar con los dedos).

Aunque existen varios perfiles de interacción diseñados para estandarizar estos gestos (como el de Microsoft, HTC o el genérico), el gran problema es la falta de compatibilidad uniforme. Cada plataforma o hardware los soporta a su manera y no todos reaccionan igual.

Si el dispositivo que usa tu jugador no soporta ninguno de estos perfiles, o si tu juego necesita gestos mucho más complejos, la otra solución definitiva es programar tu propio algoritmo de detección de gestos obteniendo directamente los datos de las articulaciones de la mano que te da el sistema.

Eso mismo es lo que nos ofrece **Hand Pose Detector**.

En cada `XRNode3D`, apretá **Ctrl + A** y agregá un `HandPoseController`:

- En **Tracker Name**, `/user/hand_pose_controller/left` o `/user/hand_pose_controller/right`, según la mano, y **Pose Type** en **Aim**.
- En **Action Map**, creá un **New HandPoseActionMap** con tres acciones. Las poses están en `res://addons/hand_pose_detector/poses`:
  - `index_pinch.tres`, tipo **Float**, nombre `grip` (agarrar pellizcando).
  - `fist.tres`, tipo **Float**, nombre `grip` (agarrar con el puño).
  - `point.tres`, tipo **Bool**, nombre `teleport` (señalar para teletransportarse).

![HandPoseController y Action Map](../images/img-claseVR/124-hand-pose-controller-action-map.png)

Por último, en los controles `LeftHand` y `RightHand`, poné en **Tracker** el mismo valor que el **Tracker Name** del `HandPoseController` de esa mano. En `FunctionTeleport`, usá `teleport` como acción, para que coincida con el action map.

![Crear los XRControllers y asignar el tracker](../images/img-claseVR/125-hand-tracking-transform.png)

**_Script de diagnóstico_**

Si querés ver en consola si Hand Tracking se activó correctamente, Godot nos recomienda usar el siguiente script de diagnóstico. Agregalo a la raíz de la escena:

```gdscript
extends Node3D
# Called when the node enters the scene tree for the first time.
func _ready() -> void:
    var hand_tracker : XRHandTracker = XRServer.get_tracker('/user/hand_tracker/left')
    if hand_tracker:
        if hand_tracker.has_tracking_data:
            if hand_tracker.hand_tracking_source == XRHandTracker.HAND_TRACKING_SOURCE_UNKNOWN:
                print("Hand tracking source unknown")
            elif hand_tracker.hand_tracking_source == XRHandTracker.HAND_TRACKING_SOURCE_UNOBSTRUCTED:
                print("Hand tracking source is optical hand tracking")
            elif hand_tracker.hand_tracking_source == XRHandTracker.HAND_TRACKING_SOURCE_CONTROLLER:
                print("Hand tracking data is inferred from controller data")
            else:
                print("Unknown hand tracking source ", hand_tracker.hand_tracking_source)
        else:
            print("Hand is currently not being tracked")
    else:
        print("No hand tracker registered")

# Called every frame. 'delta' is the elapsed time since the previous frame.
func _process(delta: float) -> void:
    pass
```

## Créditos

- **Godot XR Hand Pose Detector:** [Malcolmnixon/GodotXRHandPoseDetector](https://github.com/Malcolmnixon/GodotXRHandPoseDetector), de Malcolm Nixon. Licencia MIT.
