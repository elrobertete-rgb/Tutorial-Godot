# Joints

Es un nodo que actúa como un "vínculo" o "restricción" entre dos cuerpos físicos (`RigidBody` o `StaticBody`). Su función es limitar el movimiento de un objeto respecto al otro para crear mecanismos realistas.

- En Godot existen dos tipos:
  - Joints 2D: Para juegos de plataformas o top-down (ej: un puente colgante en 2D).
  - Joints 3D: Para simulaciones tridimensionales (ej: una puerta o un puente en 3D).
- La lógica es la misma: Ambos mundos requieren configurar un **Node A** y un **Node B**. El Joint se encargará de que el Node B no se aleje o rote más de lo permitido respecto al Node A.

## Los 5 Nodos Joint 3D de Godot

A continuación, se presentan los cinco nodos disponibles en el motor.

1. `PinJoint3D` (El Llavero / Clavo): Une dos cuerpos en un único punto central. Permite rotación completamente libre en los 3 ejes (360°), pero impide que los objetos se separen. No tiene parámetros para limitar ángulos en Jolt Physics.
2. `HingeJoint3D` (La Bisagra): Restringe el movimiento bloqueando dos ejes de rotación. El objeto solo puede girar en su eje Z local (como una rodilla o una puerta). Incluye un motor integrado para girar de forma automática.
3. `SliderJoint3D` (El Pistón / Riel): El único Joint enfocado en el movimiento lineal. Bloquea absolutamente todas las rotaciones y solo permite que el cuerpo se desplace de un lado a otro en línea recta a lo largo de su eje X local (como un cajón).
4. `ConeTwistJoint3D` (La Articulación del Hombro): Permite balancear el objeto en todas las direcciones, pero detiene el movimiento de forma esférica cuando choca contra un "muro invisible" en forma de cono.
5. `Generic6DOFJoint3D` (El Padre de Todos): Un nodo avanzado que permite configurar de forma independiente los 6 grados de libertad (3 de traslación y 3 de rotación). Puede clonar a cualquier otro Joint del motor. Los nodos independientes como `HingeJoint3D` o `SliderJoint3D` existen solo por comodidad y optimización de CPU.

## Preparación de escenario

Creá una escena nueva con **3D Scene** (`Node3D`) y agregá los siguientes nodos respetando esta jerarquía:

```text
Node3D (Raíz de la escena)
├── WorldEnvironment
├── DirectionalLight3D
├── StaticCube (StaticBody3D)
│   ├── MeshInstance3D (Forma de Caja)
│   └── CollisionShape3D (Forma de Caja)
├── RigidCube (RigidBody3D)
│   ├── MeshInstance3D (Forma de Caja)
│   └── CollisionShape3D (Forma de Caja)
├── Ball (RigidBody3D)
│   ├── MeshInstance3D (Forma de Esfera)
│   └── CollisionShape3D (Forma de Esfera)
├── Camera3D (Para ver la acción al dar Play)
└── SliderJoint3D (Aquí iremos cambiando el tipo de Joint más adelante)
```

![Arbol de la Escena](../images/Imagenes-rigging/join.png)

En `Ball`, activá **Freeze** en el **Inspector**, así la pelota queda quieta hasta que apretes Espacio.

## Configuración de Posiciones (Transform)

Para que el experimento funcione, la pelota no falle el tiro y la cámara encuadre todo el laboratorio, seleccioná cada nodo y poné estos valores en **Inspector ➔ Transform ➔ Position**:

| Nodo            | X   | Y   | Z   |
| --------------- | --- | --- | --- |
| `StaticCube`    | 0   | 0   | 0   |
| `RigidCube`     | 0   | -2  | 0   |
| `Ball`          | 0.5 | -10 | 0.5 |
| `Camera3D`      | 0   | -2  | 15  |
| `SliderJoint3D` | 0   | -1  | 0   |

## El Script de la Pelota

Al presionar la barra espaciadora (`ui_accept`), la pelota se descongela y sale disparada hacia arriba.

Seleccioná `Ball`, hacé clic derecho → **Attach Script**, dejá **Inherits** en `RigidBody3D` y tocá **Create**. Después, reemplazá el contenido del script por este código:

```gdscript
extends RigidBody3D
@export var fuerza_disparo: Vector3 = Vector3(0, 40, 0)
func _input(event):
	if event.is_action_pressed("ui_accept"):
		set_freeze_enabled(false)
		apply_central_impulse(fuerza_disparo)
```

## SliderJoint3D

- Vincular los cuerpos (sección **Joint3D**):
  - **Node A**: seleccioná el cubo estático (`StaticCube`).
  - **Node B**: seleccioná el cubo físico (`RigidCube`).
- Rotación clave (sección **Transform**):
  - **Rotation → Z** en `-90` (esto orienta el riel de forma vertical para que funcione como un ascensor).

**Sección Linear Limit.** Modificá los límites de distancia en el **Inspector** para controlar el tamaño del riel:

- **Upper Distance** (Límite Superior): ponelo en `2.0` m. Es la distancia máxima que el cubo puede subir. Si este valor es muy alto, el cubo sube tanto que puede llegar a traspasar visualmente al cubo estático.
- **Lower Distance** (Límite Inferior): ponelo en `-5.0` m. Es la distancia máxima que el cubo puede bajar por gravedad.

Es el único Joint lineal. Bloquea todas las rotaciones y solo permite que el cubo se desplace de arriba a abajo en línea recta (como un ascensor o un pistón).

