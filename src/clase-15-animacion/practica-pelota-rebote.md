# Práctica: Pelota que Rebota con Squash & Stretch

## Estructura de la Escena

Para poner en práctica `AnimationPlayer` y los Keyframes, crearemos una pelota que rebota infinitamente, aplicando Squash & Stretch sin escribir una sola línea de código.

Creá una nueva escena con la siguiente estructura:

```text
Ball (Area2D)
├── MeshInstance2D   → Mesh: SphereMesh (radio 10, altura 20)
├── CollisionShape2D → Shape: CircleShape2D (radio 10)
└── AnimationPlayer

```

![Arbol de Nodos Area2D](../images/Imagenes-Animacion/image32.png)

> **¿Por qué `Area2D`?** La pelota rebota por animación, no por físicas simuladas, así que no necesita un cuerpo físico.

## Preparar el Punto de Apoyo (Pivote)

El punto pivote es el centro de gravedad, rotación y escala de un objeto en el mundo digital. Es el "ancla" que le dice a Godot desde dónde se va a mover, girar o encoger el nodo. Por defecto, Godot coloca este punto en el centro de los objetos.

![Pivote en el centro (por defecto)](../images/img-claseAnimacion/07-pivote-nota.png)

**Ajuste exacto:** Seleccioná juntos los nodos hijos `MeshInstance2D` y `CollisionShape2D`. En el Inspector → `Transform → Position`, cambiá el valor de `Y` a `-10` (el mismo valor del radio, pero en negativo).

Al subirlos exactamente esa distancia, la base inferior de la pelota quedará apoyada justo encima de la cruz central del nodo raíz `Ball`.

![Pivote en la base de la pelota](../images/img-claseAnimacion/08-pivote-posicion-y.png)

**Beneficios:**

- La pelota queda apoyada justo sobre el suelo, sin quedar "enterrada" a la mitad.
- Los cambios de escala se calculan desde el suelo hacia arriba, así la pelota no flota ni se hunde al deformarse.

## Ubicar la Pelota en el Escenario

Guardá la escena como `res://ball.tscn` y arrastrala desde el `FileSystem` a la escena `Main`. En el Inspector, dejá su `Position` en `(0, 0)`: justo sobre el suelo.

> **¿Por qué `(0, 0)`?** La animación guarda posiciones exactas. Si la pelota está en otro lugar, al reproducirse salta a `(0, 0)`.

Los pasos siguientes se hacen en `ball.tscn`.

## Crear la Animación y los Keyframes de Posición

Abrí el panel inferior `Animation` seleccionando el nodo `AnimationPlayer`. Hacé clic en `Animation → New` y nombrala `bounce`. Cambiá la duración de la animación a `1.0` segundos.

### 1 — Añadir el Track de Posición

- En el panel inferior de la animación, hacé clic en `+ Add Track`.
- Seleccioná `Property Track`.
- Elegí el nodo `Ball (Area2D)` → `Ok`.
- Buscá y seleccioná la propiedad `position` → `Open`.

### 2 — Grabar los Keyframes de Posición

Para dar movimiento, registraremos la posición de la pelota en tres momentos clave del tiempo:

| Segundo | Acción                       | Valor Y |
| ------- | ---------------------------- | ------- |
| `0.0`   | Posición base sobre el suelo | `0`     |
| `0.5`   | Altura máxima del rebote     | `-50`   |
| `1.0`   | Retorno al suelo             | `0`     |

Para cada fila: mové el cursor azul de la línea de tiempo al segundo indicado, cambiá `Transform → Position → y` en el Inspector y hacé clic en el ícono de la llave que está al lado. Cada clic crea un Keyframe. En 2D, los valores negativos en Y hacen que el objeto suba.

### 3 — Activar el Loop y Autoplay

- **Loop:** Hacé clic en el botón de Animation Looping (ícono de dos flechas en círculo) para que la animación se repita infinitamente.
- **Autoplay:** Hacé clic en el botón Autoplay on Load para que la animación se ejecute automáticamente al iniciar el juego.

> **Nota:** Si tenés dudas con alguno de los pasos anteriores, en el siguiente GIF podés ver en tiempo real cómo se crean los tracks, se posicionan los keyframes en la línea de tiempo y se activa el bucle.

![Guía visual animada de creación de la animación](../images/img-claseAnimacion/11-guia-visual-animacion.gif)

---

![Demo pelota rígida sin Squash & Stretch](../images/img-claseAnimacion/12-demo-pelota-rigida.gif)

> Como podés observar, la pelota sube y baja de forma infinita, pero el movimiento se siente completamente robótico, rígido y falso. A continuación, romperemos esta rigidez modificando la escala de la pelota para aplicar el principio de Squash & Stretch.

## Controlando la Deformación: el Track de Escala

Crearemos una segunda pista para controlar la propiedad `scale` de la pelota (`Ball`).

### 1 — Añadir el Track de Escala

- `+ Add Track` → `Property Track`.
- Elegí el nodo `Ball` → `Ok`.
- Seleccioná la propiedad `scale` → `Open`.

Ahora verás dos pistas paralelas en tu línea de tiempo: `position` y `scale`.

### 2 — Grabar la Deformación

Para simular que la pelota es de goma, cambiaremos su tamaño en momentos clave. La propiedad `Transform → Scale` viene por defecto en `(1, 1)`.

