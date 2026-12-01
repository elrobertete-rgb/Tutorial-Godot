# Physics Material (Material físico)

El **Physics Material** es un recurso que define las propiedades físicas de la superficie de un cuerpo: cuánto rebota y cuánto roza con otros cuerpos. A diferencia de la práctica anterior, acá no hace falta código: el motor de física de Godot calcula el rebote y la fricción a partir de estos valores.

Solo lo tienen los nodos `RigidBody2D` y `StaticBody2D` (y `AnimatableBody2D`, que hereda de `StaticBody2D`), en la propiedad **Physics Material**. Un `CharacterBody2D` no lo tiene, porque su movimiento se programa a mano.

## Propiedades principales

**Friction y Rough:**

- **Friction:** controla la resistencia al movimiento cuando el cuerpo roza con otra superficie. Va de `0` (sin fricción, como hielo) a `1` (máxima fricción).
- **Rough:** cuando dos cuerpos chocan, Godot usa por defecto la fricción **más baja** de los dos. Si un cuerpo tiene **Rough** activado, se usa la fricción de ese cuerpo, aunque sea la más alta.

**Bounce y Absorbent:**

- **Bounce:** define qué tan elástico es el cuerpo al chocar. Va de `0` (no rebota) a `1` (rebote completo). Cuando dos cuerpos chocan, sus valores de **Bounce** se suman.
- **Absorbent:** si está activado, el **Bounce** de este cuerpo se **resta** en lugar de sumarse. Sirve para que un cuerpo amortigüe el rebote.

## Preparar la práctica

**1. La pelota.** Creá una escena nueva con raíz `RigidBody2D` y llamala `Pelota`. Un `RigidBody2D` cae por la gravedad y reacciona a los choques él solo.

![Pyshics](../images/Imagenes-MaterialesFisicos/image59.png)

![Pyshics](../images/Imagenes-MaterialesFisicos/image60.png)

Agregale un `Sprite2D` con `ball_blue_large.png` (ver [Descargar la pelota](materiales-fisicos.md#descargar-la-pelota)) y un `CollisionShape2D` con un `CircleShape2D` de **Radius** `32`. Guardala como `Scenes/pelota.tscn`.

![Pyshics](../images/Imagenes-MaterialesFisicos/image61.png)

**2. El piso.** Creá la escena `Game` con raíz `StaticBody2D`, que hace de piso. Agregale un `CollisionShape2D` con un `RectangleShape2D` ancho y bajo, en la parte inferior de la ventana.

![Pyshics](../images/Imagenes-MaterialesFisicos/image62.png)

**3. Juntarlos.** Arrastrá `pelota.tscn` sobre el nodo `Game` y ubicá la pelota arriba del piso.

![Pyshics](../images/Imagenes-MaterialesFisicos/image63.png)

Al ejecutar, la pelota cae y se queda quieta sobre el piso. Es correcto: todavía no tiene ninguna propiedad de rebote.

![Pyshics](../images/Imagenes-MaterialesFisicos/image64.jpeg)

## Aplicar Bounce y Absorbent

**1. Crear el material.** Seleccioná la pelota y, en el **Inspector**, abrí la lista de **Physics Material** y elegí **Nuevo PhysicsMaterial**. Hacé clic sobre él para ver sus propiedades.

![Pyshics](../images/Imagenes-MaterialesFisicos/image65.png)

![Pyshics](../images/Imagenes-MaterialesFisicos/image66.png)

**2. Hacer rebotar la pelota.** Subí el **Bounce** de la pelota y ejecutá: la pelota rebota.

![Pyshics](../images/Imagenes-MaterialesFisicos/image67.jpeg)

Si le das también un **Physics Material** con **Bounce** al piso, los dos valores se suman y la pelota rebota más alto.

![Pyshics](../images/Imagenes-MaterialesFisicos/image68.jpeg)

**3. Amortiguar con Absorbent.** Al cuerpo que tiene **Absorbent** activado, su **Bounce** se le resta al del otro. Por eso:

- El cuerpo con **Absorbent** tiene que tener un **Bounce** menor que el del otro cuerpo. Por ejemplo, si la pelota tiene **Absorbent**, su **Bounce** tiene que ser menor que el del piso.
- Si los dos valores de **Bounce** son iguales, la pelota no rebota, porque el resultado es cero.
- Si los dos cuerpos tienen **Absorbent** activado, la pelota no rebota.

En este ejemplo, el piso tiene **Bounce** `0.8`:

![Pyshics](../images/Imagenes-MaterialesFisicos/image69.png)

Y la pelota, **Bounce** `0.2` con **Absorbent** activado:

![Pyshics](../images/Imagenes-MaterialesFisicos/image70.png)

El rebote resultante es 0.8 - 0.2 = 0.6, así que la pelota rebota con menos fuerza que antes.

![Pyshics](../images/Imagenes-MaterialesFisicos/image71.jpeg)

**4. Opcional: darle color al piso.** Agregale al piso un `ColorRect` del mismo tamaño que su forma de colisión.

![Pyshics](../images/Imagenes-MaterialesFisicos/image72.png)

![Pyshics](../images/Imagenes-MaterialesFisicos/image73.png)

![Pyshics](../images/Imagenes-MaterialesFisicos/image74.jpeg)

## Aplicar Friction y Rough

**1. Un segundo piso.** Creá otra escena con raíz `StaticBody2D` llamada `PisoRugoso`, con un `ColorRect` y un `CollisionShape2D`, y guardala como `Scenes/piso_rugoso.tscn`. Agregala a `Game` junto al primer piso.

![Pyshics](../images/Imagenes-MaterialesFisicos/image75.png)

![Pyshics](../images/Imagenes-MaterialesFisicos/image76.png)

**2. Valores de fricción.**

- La pelota: **Friction** `0.5`.

  ![Pyshics](../images/Imagenes-MaterialesFisicos/image77.png)

- El piso: **Friction** `0.1`. Como Godot usa la fricción más baja de los dos, sobre este piso la fricción es 0.1 y la pelota se desliza rápido.

  ![Pyshics](../images/Imagenes-MaterialesFisicos/image78.png)

- El piso rugoso: **Friction** `0.9` con **Rough** activado. Como tiene **Rough**, Godot usa su fricción (0.9), y la pelota frena al tocarlo.

  ![Pyshics](../images/Imagenes-MaterialesFisicos/image79.png)

**3. Darle velocidad a la pelota.** Para que la pelota se deslice, en el **Inspector** de la pelota abrí **Linear** y poné **Velocity** en `x = 400`.

![Pyshics](../images/Imagenes-MaterialesFisicos/image80.png)

**4. Probar.** Ejecutá el proyecto:

![Pyshics](../images/Imagenes-MaterialesFisicos/bounce-absorment.gif)

- Sobre el piso azul, la pelota se desliza rápido.
- Al tocar el piso rojo, empieza a frenar.
