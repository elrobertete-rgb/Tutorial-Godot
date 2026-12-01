# Escenas reutilizables y rotación del lingote

Una escena reutilizable es un conjunto de nodos guardado como una **escena .tscn** que se puede instanciar múltiples veces en cualquier parte del juego.
En Godot, una **escena .tscn** no es solo el nivel o pantalla de un juego. Cualquier nodo o conjunto de nodos puede guardarse como una escena propia.

## **Pasos a seguir:**

1. Crear un cubo con la rotación 45, 45, 45 llamado **`LingoteDeOro`**.
2. Crear una carpeta llamada **`Escenas`**. Opcionalmente puede llamarse **`Plantillas`**.
3. Seleccionar el nodo **`LingoteDeOro`** en el árbol de nodos.
4. Ir al menú contextual y elegir **`Guardar rama`** como escena para convertirlo en un instanciable. Las instancias tienen un ícono de cadena en el árbol.
5. Para editar las escenas reutilizables, abrir la escena **`LingoteDeOro.tscn`** directamente.
6. Crear un script llamado **`rotador.gd`** y asignarlo al nodo principal, **`Node3D o MeshInstance3D.`**
7. Crear un material **`StandardMaterial3D`** con color áureo y aplicarlo al MeshInstance3D.
8. Volver a la escena principal y agregar varias instancias de LingoteDeOro.tscn.
9. Para hacerlo: clic derecho → Instanciar escena... → seleccionar LingoteDeOro.tscn.

**Aclaración: Godot no usa prefabs sino escenas reutilizables.**

## Rotación del lingote

Script Rotador.gd: Este script se agrega al prefab LingoteDeOro.

```gdscript
extends Node3D

@export var velocidad_rotacion := Vector3(15, 30, 45)

func _process(delta):
    rotate_x(deg_to_rad(velocidad_rotacion.x) * delta)

    rotate_y(deg_to_rad(velocidad_rotacion.y) * delta)

    rotate_z(deg_to_rad(velocidad_rotacion.z) * delta)
```

- **`Node3D`:** el script extiende `Node3D`, así que se puede poner en cualquier nodo 3D.
- **`velocidad_rotacion`:** la velocidad de rotación en grados por segundo para cada eje (X, Y, Z).
- **`rotate_x()`, `rotate_y()` y `rotate_z()`:** rotan el lingote en cada eje. Se multiplica por `delta` para que la rotación sea proporcional al tiempo y no dependa de los FPS.