| Segundo | Momento                                               | Scale (x, y) |
| ------- | ----------------------------------------------------- | ------------ |
| `0.0`   | Impacto en el suelo: se aplasta (**Squash**)          | `(1.4, 0.6)` |
| `0.1`   | Impulso de subida: se estira (**Stretch**)            | `(0.7, 1.3)` |
| `0.5`   | Punto más alto: recupera su forma                     | `(1.0, 1.0)` |
| `0.9`   | Cae a máxima velocidad: se estira (**Stretch**)       | `(0.7, 1.3)` |
| `1.0`   | Fin del ciclo: aplastada, para conectar con el inicio | `(1.4, 0.6)` |

Para cada fila: mové el cursor azul al segundo indicado, cambiá `Scale` en el Inspector y hacé clic en la llave.

![Demo pelota con Squash & Stretch aplicado](../images/img-claseAnimacion/13-demo-pelota-squash.gif)

> Ahora la pelota no solo sube y baja, sino que se deforma al tocar el suelo. Sin embargo, notarás que los cambios de forma y de posición todavía ocurren de golpe, de manera muy mecánica, porque la velocidad de transición sigue siendo recta. Para mejorarlo, se debe modificar la Interpolación del track y el Easing.

## ¿Qué es el Easing?

El Easing define la forma en que cambia la velocidad de una animación entre el valor inicial y el valor final de un Keyframe. Su objetivo es controlar si la animación acelera, desacelera o combina ambos comportamientos, permitiendo que los movimientos se sientan más naturales.

**Tipos de Easing** (seleccionables en el Inspector al hacer clic en un Keyframe):

| Tipo            | Comportamiento                                                                 |
| --------------- | ------------------------------------------------------------------------------ |
| **Linear**      | Velocidad fija y constante. Movimiento mecánico y robótico.                    |
| **Ease In**     | Comienza lentamente y acelera progresivamente.                                 |
| **Ease Out**    | Inicia rápidamente y reduce velocidad al acercarse al destino.                 |
| **Zero**        | Mantiene el valor inicial casi todo el trayecto y cambia bruscamente al final. |
| **Ease In-Out** | Inicia lento, acelera en la mitad y vuelve a frenar al final.                  |
| **Ease Out-In** | Arranca rápido, frena en la mitad y vuelve a acelerar al final.                |

## Interpolación

La interpolación es el proceso matemático mediante el cual Godot calcula automáticamente los valores intermedios entre dos Keyframes consecutivos. Su función principal es determinar cómo ocurre la transición entre un estado inicial y uno final.

Por defecto, la interpolación es **Linear**: el objeto calcula el trayecto en línea recta y se desplaza a una velocidad fija y constante de principio a fin, generando un efecto mecánico o robótico. Para lograr movimientos elásticos, orgánicos o que imiten las leyes de la física (como la aceleración por gravedad), es necesario modificar el modo en que el motor procesa dichos fotogramas intermedios.

Si mirás al final de cada pista, en el extremo derecho, verás una serie de pequeños botones. El segundo botón representa el modo de interpolación actual. Al hacer clic sobre él, se desplegará un menú, permitiéndote elegir entre tres opciones principales:

- **Nearest (más cercano):** No genera valores intermedios. El objeto se teletransporta instantáneamente al llegar al siguiente Keyframe.
- **Linear (lineal):** Movimiento constante, rígido y uniforme.
- **Cubic (cúbico):** Transforma la trayectoria recta en una curva matemática suave. Es el modo obligatorio que utilizaremos para poder aplicar efectos de aceleración y desaceleración.

![Menú de tipos de interpolación](../images/img-claseAnimacion/14-tipos-interpolacion-menu.png)

> Dos animaciones con los mismos Keyframes pueden verse completamente diferentes dependiendo del tipo de interpolación. El **Easing** controla la velocidad en el Inspector; el **Modo de Interpolación** define la forma matemática en que se calcula el trayecto.

## Suavizando el Rebote para Lograr Fluidez

Vamos a transformar por completo nuestra pelota rígida aplicando de forma combinada los conceptos que acabamos de aprender:

1. **Cambiar el modo del Track:** En tu panel de animación inferior, andá al track de `position` y al track de `scale`. Hacé clic sobre el ícono de la línea amarilla (Linear) de cada uno y cambialo al ícono de la curva azul (Cubic), tal como se muestra en la imagen anterior. Con esto le permitimos a Godot calcular trayectorias curvas mucho más suaves.
2. **Selección múltiple:** Mantené presionado el botón izquierdo del mouse y arrastrá el cursor para seleccionar todos los Keyframes de la línea de tiempo al mismo tiempo (tanto los rombos de la pista de position como los de scale). Verás que todos cambian de color y se iluminan con un borde indicador.
3. **Aplicar el Easing:** Con todos los fotogramas clave seleccionados, mirá el panel del Inspector a la derecha de la pantalla. Localizá la propiedad `Easing` (que mostrará una línea diagonal por defecto), hacé clic derecho sobre ella y seleccioná la opción `Ease In-Out`.

![Demo rebote con Easing e interpolación Cubic aplicados](../images/img-claseAnimacion/15-demo-rebote-easing.gif)

> Dale al botón de Play nuevamente. La pelota parece flotar en el aire antes de caer, y el aplastamiento contra el suelo se vuelve elástico y natural.
