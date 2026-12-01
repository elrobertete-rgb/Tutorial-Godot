# Luces 3D

El juego de Scorpion es 2D, así que para las luces 3D se arma una escena 3D aparte dentro del mismo proyecto, sin modificar el juego.

## Escena de prueba

**1. Crear la escena.** Tocar el **+** junto a las pestañas de escenas, elegir **3D Scene** y renombrar el nodo raíz a `Iluminacion3D`. Guardarla como `res://scenes/tutoriales/iluminacion_3d.tscn`.

**2. Agregar la cámara.** Agregar a `Iluminacion3D` una `Camera3D` llamada `Camara3D`, en **Position** `(0, 3, 6)` con **Rotation** x `-25`, y activar **Current**. Otra forma: acomodar la vista del editor y usar **Perspective → Align Transform with View**.

**3. Crear el suelo.** Agregar un `StaticBody3D` llamado `Suelo` con dos hijos:

- un `MeshInstance3D` con **Mesh** → **New BoxMesh** de **Size** `(10, 0.2, 10)`;
- un `CollisionShape3D` con **Shape** → **New BoxShape3D** del mismo tamaño. La colisión hace falta para que después camine el jugador.

**4. Agregar objetos.** Agregar dos `MeshInstance3D`: `Cubo`, con un `BoxMesh`, en **Position** `(-1.5, 0.6, 0)`, y `Esfera`, con un `SphereMesh`, en `(1.5, 0.6, 0)`. Sirven para ver cómo ilumina cada luz y qué sombras proyecta.

## Tipos de luz 3D

| Nodo                 | Cómo ilumina                                                                                                | Usos                                              |
| -------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `DirectionalLight3D` | Toda la escena con rayos paralelos, como el sol. La posición no importa: la dirección se controla rotándola | El sol, la luna, luz exterior                     |
| `OmniLight3D`        | En todas direcciones desde un punto, hasta su alcance (**Range**)                                           | Bombillas, lámparas, antorchas, fuego             |
| `SpotLight3D`        | En forma de cono hacia donde apunta. La apertura se cambia con **Angle**                                    | Linternas, reflectores, faros, luces de escenario |

**Sombras.** Las sombras dinámicas consumen muchos recursos, así que conviene activarlas solo en las luces que las necesitan, con **Shadow → Enabled**. Los objetos, además, tienen que tener **Geometry → Cast Shadow** en `On`, que es el valor por defecto.

**1. Luz direccional.** Agregar a `Iluminacion3D` una `DirectionalLight3D` llamada `LuzDireccional`. Rotarla con la tecla **E** hasta que apunte hacia el suelo y los objetos. En el **Inspector**: **Light → Color** blanco o apenas amarillo, **Light → Energy** `1.0` y **Shadow → Enabled** activado. Toda la escena recibe una luz parecida a la del sol.

**2. Luz omnidireccional.** Agregar una `OmniLight3D` llamada `LuzOmni`, cerca del cubo y la esfera. **Light → Color** naranja o amarillo, **Light → Energy** `2.0`, **Omni → Range** `5.0` y **Shadow → Enabled**. A diferencia de la direccional, si se mueve, cambia la zona iluminada.

**3. Luz de cono.** Agregar una `SpotLight3D` llamada `LuzCono`, encima del cubo o la esfera, y rotarla hasta que el cono que se ve en el editor apunte al objeto. **Light → Color** blanco, **Light → Energy** `3.0`, **Spot → Range** `8.0`, **Spot → Angle** `35` y **Shadow → Enabled**. Solo se ilumina lo que queda dentro del cono.

**4. Comparar.** Ocultar dos luces desactivando su **Visible** (el ícono del ojo en el panel **Scene**), ejecutar con **F6** y repetir con cada una.

## WorldEnvironment

El nodo `WorldEnvironment` configura el ambiente general de la escena: el fondo, el cielo, la luz ambiental, la niebla, el brillo y los efectos de [posprocesado](posprocesado.md). No es una luz: usa un recurso `Environment` que se aplica a toda la escena. Tiene que haber uno solo activo por escena.

**1. Agregarlo.** Agregar a `Iluminacion3D` un `WorldEnvironment` llamado `EntornoMundial`. En **Environment**, elegir **New Environment** y desplegarlo.

**2. Configurar el fondo.** En **Background**, poner **Mode** en `Custom Color` y elegir un **Color**, por ejemplo un azul oscuro para una escena nocturna.

**3. Configurar la luz ambiental.** En **Ambient Light**, poner **Source** en `Color`, elegir un color suave y **Energy** `0.3`. Así las zonas que no reciben luz directa se siguen viendo un poco. La luz ambiental no reemplaza a las luces: solo da una iluminación mínima.

**4. Probar.** Ejecutar con **F6** y comparar con `EntornoMundial` visible y oculto.

## Cielo (Sky)

El recurso `Sky` dibuja el cielo de fondo y, además, puede aportar la luz ambiental y los reflejos.

**1. Cambiar el fondo.** En el `Environment` de `EntornoMundial`, poner **Background → Mode** en `Sky`.

**2. Crear el cielo.** En **Sky**, elegir **New Sky** y desplegarlo. En **Sky Material** se puede elegir:

- `ProceduralSkyMaterial`: simple, liviano y configurable, sin imágenes externas. Es el que se usa acá.
- `PanoramaSkyMaterial`: una imagen HDRI realista, con mejor iluminación.
- `PhysicalSkyMaterial`: simulación física del cielo.
- `ShaderMaterial`: un shader propio para el cielo.

**3. Elegir los colores.** En el `ProceduralSkyMaterial`:

