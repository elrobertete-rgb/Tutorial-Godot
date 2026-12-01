# RayCast2D

Un **RayCast2D** es un nodo que lanza un rayo invisible desde su posición hacia un punto, y avisa si ese rayo toca algún objeto. Sirve para "mirar" en una dirección sin tener que chocar. Algunos usos comunes:

- Detectar una pared adelante: el enemigo la ve y da la vuelta.
- Verificar si hay suelo adelante, para que un personaje no se caiga de una plataforma.
- Comprobar si un enemigo tiene línea de visión hacia el jugador.
- Disparos instantáneos, como un láser que impacta en el primer objeto que toca.

## Uso en el Juego: Enemigo que Patrulla

El enemigo camina de un lado a otro y da la vuelta al llegar a una pared. Para eso tiene dos `RayCast2D` como hijos, uno mirando a cada lado:

![RayCast Nodos](../images/imagenes-layers-colisiones-rendering/image4.png)

En el Inspector de cada RayCast configurá:

- **Target Position:** hacia dónde apunta el rayo, medido desde el propio nodo. Por defecto es `(0, 50)`, o sea hacia abajo. Para el enemigo, el izquierdo apunta con una `x` negativa (por ejemplo `(-40, 0)`) y el derecho con una positiva (`(40, 0)`).
- **Collision Mask:** qué capas detecta el rayo, con la misma lógica de Layer y Mask de este capítulo. Tiene que incluir la capa de las paredes; si no, el rayo nunca va a detectar nada.

![RayCast2D](../images/imagenes-layers-colisiones-rendering/RayCast.gif)

_En el GIF se ven los rayos y las formas de colisión porque está activado **Debug → Visible Collision Shapes**, en el menú superior del editor. Activalo antes de ejecutar el juego para verlos vos también; sin esa opción, los rayos son invisibles._

En el script, el enemigo revisa en cada frame solo el rayo del lado hacia el que avanza:

```gdscript
if direction == -1 and ray_left.is_colliding():
    direction = 1
elif direction == 1 and ray_right.is_colliding():
    direction = -1
```

- **`direction`:** hacia dónde camina el enemigo: `-1` a la izquierda y `1` a la derecha.
- **`is_colliding()`:** devuelve `true` si el rayo está tocando algo. Cuando el rayo de adelante detecta una pared, el enemigo invierte `direction` y sigue patrullando para el otro lado.

El script completo, que además da vuelta el sprite con `flip_h`, lo vimos en [Scripts de moneda y enemigo](../clase-12-layers-rendering/scripts-moneda-enemigo.md), en el capítulo anterior.
