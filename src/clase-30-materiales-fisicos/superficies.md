# Distintas superficies

Con lo visto en [Physics Material](physics-material.md) se pueden simular superficies distintas, como hielo, suelo, caucho y metal, y ver cómo rebota y frena la pelota en cada una.

## Armar la escena

**1. Los pisos.** Creá cuatro escenas, una por superficie: `hielo.tscn`, `suelo.tscn`, `caucho.tscn` y `metal.tscn`. Cada una tiene raíz `StaticBody2D` (llamada `Hielo`, `Suelo`, `Caucho` o `Metal`), un `ColorRect` de un color distinto y un `CollisionShape2D` con un `RectangleShape2D` del mismo tamaño.

**2. La escena principal.** En `game.tscn` (raíz `Node2D` llamada `Game`), agregá:

- Un `Node2D` llamado `Pisos`, con las cuatro escenas de piso instanciadas una al lado de la otra.
- Un `Node2D` llamado `Pelotas`, con cuatro instancias de `pelota.tscn`, una arriba de cada piso.
- Opcional: un `Label` debajo de cada piso con su nombre.

## Aplicando Bounce

Estos son los valores de **Bounce** de cada cuerpo. La pelota tiene **Bounce** `0` y **Absorbent** activado, así que el rebote depende solo del piso.

| Cuerpo | **Bounce**              |
| ------ | ----------------------- |
| Pelota | `0` (con **Absorbent**) |
| Hielo  | `0.2`                   |
| Metal  | `0.35`                  |
| Caucho | `0.6`                   |
| Suelo  | `0.8`                   |

1. Hielo

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image84.png)

2. Pelota

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image82.png)

3. Caucho

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image83.png)

4. Suelo

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image86.png)

5. Metal

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image85.png)

Al ejecutar, cada pelota rebota distinto según el **Bounce** de su piso.

![Pyshics](../images/Imagenes-MaterialesFisicos/bounce-resultado.gif)

## Aplicando Friction

Ahora, sobre las mismas superficies, se configura la fricción:

| Cuerpo | **Friction** | **Rough** |
| ------ | ------------ | --------- |
| Pelota | `0.6`        | No        |
| Hielo  | `0.05`       | No        |
| Suelo  | `0.1`        | Sí        |
| Metal  | `0.2`        | Sí        |
| Caucho | `0.85`       | Sí        |

En el hielo, la fricción más baja es la del hielo (0.05), y la pelota casi no frena. Los otros tres pisos tienen **Rough**, así que se usa su propia fricción: el caucho, con 0.85, es el que más frena.

1. Suelo

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image91.png)

2. Pelota

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image88.png)

3. Caucho

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image89.png)

4. Hielo

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image90.png)

5. Metal

   ![Pyshics](../images/Imagenes-MaterialesFisicos/image92.png)

Al ejecutar, se ve cómo rebota y cómo se va frenando la pelota según la superficie.

![Pyshics](../images/Imagenes-MaterialesFisicos/image93.gif)

## Asignar los materiales con GDScript

Los mismos materiales también se pueden crear desde código en lugar de usar el **Inspector**. Seleccioná `Game`, agregale un script y guardalo en la carpeta `Scripts`.

![Pyshics](../images/Imagenes-MaterialesFisicos/image94.png)

![Pyshics](../images/Imagenes-MaterialesFisicos/image95.png)

El script tiene dos funciones, una para las pelotas y otra para los pisos. Cada una crea un `PhysicsMaterial` con `PhysicsMaterial.new()`, le carga los valores y lo asigna en `physics_material_override`, que es el nombre de la propiedad **Physics Material** en el código:

```gdscript
extends Node2D

@onready var piso_hielo = $Pisos/Hielo
@onready var piso_suelo = $Pisos/Suelo
@onready var piso_caucho = $Pisos/Caucho
@onready var piso_metal = $Pisos/Metal

func _ready() -> void:
	_AplicarPelotas()
	_AplicarPisos()

func _AplicarPelotas():
	for pelota in $Pelotas.get_children():
		var _pelota = PhysicsMaterial.new()
		_pelota.friction = 0.6
		_pelota.rough = false
		_pelota.bounce = 0.0
		_pelota.absorbent = true
		pelota.physics_material_override = _pelota

func _AplicarPisos():
	var _hielo = PhysicsMaterial.new()
	_hielo.friction = 0.05
	_hielo.rough = false
	_hielo.bounce = 0.2
	_hielo.absorbent = false
	piso_hielo.physics_material_override = _hielo

	var _suelo = PhysicsMaterial.new()
	_suelo.friction = 0.1
	_suelo.rough = true
	_suelo.bounce = 0.8
	_suelo.absorbent = false
	piso_suelo.physics_material_override = _suelo

	var _caucho = PhysicsMaterial.new()
	_caucho.friction = 0.85
	_caucho.rough = true
	_caucho.bounce = 0.6
	_caucho.absorbent = false
	piso_caucho.physics_material_override = _caucho

	var _metal = PhysicsMaterial.new()
	_metal.friction = 0.2
	_metal.rough = true
	_metal.bounce = 0.35
	_metal.absorbent = false
	piso_metal.physics_material_override = _metal
```

- `_AplicarPelotas()` recorre con un `for` todos los hijos de `Pelotas`, así las cuatro pelotas reciben el material.
- Los valores son los mismos de las dos tablas anteriores, así que el resultado es igual al del **Inspector**.

Como el script crea los materiales al iniciar, podés quitar los que pusiste a mano en el **Inspector**: en cada nodo, abrí la lista de **Physics Material** y elegí **Limpiar**. Al ejecutar de nuevo, el resultado es el mismo.

## Cuándo usar Physics Material

**Importante:** el Physics Material solo se asigna en los nodos que tienen la propiedad **Physics Material**:

- `RigidBody2D`
- `StaticBody2D`
- `AnimatableBody2D` (hereda de `StaticBody2D`)

**Situaciones en las que se puede usar:**

- Objetos que rebotan.
- Plataformas con distintas superficies.
- Un objeto o personaje que frena.
- Objetos destructibles.
- Vehículos.
- Cambiar la superficie en tiempo real, desde un script como el de arriba.