- **Sky Top Color**: la parte de arriba del cielo (por ejemplo, azul oscuro).
- **Sky Horizon Color**: cerca del horizonte (por ejemplo, violeta).
- **Ground Bottom Color** y **Ground Horizon Color**: la parte de abajo y su unión con el horizonte (por ejemplo, gris azulado).
- **Sun Angle Max** y **Sun Curve**: el tamaño del sol y su borde.

**4. Usar el cielo como luz ambiental.** En **Ambient Light**, poner **Source** en `Sky` y ajustar **Energy** (por ejemplo, `0.3`). Los colores del cielo tiñen ahora la luz de los objetos.

Hasta acá, la escena queda así:

```text
Iluminacion3D (Node3D)
├── Camara3D (Camera3D)
├── Suelo (StaticBody3D)
│   ├── MeshInstance3D
│   └── CollisionShape3D
├── Cubo (MeshInstance3D)
├── Esfera (MeshInstance3D)
├── LuzDireccional (DirectionalLight3D)
├── LuzOmni (OmniLight3D)
├── LuzCono (SpotLight3D)
└── EntornoMundial (WorldEnvironment)
```

`Environment`, `Sky` y `ProceduralSkyMaterial` no son nodos: son recursos que se editan en el **Inspector** de `EntornoMundial`.

Se puede agregar una segunda `DirectionalLight3D` con otra rotación, menos energía y un tono más cálido, para simular el rebote de la luz y mejorar el realismo.

## Creación de una linterna

La linterna la sostiene un jugador que camina por el suelo de la escena.

**1. Crear el jugador.** Agregar a `Iluminacion3D` un `CharacterBody3D` llamado `Player`, en **Position** `(0, 1.2, 3)`, con estos hijos:

- un `MeshInstance3D` con **Mesh** → `CapsuleMesh`;
- un `CollisionShape3D` con **Shape** → `CapsuleShape3D`;
- una `Camera3D` en **Position** `(0, 0.5, 0)`, con **Current** activado, para ver desde el jugador.

Hacer clic derecho sobre `Player` → **Attach Script…**. En **Template**, elegir **CharacterBody3D: Basic Movement** y tocar **Create**. La plantilla ya trae el movimiento con las flechas.

**2. Crear la linterna.** Agregar como hijo de `Player` un `CSGCylinder3D` llamado `Linterna`, con **Radius** `0.1`, **Height** `0.4` y **Rotation** x `90`. Ubicarlo adelante y a un costado del jugador, como en la imagen; por ejemplo, en **Position** `(0.3, 0.2, -0.6)`.

**3. Agregar la luz.** Agregar como hijo de `Linterna` una `SpotLight3D`, en **Position** `(0, -0.2, 0)` (la punta del cilindro) y con **Rotation** x `-90`. Como la linterna está rotada 90°, la luz hereda esa rotación y apuntaría para arriba; con `-90` vuelve a apuntar hacia adelante. El jugador queda así:

```text
Player (CharacterBody3D)
├── MeshInstance3D
├── CollisionShape3D
├── Camera3D
└── Linterna (CSGCylinder3D)
    └── SpotLight3D
```

![Ilumincacion](../images/Imagenes-Iluminacion/image16.png)

**4. Programar la linterna.** Agregarle a `Linterna` un script llamado `comportamiento_linterna.gd`:

```gdscript
extends Node3D

@onready var spot_light_3d: SpotLight3D = $SpotLight3D
var encendida := false

func _ready():
	spot_light_3d.light_energy = 0.0

func interactuar_con_linterna():
	encendida = !encendida
	spot_light_3d.light_energy = 10.0 if encendida else 0.0
```

**5. Prenderla y apagarla con el mouse.** En el script de `Player`, agregar esta variable y esta función, que llaman a `interactuar_con_linterna()` al hacer clic izquierdo:

```gdscript
@onready var linterna: CSGCylinder3D = $Linterna

func _input(event):
	if linterna and event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		if linterna.has_method("interactuar_con_linterna"):
			linterna.interactuar_con_linterna()
```

Al ejecutar la escena, cada clic izquierdo prende o apaga la linterna. Para que se note más, se puede ocultar `LuzDireccional`.

## Parpadeo de luces (Flickering)

Una luz que parpadea sirve para dar tensión o mostrar que algo está roto. Un ejemplo de un juego que usa luces que parpadean es [Kristallijn](http://www.gaelbourhis.com/kristallijn/).

Agregarle a `LuzOmni` este script. Después, elegir la forma de onda en **Forma Onda** del **Inspector** y ajustar los demás valores a gusto. Cada forma de onda da un patrón de parpadeo distinto:

![Ilumincacion](../images/Imagenes-Iluminacion/image17.png)

```gdscript
extends OmniLight3D

enum WaveForm { SIN, TRIANGLE, SQUARE, SAW, INVERSE, NOISE }

@export var frecuencia := 5.0
@export var amplitud := 1.0
@export var comienzo := 0.0
@export var fase := 0.0
@export var forma_onda: WaveForm = WaveForm.SIN

func _process(_delta):
	var intensidad = evaluar_onda() * amplitud + comienzo
	light_energy = clamp(intensidad, 0.0, 1.0)

func evaluar_onda() -> float:
	var x = (Time.get_ticks_msec() * 0.001 + fase) * frecuencia
	x -= floor(x)
	match forma_onda:
		WaveForm.SIN:
			return sin(x * PI * 2)
		WaveForm.TRIANGLE:
			return x * 4 - 1 if x < 0.5 else -4 * x + 3
		WaveForm.SQUARE:
			return 1.0 if x < 0.5 else -1.0
		WaveForm.SAW:
			return x
		WaveForm.INVERSE:
			return 1.0 - x
		WaveForm.NOISE:
			return randf() * 2 - 1
		_:
			return 1.0
```
