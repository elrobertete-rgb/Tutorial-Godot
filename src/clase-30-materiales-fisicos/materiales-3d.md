# Materiales físicos en 3D

Todo lo que se vio con el Physics Material en 2D sirve también en 3D. El recurso `PhysicsMaterial` es el mismo, con las mismas propiedades (**Friction**, **Rough**, **Bounce** y **Absorbent**, explicadas en [Physics Material](physics-material.md)). En 3D se asigna en la propiedad **Physics Material** de los nodos `RigidBody3D` y `StaticBody3D` (y `AnimatableBody3D`).

**No hay que confundirlo con el material visual.** En 3D, cada malla tiene también un material visual (`StandardMaterial3D`) que define su color y su brillo. Son dos cosas distintas: el material visual dice cómo **se ve** un objeto, y el Physics Material, cómo **rebota o frena**. En esta práctica se usan los dos.

La práctica no necesita assets: todos los objetos se arman con las mallas simples que trae Godot.

## Preparar la escena

**1. La escena principal.** Creá una escena nueva con raíz `Node3D`, llamala `Game3D` y guardala como `res://Scenes/game_3d.tscn`. Agregale:

- Una `DirectionalLight3D`, con **Transform → Rotation** x en `-45`, para que ilumine desde arriba.
- Una `Camera3D`, con **Position** `(0, 6, 14)` y **Rotation** x en `-20`. Si después no se ve todo, ajustá su posición mirando la vista previa de la cámara.

**2. El piso.** Creá una escena con raíz `StaticBody3D`, llamala `Piso3D` y guardala como `Scenes/piso_3d.tscn`. Agregale:

- Un `MeshInstance3D`: en **Mesh** elegí **New BoxMesh** y poné **Size** en `(4, 0.5, 4)`.
- Un `CollisionShape3D`: en **Shape** elegí **New BoxShape3D** con el mismo **Size**, `(4, 0.5, 4)`.

No le pongas Physics Material en esta escena. Se agrega después en cada copia del piso: si estuviera acá, todas las copias compartirían el mismo material y no se podrían configurar distinto.

**3. La pelota.** Creá una escena con raíz `RigidBody3D`, llamala `Pelota3D` y guardala como `Scenes/pelota_3d.tscn`. Agregale:

- Un `MeshInstance3D` con **New SphereMesh**, de **Radius** `0.5` y **Height** `1`.
- Un `CollisionShape3D` con **New SphereShape3D**, de **Radius** `0.5`.

**4. La caja.** Creá otra escena igual a la pelota, pero con una caja: raíz `RigidBody3D` llamada `Caja3D`, un `MeshInstance3D` con **New BoxMesh** y un `CollisionShape3D` con **New BoxShape3D**, los dos de **Size** `(1, 1, 1)`. Guardala como `Scenes/caja_3d.tscn`. Se usa para la fricción, porque una pelota rueda aunque el piso tenga mucha fricción, y una caja se desliza o se queda quieta.

**5. Darles color.** Para distinguir los objetos, en cada `MeshInstance3D` abrí **Surface Material Override**, elegí **New StandardMaterial3D** y cambiá **Albedo → Color**. Este es el material visual: no cambia cómo rebota el objeto.

![Resultado](../images/Imagenes-MaterialesFisicos/escena-materiales3d-pisos.png)

## Aplicar Bounce

**1. Tres pisos.** En `game_3d.tscn`, arrastrá `piso_3d.tscn` tres veces y ubicá las copias una al lado de la otra, en **Position** x = `-5`, `0` y = `5`. Renombralas y, a cada una, en **Physics Material** elegí **New PhysicsMaterial** con este **Bounce**:

| Piso            | **Bounce** |
| --------------- | ---------- |
| `PisoDuro`      | `0`        |
| `PisoCaucho`    | `0.5`      |
| `PisoTrampolin` | `0.9`      |

**2. Tres pelotas.** Arrastrá `pelota_3d.tscn` tres veces y poné cada copia arriba de un piso, en **Position** y = `5`. Dejalas sin Physics Material.

**3. Probar.** Ejecutá la escena con F6:

- La pelota del piso duro cae y se queda quieta.
- La del piso de caucho rebota un poco.
- La del trampolín rebota alto varias veces.

![Resultado](../images/Imagenes-MaterialesFisicos/material3d-run.gif)

## Aplicar Friction

**1. Dos rampas.** Arrastrá `piso_3d.tscn` dos veces más y ubicá las copias atrás, en **Position** x `-3` y `3`, con z en `-6`. En **Rotation** poné z en `20` para inclinarlas. A cada una, en **Physics Material**, elegí **New PhysicsMaterial**:

- `RampaHielo`: **Friction** `0`.
- `RampaCaucho`: **Friction** `1`.

**2. Dos cajas.** Arrastrá `caja_3d.tscn` dos veces y apoyá cada copia sobre la parte más alta de una rampa, un poco por encima de la superficie. A las dos dales un **New PhysicsMaterial** con **Friction** `1`.

**3. Probar.** Ejecutá la escena:

- En la rampa de hielo, la caja se desliza hasta abajo.
- En la rampa de caucho, la caja se queda quieta.

**Rough** y **Absorbent** funcionan igual que en 2D (ver [Physics Material](physics-material.md)). Hay un detalle: en Godot 4.8, los proyectos nuevos usan **Jolt** como motor de física 3D, y Jolt puede combinar los valores de dos cuerpos de una forma un poco distinta que la física 2D. Por eso en esta práctica se usan valores en los extremos (0 y 1, una pelota sin rebote): el resultado se ve igual con cualquier motor.

![Resultado](../images/Imagenes-MaterialesFisicos/escena-materiales3d-inclinado.gif)

## Diferencias con 2D

| 2D                                                          | 3D                                                    |
| ----------------------------------------------------------- | ----------------------------------------------------- |
| `RigidBody2D` / `StaticBody2D`                              | `RigidBody3D` / `StaticBody3D`                        |
| `CollisionShape2D` con `CircleShape2D` o `RectangleShape2D` | `CollisionShape3D` con `SphereShape3D` o `BoxShape3D` |
| `Sprite2D` o `ColorRect` para que se vea                    | `MeshInstance3D` con un `StandardMaterial3D`          |
| `physics_material_override` en el código                    | `physics_material_override`, igual                    |

Como el recurso y la propiedad se llaman igual, el script de [Distintas superficies](superficies.md) también sirve en 3D: `PhysicsMaterial.new()` y `physics_material_override` funcionan sin cambios sobre `RigidBody3D` y `StaticBody3D`.
