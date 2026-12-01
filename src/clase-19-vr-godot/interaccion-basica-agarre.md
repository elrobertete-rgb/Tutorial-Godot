# Interacción básica

Una vez cubierto el movimiento, vamos a ver cómo podemos implementar mecánicas de interacción básica.

Esto incluye la capacidad de agarrar objetos, tirarlos, manipularlos, así como apretar botones, o hacer uso de otros elementos como palancas y demás.

Nuevamente, vamos a seguir usando Godot XR Tools ya que Godot nos ofrece toda esta funcionalidad ya hecha al ser esencial para cualquier juego VR, e implementarla desde cero por nuestra cuenta nos tomaría más tiempo del necesario.

Primero, veremos cómo agarrar objetos. De hecho, ya hicimos el primer paso, que era añadir `function_pickup` a nuestras manos cuando implementamos la capacidad de trepar.

## Objeto agarrable

Vamos a crear una pelota, que podremos lanzar y que también podrá rebotar.

1. **Scene → New Inherited Scene** y elegimos `res://addons/godot-xr-tools/objects/pickable.tscn`.
2. Le cambiamos el nombre al nodo raíz `PickableObject` por `Ball`.
3. Al `MeshInstance3D` le damos un **SphereMesh** de **Radius** 0.05 y **Height** 0.1. Si querés, una textura como `Orange/texture_09.png` con Triplanar, igual que el suelo.
4. Al `CollisionShape3D` le damos un **SphereShape3D** del mismo radio (0.05).
5. Guardamos la escena como `res://scenes/ball.tscn`.

![Instancia de pickable.tscn](../images/img-claseVR/88-instancia-pickable-object.png)

![Vista de la esfera pickable](../images/img-claseVR/89-pickable-esfera-vista.png)

***Tip: Highlight al agarrar la bola***

Queremos que la bola nos indique visualmente cuando entra en el rango de nuestro agarre, cosa que podemos hacer con este nodo. Seleccionamos `Ball`, apretamos **Ctrl + A** y agregamos un `XRToolsHighlightVisible`.

![Añadir XRToolsHighlightVisible](../images/img-claseVR/90-xrtoolshighlightvisible.png)

Dentro de él creamos un `MeshInstance3D` con otra esfera un poco más grande (Radius 0.055 y Height 0.11). En **Material** creamos un **New StandardMaterial3D** y activamos **Flip Faces**.

![Crear material para el highlight](../images/img-claseVR/91-crear-material-highlight.png)

Por último, en el material, en **Shading**, ponemos **Shading Mode** en **Unshaded** para que la luz no lo afecte.

![Material Shading en modo Unshaded](../images/img-claseVR/92-material-shading-unshaded.png)

### Puntos de agarre

Seleccionamos `Ball`, apretamos **Ctrl + Shift + A** y agregamos `grab_point_hand_left.tscn` y `grab_point_hand_right.tscn`. Con el ícono del ojo de cada uno vemos la mano de referencia.

![grab_point_hand_left y right](../images/img-claseVR/93-grab-point-hand-left-right.png)

Con la herramienta de mover, ajustamos la posición hasta que la mano quede bien apoyada en la bola. Por ejemplo, la izquierda en (-0.014, 0.059, -0.091) y la derecha en la misma posición pero con x positivo (0.014).

![Transform de los grab points](../images/img-claseVR/94-grab-points-transform.png)

Después ocultamos las manos de referencia (otra vez el ojo) y, en los dos grab points, **desactivamos Snap Hand**. Si no, las manos se anclan al objeto y no lo vas a poder mover.

![Demo de agarre con ambas manos](../images/img-claseVR/95-agarre-ambas-manos-demo.png)

### Físicas de la pelota (rebote)

Para que rebote, seleccionamos `Ball` y en **Physics Material Override** creamos un **New PhysicsMaterial** con **Bounce** en 0.7.

![RigidBody3D, Physics Material Override](../images/img-claseVR/96-rigidbody3d-physics-material.png)

Ahora hacemos clic en el ícono de script de `Ball`.

> **Ojo:** este script es `pickable.gd`, del plugin, y lo comparten todos los objetos agarrables. Por eso el código que agregamos tiene que servir para cualquiera de ellos.

En la pestaña **Signals**, hacemos doble clic en `dropped` y la conectamos con `Ball`. Se crea la función `_on_dropped`.

![Script con signal dropped](../images/img-claseVR/97-script-signal-dropped.png)

***Código listo para copiar***

```gdscript
func _on_dropped(pickable: Variant) -> void:
    set_collision_mask_value(18, false)

    await get_tree().create_timer(0.5).timeout

    set_collision_mask_value(18, true)
```

La capa 18 es la de las manos del jugador en XR Tools. Al soltar la pelota, la apagamos medio segundo para que la mano no la ataje antes de poder lanzarla.

### Sonido de agarre

Descargá [Interface Sounds de Kenney](https://kenney.nl/assets/interface-sounds) y copiá `Audio/pluck_001.ogg` a una carpeta `res://assets/sfx/` (en las capturas el archivo se llama `pick_up.mp3`).

Agregá a `Ball` un `AudioStreamPlayer3D`, llamalo `PickUpSound` y arrastrá el sonido a **Stream**. Después conectá la señal `picked_up` de `Ball`, igual que `dropped`.

![AudioStreamPlayer3D conectado a grabbed](../images/img-claseVR/98-audiostreamplayer3d-grabbed.png)

***Código listo para copiar***

```gdscript
func _on_picked_up(pickable: Variant) -> void:
    if has_node("PickUpSound"):
        $PickUpSound.play()
```

### Poner la pelota en el nivel

En `main.tscn`, dentro de `Environment`, creá una mesa como creaste el suelo: un `StaticBody3D` llamado **Table**, con un BoxMesh y un BoxShape3D de, por ejemplo, 1 × 1 × 1, en la posición (0, 0.5, -1). Después arrastrá `ball.tscn` encima, en (0, 1.1, -1).

![Demo agarrando la bola](../images/img-claseVR/99-grip-agarre-demo.png)

**En el simulador:** acercá una mano a la bola y mantené el clic derecho (grip) para agarrarla. Al soltar, la lanzás.

### Doble agarre

Para probarlo vamos a crear un palo. Lo armamos igual que la pelota: **New Inherited Scene** de `pickable.tscn`, raíz `Stick`, con un mesh largo y su `CollisionShape3D` del mismo tamaño (por ejemplo, un CylinderMesh y un CylinderShape3D de radio 0.02 y alto 0.8). Lo guardamos como `res://scenes/stick.tscn`.

Le agregamos los grab points como en la pelota, los duplicamos y los colocamos un poco más abajo. En los primeros ponemos **Mode** en `Primary` y en los segundos en `Secondary`.

Por último, en el nodo raíz, ponemos **Second Hand Grab** en `Second` para permitir agarrarlo con las dos manos.

![Second Grab Mode](../images/img-claseVR/100-doble-agarre-second-grab-mode.png)

## Créditos de Assets

- **Interface Sounds**, de [Kenney](https://kenney.nl/assets/interface-sounds). Licencia CC0. Archivo usado: `Audio/pluck_001.ogg`.
- Las texturas son de **Prototype Textures**, de Kenney (ver "Entorno y nivel básico").
