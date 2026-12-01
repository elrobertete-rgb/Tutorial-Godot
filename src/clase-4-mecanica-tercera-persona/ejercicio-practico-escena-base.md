# Ejercicio práctico: escena base

A partir de esta sección comienza la guía práctica para construir una mecánica en tercera persona.

## Comenzamos en el editor

1. Creá un `StaticBody3D` que tenga como hijos un `MeshInstance3D` con `BoxMesh` y un `CollisionShape3D` con un `BoxShape3D` estirado. Llamalo `Piso`. Escalalo para que quede más grande.

2. Acomodá la `Camera3D` para que encuadre el piso.

3. Creá un `RigidBody3D` que tenga como hijo un `MeshInstance3D` con `SphereMesh`. Llamalo `Jugador` y elevalo para que no quede enterrado en el piso.

4. Agregale a `Jugador` un hijo `CollisionShape3D` con forma de esfera.

![imagen1](../images/img-clase4/image26.png)

5. Creá una carpeta `Materials` y agregale dos `StandardMaterial3D`. Modificá su propiedad **Albedo > Color** para asignarle un color al piso y otro distinto a la esfera.

![Materials](../images/img-clase4/image27.png)

6. Arrastrá cada material al piso y a la esfera de la escena.

7. Creá cuatro paredes (por ejemplo `ParedA`, `ParedB`, `ParedC` y `ParedD`) con los mismos nodos que usaste para el piso, y agrupalas dentro de un nodo vacío `Node3D` llamado `Paredes`. Esto te permite jerarquizarlas y tratarlas de forma homogénea.

8. Desactivá las sombras de los objetos que quieras.

9. Creá una carpeta `Scripts` y, dentro de ella, un script en GDScript llamado `ControlJugador.gd`.

![Scripts](../images/img-clase4/image28.png)

10. Abrí el script y verificá que el nombre del archivo coincida con el nombre de la clase (esto es opcional en Godot, pero mantiene el proyecto ordenado).

11. Adjuntá el script `ControlJugador.gd` al nodo `Jugador`.
