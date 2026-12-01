# Rigging

El rigging es el proceso de crear la estructura interna que permite mover y animar un personaje u objeto articulado.

Consiste en agregar huesos, organizarlos en jerarquías y definir cómo afectan a la malla o sprite.

**¿Para qué sirve el rigging?**

- Dar movimiento a personajes y criaturas.
- Controlar partes del cuerpo de forma coherente (brazos, piernas, cabeza, cola, etc.).
- Crear animaciones reutilizables como caminar, saltar o atacar.
- Agilizar el trabajo del animador al tener controles ordenados.

Godot ofrece herramientas específicas para facilitar este proceso tanto en 2D como en 3D.

![Rigging 2D Ejemplo](../images/Imagenes-rigging/tuto_cutout_walk.gif)

## Cómo se implementa el rigging en Godot

Godot incorpora la estructura de huesos mediante dos nodos específicos, según el tipo de proyecto:

- `Skeleton2D`
  - Pensado para proyectos en 2D.
  - Gestiona huesos planos que deforman sprites o mallas 2D.
  - Su funcionamiento requiere la creación y organización manual de nodos `Bone2D`, que actúan como los huesos individuales del esqueleto.
- `Skeleton3D`
  - Utilizado en escenas tridimensionales.
  - Organiza huesos con transformaciones en los tres ejes y controla cómo se deforma un modelo 3D.

Estos nodos son la base del rig dentro de Godot y permiten que el personaje pueda ser manipulado por las herramientas de animación del motor.

## Técnicas de Rigging 2D con Skeleton2D

Para el rigging 2D en Godot existen dos enfoques posibles.

1. **Cut-out (Piezas Sueltas)**
   - El personaje está formado por varios `.png` independientes (cabeza, torso, brazo…).
   - Cada imagen se asocia a un único `Bone2D`.
   - No hay deformación: el hueso rota/mueve la pieza completa.
   - Pros: simple, rápido y sin mallas.
2. **Deformación de Malla (`Polygon2D` / Mesh Warping)**
   - Se usa una sola imagen completa y se genera una malla de vértices.
   - Los huesos comparten el control de los vértices para doblar suavemente.
   - Pros: animación más orgánica.
   - Contras: configuración compleja.

## Cómo se arma un rig 2D en Godot

En este ejemplo práctico se utiliza la técnica Cut-out, debido a que es la opción más simple y directa para estructurar un esqueleto 2D sin utilizar mallas. Al terminar, el robot va a saludar con el brazo izquierdo.

1. **Crear la escena**

   En un proyecto nuevo o existente, creá una escena nueva (con el **+** de las pestañas, arriba a la izquierda) y, en el panel **Scene**, elegí **2D Scene** como raíz. Esto crea un nodo `Node2D`.

   ![Paso 3](../images/Imagenes-rigging/rigging1.png)

