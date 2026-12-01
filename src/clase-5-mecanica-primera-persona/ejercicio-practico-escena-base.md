# Ejercicio práctico: escena base

En este ejercicio se arma la escena base del capítulo: el escenario, el jugador y un bot enemigo, sin programar comportamiento todavía (eso se hace en los ejercicios siguientes).

1. **Escena del Game Manager:** crear una escena nueva llamada `game_manager`, con un nodo `Node` como raíz. Esta escena va a ser la encargada de administrar las reglas generales del juego (rondas, puntaje, etc.), más adelante se aborda esto.

2. **Escena del piso:** crear una escena llamada `piso`.El nodo raiz debe ser un `StaticBody3D` y agregar como nodos hijos:
   - `CollisionShape3D`: define el área física con la que van a colisionar otros objetos (sin esto, el jugador atravesaría el piso).
   - `MeshInstance3D`: define lo que se ve visualmente.
   - `DirectionalLigh3D`: permite agregar la iluminacion al piso, modificar su Rotation en X para dirigir la intensidad de la luz a la direccion adecuada

![Escena Piso](../images/img-clase5/image12.png)

3. **Escena del jugador:** crear una escena llamada `jugador`, usando una cápsula como forma base. El nodo raíz debe ser un `RigidBody3D` (para que la física del motor pueda moverlo y detectar colisiones). Como hijos de ese `RigidBody3D`, agregar:
   - `CollisionShape3D`
   - `MeshInstance3D`

![Escena Jugador](../images/img-clase5/image14.png)

1. **Cámara en primera persona:**
   - Agregar un nodo `Node3D` como hijo del jugador y renombrarlo a `CameraPivot`. Este nodo sirve como punto de rotación para mirar alrededor.
   - Dentro de `CameraPivot`, agregar un nodo hijo `Camera3D`.
   - Ajustar la posición (`Position → Y`) de `CameraPivot` para que quede a la altura de los ojos del jugador (un valor de referencia razonable es entre 0.8 y 1.6, dependiendo del tamaño de la cápsula).

   - Deshabilitar la visibilidad del `MeshInstance3D` del jugador (desmarcar el ícono del ojo en el panel de escena). Como la cámara está en primera persona, el jugador no necesita ver su propio cuerpo.

2. **Scripts del jugador:**
   - Agregar un script llamado `ControlMirarCamara` al nodo `CameraPivot`.
   - Agregar un script llamado `ControlJugador` al nodo raíz del jugador (`RigidBody3D`).
   - Estos scripts se programan en los próximos ejercicios; por ahora alcanza con crearlos y dejarlos vacíos.

3. **Escena del bot enemigo:** crear una escena llamada `bot`, en este caso el enemigo sera un cubo. Agregar un `CharacterBody3D`y como hijos, agregar:
   - `CollisionShape3D`
   - `MeshInstance3D`

   Luego, agregar un script llamado `ControlBot` al nodo raíz `CharacterBody3D`.

![Escena Bot](../images/img-clase5/image15.png)

4. **Escena del proyectil:** crear una escena nueva llamada `proyectil`, con una esfera pequeña como forma. El nodo raíz debe ser un `RigidBody3D`. Como hijos, agregar:
   - `CollisionShape3D`
   - `MeshInstance3D`

   Por ultimo agregar un script llamado `ControlProyectil` al nodo raíz `RigidBody3D`.

![Escena Proyectil](../images/img-clase5/image13.png)

Con todo lo anterior hecho el sistema de archivo deberia quedar de la siguiente forma.

![sistema de archivos](../images/img-clase5/image10.png)