El comportamiento por defecto (antes del choque): al darle a **Play**, el cubo inferior cae recto por la gravedad hasta que el Joint lo frena en seco. Queda flotando en el aire.

El experimento con la pelota: al presionar Espacio, la pelota sale disparada hacia arriba e impacta el cubo inferior. Por pura física, el cubo es impulsado hacia arriba en una línea recta perfecta, subiendo por su "riel invisible".

**Exclude Nodes From Collision**

- Si está ACTIVADO (por defecto): aunque el cubo inferior suba tanto que atraviese al cubo estático de arriba, se ignoran y lo atraviesa, sin colisión.
- Si lo DESACTIVÁS: en el momento en que la pelota impulse el cubo hacia arriba y este toque la base del cubo estático, ocurre una colisión real. El cubo físico choca, rebota hacia abajo con fuerza y la simulación se vuelve completamente realista.

**Exclude Nodes activado:**

![Joint](../images/Imagenes-rigging/join1.gif)

**Exclude Nodes desactivado:**

![Joint](../images/Imagenes-rigging/join2.gif)

## ConeTwistJoint3D

Permite que el cubo se balancee en todas las direcciones (como el hombro humano), pero restringe su movimiento atrapándolo dentro de un cono invisible.

**Configuración rápida**

1. Eliminá el Joint anterior y agregá un `ConeTwistJoint3D`. Igual que con el Joint anterior, seleccioná los mismos cubos para **Node A** y **Node B**.
2. Configurá estos dos parámetros en el **Inspector** para notar el límite elástico:
   - **Swing Span** (Balanceo): ponelo en `45`°. Controla qué tan lejos puede alejarse el cubo del centro (como un péndulo hacia adelante, atrás o los lados).
   - **Twist Span** (Torsión): ponelo en `90`°. Controla cuánto puede girar el cubo sobre su propio eje (como cuando girás la muñeca).

**El experimento**

- En reposo: el cubo cuelga inmóvil por la gravedad.
- El impacto (Espacio): al recibir el pelotazo, el cubo se balancea con libertad, pero rebota en el aire al chocar contra las paredes del cono invisible que definiste con los ángulos de **Swing Span** y **Twist Span**.

![Joint](../images/Imagenes-rigging/join3.gif)

## HingeJoint3D

Restringe el movimiento bloqueando dos ejes de rotación. El cubo físico solo puede girar sobre el eje Z local del Joint, funcionando exactamente como una puerta, una rodilla o una rueda.

Eliminá el Joint anterior y agregá un `HingeJoint3D` entre ambos cubos. Igual que con el Joint anterior, seleccioná los mismos cubos para **Node A** y **Node B**.

**Angular Limit**

- **Enable** = OFF (por defecto): el cubo gira de forma infinita (360° continuos) como la rueda de un auto.
- **Enable** = ON: activa los límites para que funcione como una puerta:
  - **Upper** (Límite Superior): ángulo máximo de apertura en sentido horario (`90`).
  - **Lower** (Límite Inferior): ángulo máximo de cierre en sentido antihorario (`-90`).

**Motor (movimiento automatizado sin código).** Al activar **Motor → Enable**, el Joint aplica fuerza rotacional por sí mismo, sin necesidad de scripts:

- **Target Velocity**: define la velocidad de giro en grados por segundo. Los valores negativos invierten el giro.
- **Max Impulse**: el torque o la fuerza máxima del motor. Si es muy bajo, los obstáculos detienen el giro; si es gigante, no se ve afectado por la colisión y sigue girando sin frenarse.

![Joint](../images/Imagenes-rigging/join4.gif)

## PinJoint3D

El cubo inferior puede rotar con libertad total en los 3 ejes (360°), pero tiene prohibido separarse o estirarse.

Eliminá el Joint anterior y agregá un `PinJoint3D` entre ambos cubos. Igual que con el Joint anterior, seleccioná los mismos cubos para **Node A** y **Node B**.

**El experimento (ver GIF)**

- En reposo: al dar **Play**, la gravedad hace que el cubo cuelgue recto, firme y en total balance.
- El impacto (Espacio): al recibir el pelotazo diagonal de costado, el cubo reacciona con un movimiento orgánico y caótico: gira sobre sí mismo y se balancea en cualquier dirección sin ningún tipo de freno angular.

![Joint](../images/Imagenes-rigging/join5.gif)

## Joints 2D

La lógica física de los Joints es similar en 2D y en 3D. Los nodos `Joint2D` se utilizan para conectar dos cuerpos físicos y restringir sus movimientos de formas específicas.

- `DampedSpringJoint2D`: actúa como un resorte elástico con amortiguación que conecta dos cuerpos. Permite que los objetos se alejen o se acerquen entre sí bajo una fuerza elástica, pero reduce la oscilación gradualmente según el valor de amortiguación configurado, evitando un rebote infinito.
- `GrooveJoint2D`: restringe el movimiento de un cuerpo a lo largo de una línea recta o carril definido (la ranura). El cuerpo conectado puede deslizarse libremente de un extremo a otro de este trayecto lineal, pero no puede salirse de ese eje ni separarse de la guía.
- `PinJoint2D`: funciona como un pivote, pasador o bisagra fija. Une dos cuerpos en un punto central específico, permitiéndoles rotar libremente uno respecto al otro alrededor de ese punto de conexión, pero impidiendo que se separen o se trasladen de forma independiente.