2. **Descarga e importación de assets**

   Antes de empezar, necesitamos los archivos del personaje oficial de Godot (GBot).
   1. Entrá a la documentación oficial: [Godot Cut-out Animation Tutorial](https://docs.godotengine.org/en/stable/tutorials/animation/cutout_animation.html).
   2. Buscá el enlace "Get your assets: cutout_animation_assets.zip" y descargá el archivo comprimido ([enlace directo](https://github.com/godotengine/godot-docs-project-starters/releases/download/latest-4.x/cutout_animation_assets.zip)).
   3. Descomprimí el archivo `.zip` en tu computadora.
   4. De la carpeta extraída, arrastrá al panel **FileSystem** de tu proyecto solo estas 6 imágenes: `gBot_arm_l.png`, `gBot_arm_r.png`, `gBot_body.png`, `gBot_complete.png`, `gBot_forearm_l.png` y `gBot_forearm_r.png`.

   ![Paso 4](../images/Imagenes-rigging/rigging2.png)

3. **Configurar la imagen de referencia**

   Usaremos la imagen completa del robot como una plantilla de fondo para calcar la posición de los huesos y las piezas.
   1. Desde el panel **FileSystem**, arrastrá la imagen `gBot_complete.png` directamente dentro del **Viewport** (la pantalla central de la vista 2D).
   2. Hacerla semitransparente: seleccioná el sprite `GBotComplete` en el panel **Scene** y, en el **Inspector**, buscá **CanvasItem → Visibility → Modulate** y hacé clic en el recuadro blanco que tiene al lado. Se abre una ventana con los selectores de color: buscá el canal **A** (Alpha) y cambiá su valor a `100` (o deslizá la barra a la mitad). Vas a ver cómo la imagen se vuelve transparente.
   3. Bloquear la imagen: con el sprite seleccionado, hacé clic en el ícono del candado 🔒 de la barra de herramientas superior (o presioná Ctrl + L). Así no lo vas a poder seleccionar ni mover por error mientras armás el esqueleto encima.
   4. Enviarla al fondo (Z Index): en el mismo **Inspector**, desplegá la sección **Ordering**, buscá **Z Index** y cambiá su valor de `0` a `-10`. Así la plantilla queda siempre de fondo y no tapa ninguna de las piezas que vamos a armar encima.

![Configurar Imagen Referencia](../images/Imagenes-rigging/config-imagen-referencia.gif)

4. **Crear la raíz del rig (`Skeleton2D`)**

   Seleccioná el nodo raíz, presioná Ctrl + A, buscá `Skeleton2D` y hacé clic en **Create**.

5. **Creación y ajuste de los huesos (`Bone2D`)**

   En el siguiente GIF vas a ver cómo se crean los huesos sobre la imagen de referencia. No te preocupes por los nombres todavía; primero los posicionamos y ajustamos su tamaño:
   1. Crear el torso: seleccioná `Skeleton2D`, presioná Ctrl + A y agregá un `Bone2D`. Con la herramienta **Mover (W)**, colocalo en el centro del pecho del robot.
   2. Crear las extremidades: agregá los demás huesos respetando la jerarquía natural (el hombro es hijo del torso, el antebrazo es hijo del hombro). Para que un hueso sea "hijo" de otro, primero hacé clic en el hueso padre para seleccionarlo y después presioná Ctrl + A para crear el nuevo hueso.
   3. Ajustar los antebrazos (Forearm): al crear los huesos del antebrazo, vas a notar que apuntan hacia un lado que no corresponde. Para solucionarlo:
      - Seleccioná el hueso del antebrazo.
      - En el **Inspector**, desactivá la opción **Auto Calculate Length**.
      - En **Length**, escribí un valor de `60` (esto estira el hueso).
      - Usá la herramienta **Rotar (E)** para girar el hueso hasta que quede alineado en la misma dirección que el antebrazo del robot de referencia.

   ![Paso 7](../images/Imagenes-rigging/rigging3.gif)

6. **Corrección de alertas y fijar la pose**

   Seleccioná el nodo `Skeleton2D`, hacé clic en el menú **Skeleton2D** de la barra superior del editor y elegí **Overwrite Rest Pose** para fijar la pose del esqueleto y quitar las alertas amarillas de los huesos.

   ![Paso 8](../images/Imagenes-rigging/rigging4.png)

7. **Renombrar los huesos**

   Hacé doble clic sobre cada nodo `Bone2D` en el panel **Scene** para cambiarle el nombre genérico por uno que identifique su parte del cuerpo. Guiate por estas imágenes para renombrar cada uno según su posición en la jerarquía.

   Antes:

   ![Paso 9](../images/Imagenes-rigging/rigging5.png)

   Después:

   ![Paso 9](../images/Imagenes-rigging/rigging6.png)

8. **Creación de los sprites**

   Seleccioná las 5 imágenes del robot en el panel **FileSystem** (body, arm_r, forearm_r, arm_l, forearm_l) y arrastralas juntas al **Viewport**, para que se creen automáticamente como nodos `Sprite2D` en tu escena. Godot les pone de nombre `GBotBody`, `GBotArmR`, `GBotForearmR`, `GBotArmL` y `GBotForearmL`.

9. **Acomodar las piezas sobre la referencia**

   Como los sprites aparecen desorganizados en el lugar donde los soltaste, usá la herramienta **Mover (W)** para acomodar cada imagen de manera que encaje exactamente con la plantilla de referencia (`GBotComplete`) que bloqueamos al inicio.

10. **Vincular los sprites a los huesos**

    En el panel **Scene**, seleccioná cada nodo `Sprite2D` que acabás de crear y arrastralo dentro de su respectivo nodo `Bone2D` (por ejemplo, `GBotBody` dentro del hueso `Body`). Cada imagen tiene que quedar como hija de su propio hueso para que se mueva con él.

![Paso 10](../images/Imagenes-rigging/rigging7.png)

**El problema del orden visual (Superposición)**

Al acomodar los sprites sobre los huesos, vas a notar un problema importante de superposición, como se ve en la imagen anterior: el torso del robot queda por encima del brazo derecho, tapando la articulación del hombro de forma incorrecta.

![Paso 12](../images/Imagenes-rigging/rigging8.png)

Aunque el brazo izquierdo parece verse bien por ahora, depender de la suerte es peligroso. Si no definimos un orden estricto, en cuanto empieces a rotar los antebrazos o a mover los huesos durante la animación, las piezas van a parpadear o a meterse de golpe por detrás del cuerpo, rompiendo el diseño del robot.

**Solución: Controlar el orden con Z Index**

Para controlar qué partes se dibujan por delante y cuáles por detrás, usamos la propiedad **Z Index** del **Inspector** (dentro de la sección **Ordering**).

Por defecto, Godot pone a todos los nodos en `0` y decide qué va al frente según el orden de la lista de la escena. Para evitar fallos y asegurar que el rig sea estable, organizamos el cuerpo en tres niveles fijos:

- Fondo (Z Index = -1): seleccioná el brazo y el antebrazo izquierdo (`GBotArmL` y `GBotForearmL`) y poneles `-1`. Así, sin importar cómo los rotes, siempre quedan detrás del torso.
- Centro (Z Index = 0): el torso (`GBotBody`) se queda con su valor por defecto en `0`, como base media del cuerpo.
- Frente (Z Index = 1): seleccioná el brazo derecho y su antebrazo (`GBotArmR` y `GBotForearmR`) y poneles `1`. Esto corrige el problema de la imagen: todo el brazo derecho se dibuja siempre por encima del torso.

11. **Probar el funcionamiento del rig**

    Para comprobar que los huesos y los sprites están bien conectados, hacemos una prueba de rotación:
    1. **Activar la rotación:** seleccioná la herramienta de **Rotación (E)** en la barra superior.
    2. **Probar el movimiento global:** hacé clic sobre el hueso `Body` y giralo. Vas a ver cómo todo el cuerpo y las extremidades se mueven juntos, ya que es la raíz del esqueleto.
    3. **Probar las articulaciones:** hacé clic en el hueso `Arm_R` (o `Arm_L`) y giralo. Tiene que rotar solo el brazo sobre el eje del hombro, arrastrando a su antebrazo, sin afectar al torso (el hueso `Body`).

![Paso 13](../images/Imagenes-rigging/rigging9.gif)

## Animar un saludo

Los huesos se animan igual que cualquier otro nodo: se guarda su **Rotation** en keyframes con un `AnimationPlayer`, como se vio en el [capítulo 15](../clase-15-animacion/animationplayer-keyframes.md).

1. **Ocultar la referencia**

   En el panel **Scene**, hacé clic en el ícono del ojo de `GBotComplete` para ocultarla. Si no, durante la animación se vería de fondo el robot con los brazos quietos. Guardá la escena como `res://gbot.tscn`.

2. **Agregar el `AnimationPlayer`**

   Seleccioná `Node2D`, presioná Ctrl + A y agregá un `AnimationPlayer`. Abajo se abre el panel **Animation**: hacé clic en **Animation → New** y nombrá la animación `saludo`. En el campo con el ícono del reloj, a la derecha del panel, cambiá la duración a `2.5` segundos.

   ![Crear AnimationPlayer](../images/Imagenes-rigging/crear-animationplayer.gif)

3. **Elegir la propiedad a animar**

   En un hueso se puede animar su posición, su rotación o su escala. Para saludar alcanza con girar los huesos, así que se anima su **Rotation**. El saludo se hace con el brazo izquierdo: los huesos `Arm_L` y `Forearm_L`.
   1. En el panel **Animation**, hacé clic en **+ Add Track** y elegí **Property Track**.
   2. Elegí el hueso `Arm_L` y confirmá con **OK**.
   3. Buscá y seleccioná la propiedad `rotation` y confirmá con **Open**.
   4. Repetí lo mismo con el hueso `Forearm_L`.

   En el panel **Animation** quedan dos pistas vacías, `Arm_L` y `Forearm_L`, cada una con su `rotation`. En el paso siguiente se cargan sus keyframes.

4. **Grabar el saludo**

   La tabla muestra cómo tiene que estar cada hueso en cada momento, con el valor de **Rotation** que se usó en este ejemplo.

   | Segundo | Hueso       | Pose                                               | **Rotation** |
   | ------- | ----------- | -------------------------------------------------- | ------------ |
   | `0.5`   | `Arm_L`     | Levantado hacia el costado, a la altura del hombro | `-90°`       |
   | `0.8`   | `Forearm_L` | Doblado hacia arriba                               | `-91.3°`     |
   | `1.1`   | `Forearm_L` | Casi estirado hacia el costado                     | `-31.9°`     |
   | `1.4`   | `Forearm_L` | Doblado hacia arriba otra vez                      | `-86.4°`     |
   | `1.8`   | `Arm_L`     | Bajando, a mitad de camino                         | `-60.3°`     |
   | `2.0`   | `Forearm_L` | Recto, alineado con el brazo                       | `5.2°`       |
   | `2.2`   | `Arm_L`     | Abajo                                              | `-15.8°`     |

   Para cada fila: mové el cursor azul al segundo indicado, seleccioná el hueso y giralo con la herramienta **Rotar (E)** (o escribí el valor en **Transform → Rotation** del **Inspector**). Recién después hacé clic en el ícono de la llave que está al lado de **Rotation**: la llave guarda el valor que tiene el hueso en ese momento.

   Los grados son los de este ejemplo. Si tus huesos quedaron dibujados un poco distinto, giralos hasta ver la pose que describe la tabla.

   No hace falta un keyframe en el segundo `0`: con el loop, después del segundo `2.2` el brazo vuelve a subir solo hasta la pose del segundo `0.5`.

   ![Crear Tracks](../images/Imagenes-rigging/tracks-animacion.png)

5. **Loop y Autoplay**

   Activá **Animation Looping** (ícono de dos flechas en círculo) para que el saludo se repita y **Autoplay on Load** para que arranque solo al iniciar la escena. Opcional: pasá las dos pistas a **Cubic** para que el movimiento sea más suave, como se explica en [Interpolación](../clase-15-animacion/practica-pelota-rebote.md#interpolación).

6. **Probar la animación**

   Primero probala en el editor con el botón Play del panel **Animation**. Después ejecutá la escena con F6 (**Run Current Scene**). Si el robot queda fuera de la ventana, mové el nodo `Skeleton2D` hasta que quede dentro del rectángulo azul del **Viewport**.

   ![Saludo](../images/Imagenes-rigging/saludo-rigging.gif)

## Créditos de Assets

- **GBot**, personaje de Andreas Esau, del tutorial oficial de Godot [Cutout animation](https://docs.godotengine.org/en/stable/tutorials/animation/cutout_animation.html) (`cutout_animation_assets.zip`). Archivos usados: `gBot_arm_l.png`, `gBot_arm_r.png`, `gBot_body.png`, `gBot_complete.png`, `gBot_forearm_l.png` y `gBot_forearm_r.png`.
