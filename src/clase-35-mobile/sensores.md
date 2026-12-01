# Sensores

## Sensores del teléfono

Los celulares tienen sensores que miden cómo se mueve el dispositivo. Godot puede leer dos de ellos como si fueran un control más:

| Sensor           | Qué mide                                                                         | Función en Godot            | Para qué sirve                                         |
| ---------------- | -------------------------------------------------------------------------------- | --------------------------- | ------------------------------------------------------ |
| **Acelerómetro** | La aceleración del teléfono, en m/s². Incluye la gravedad                        | `Input.get_accelerometer()` | Detectar sacudidas o movimientos bruscos               |
| **Giroscopio**   | La velocidad con la que gira el teléfono sobre cada eje, en radianes por segundo | `Input.get_gyroscope()`     | Controlar una inclinación o una rotación con precisión |

Los dos devuelven un `Vector3`, con un valor por cada eje del teléfono:

- `x`: el eje que va de izquierda a derecha de la pantalla;
- `y`: el eje que va de abajo hacia arriba de la pantalla;
- `z`: el eje que sale de la pantalla hacia la persona.

![Ejes del teléfono](../images/Imagenes-Mobile/sensores-ejes.png)

> **Importante:** las computadoras normalmente no tienen estos sensores. En la PC, las dos funciones devuelven `(0, 0, 0)`, así que para probarlos hay que usar un celular.

### Acelerómetro

Con el teléfono quieto, el acelerómetro no marca cero: marca la gravedad, unos 9.8 m/s² en el eje que apunta hacia arriba. Al sacudirlo, el valor sube mucho más.

Por eso, para detectar una sacudida en cualquier posición del teléfono, alcanza con mirar el largo del vector, `Input.get_accelerometer().length()`. Si supera un valor bastante mayor que 9.8, por ejemplo 20, hubo una sacudida.

![Acelerómetro](../images/Imagenes-Mobile/sensor-acelerometro.gif)

**Buenas prácticas:**

- Usar un umbral alto, para que un movimiento normal no cuente como sacudida.
- Agregar un tiempo de espera (cooldown), para que una misma sacudida no dispare la acción varias veces.
- Probar el umbral en un teléfono real.

### Giroscopio

El giroscopio no dice en qué posición está el teléfono, sino **qué tan rápido está girando**. Si el teléfono está quieto, marca cero aunque esté inclinado.

![Giroscopio](../images/Imagenes-Mobile/sensor-giroscopio.gif)

Para saber cuánto giró, se suma la velocidad de giro frame a frame, multiplicada por `delta`. El proyecto lo usa así: lo que gira el teléfono se suma a la inclinación de la plataforma.

**Pasos para controlar una inclinación:**

1. Leer `gyro.x` y `gyro.y`.
2. Ignorar los valores muy chicos (zona muerta), que son ruido del sensor.
3. Sumarlos a la inclinación objetivo, multiplicados por `delta`.
4. Limitar la inclinación y girar hacia ella de a poco.

### Acelerómetro o giroscopio

|                  | Acelerómetro                              | Giroscopio                     |
| ---------------- | ----------------------------------------- | ------------------------------ |
| **Mide**         | Aceleración lineal y gravedad             | Velocidad de rotación          |
| **Útil para**    | Sacudidas, golpes, orientación aproximada | Inclinar o girar con precisión |
| **Quieto marca** | La gravedad (≈ 9.8)                       | Cero                           |

Muchos juegos combinan los dos para obtener una orientación estable. En este proyecto se usan por separado: el giroscopio para inclinar y el acelerómetro para saltar.

## Activar los sensores

En Godot 4.8, los sensores vienen **apagados**. Mientras estén apagados, las funciones devuelven `(0, 0, 0)` también en el celular. Se activan en **Project → Project Settings → Input Devices → Sensors**:

- **Enable Accelerometer**
- **Enable Gyroscope**

En el proyecto se activan en el primer paso. También hay opciones para la gravedad y el magnetómetro, pero el juego no las usa.
