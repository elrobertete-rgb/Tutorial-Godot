# Audio Procedural

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Generar sonido matemáticamente con `AudioStreamGenerator`.
> - Construir un osciloscopio interactivo paso a paso.
> - Escribir el script `oscilloscope.gd`.
>
> **Requisitos previos:** haber visto [Audio](../clase-23-audio/audio.md) y [Expresiones Lambda](../clase-27-lambda/lambda.md), y manejar GDScript con soltura (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)).

En este capítulo vas a generar sonido con matemática, sin archivos `.wav`, y a construir un osciloscopio interactivo: una pantalla que dibuja la onda mientras suena. Se usan el recurso `AudioStreamGenerator`, las cuatro formas de onda básicas y un nodo `Line2D` para el dibujo.

## ¿Qué es el Audio Procedural?

**Audio tradicional (pregrabado).** Se graba el sonido en un estudio, se guarda como archivo digital (`.wav`, `.mp3`, `.ogg`) y el motor simplemente lee ese archivo y lo envía al hardware. _El software no sabe nada sobre el sonido: solo transmite bytes de un archivo al driver._

**Audio procedural (generado).** El software calcula la amplitud de cada muestra de audio en tiempo real usando funciones matemáticas. No existe ningún archivo de audio en disco. _Cada valor que llega al hardware fue calculado por código una fracción de segundo antes._

**Definición clave:** el audio procedural es la técnica de sintetizar (crear) sonido mediante algoritmos matemáticos en tiempo de ejecución, sin depender de datos de audio pregrabados. La palabra "procedural" significa: generado por un procedimiento (código) en vez de almacenado en datos fijos.

## ¿Por qué usar Audio Procedural?

- **Cero espacio en disco:** no hay archivos de audio. El sonido pesa 0 bytes. Ideal para juegos pequeños o distribuidos por red.
- **Variación infinita:** se puede cambiar la frecuencia, el timbre o el ritmo en tiempo real según el estado del juego. Con archivos estáticos eso no es posible.
- **Control total:** control milimétrico sobre cada muestra de audio. Síntesis avanzada: FM, AM, filtros, todo desde código.

**Ejemplos en videojuegos reales:**

- sfxr / bfxr: generador de efectos 8-bit puro procedural.
- No Man's Sky: música ambiental adaptativa por síntesis.
- Spore: sonidos de criaturas generados según su forma.
- Demoscene: música compleja en programas de 4 KB.

**Cuándo NO usarlo:**

- Música orquestada grabada → usar `.ogg`.
- Voces de actores → siempre pregrabadas.
- Efectos muy complejos que requieren samples reales.

El audio procedural es una herramienta distinta, no mejor ni peor que el audio tradicional.

## El Sonido Digital: Samples y Sample Rate

**Sonido físico vs. digital:** el sonido físico es una onda continua de presión en el aire. Una computadora solo puede representar números discretos. La solución es tomar "fotografías" de la onda a intervalos regulares. Cada fotografía se llama **muestra** (sample).

| Término          | Significado                                                            |
| ---------------- | ---------------------------------------------------------------------- |
| Sample (Muestra) | Un valor numérico que representa la amplitud de la onda en un instante |
| Sample Rate      | Cuántas muestras se toman por segundo (expresado en Hz)                |
| 22050 Hz         | 22.050 muestras por segundo → mitad del estándar CD de audio           |
| 44100 Hz         | 44.100 muestras por segundo → estándar CD de audio profesional         |
| Frame estéreo    | Un par de samples: (canal izquierdo, canal derecho)                    |

**Teorema de Nyquist:** `frecuencia_max = sample_rate / 2`. Para representar un sonido de frecuencia f, el sample rate debe ser al menos 2 × f. A 22050 Hz podemos reproducir hasta 11025 Hz, más que suficiente para el objetivo educativo.

En nuestro proyecto usamos 22050 Hz (la mitad del estándar) para reducir a la mitad el trabajo de GDScript, sin perder calidad para los fines educativos.

## Ondas: Frecuencia, Amplitud y Timbre

- **Frecuencia (Hz):** cuántos ciclos completa la onda por segundo. Determina el **tono** (grave o agudo). La nota La4 (A4) del estándar musical es 440 Hz.
- **Amplitud (0.0 – 1.0):** el "tamaño" de la onda. Determina el **volumen**: `0.0` es silencio total y `1.0` es el máximo (puede saturar).
- **Timbre (color sonoro):** la **forma** de la onda. Dos sonidos con la misma frecuencia y amplitud pueden sonar completamente distinto si su forma es diferente, como una guitarra y un piano tocando la misma nota a 440 Hz.

| Nota musical               | Frecuencia (Hz) |
| -------------------------- | --------------- |
| Do4 (C4)                   | 261.6 Hz        |
| Mi4 (E4)                   | 329.6 Hz        |
| La4 (A4) ← ESTÁNDAR        | 440.0 Hz        |
| Do5 (C5)                   | 523.3 Hz        |
| La5 (A5) ← octava superior | 880.0 Hz        |

**Relación de octavas:** duplicar la frecuencia sube una octava. La4 = 440 Hz → La5 = 880 Hz.

En nuestro osciloscopio, mover el slider de 440 a 880 Hz hace que la onda dibujada se vea el doble de comprimida y que el tono suba una octava.

## Las 4 Formas de Onda Fundamentales

Toda síntesis de sonido básica parte de estas cuatro formas. Cada una tiene una fórmula matemática diferente que produce un timbre distinto.

![4 Formas de onda](../images/imagens-AudioProcedural/ondas_fundamentales.png)

| Onda       | Fórmula                                | Timbre                       | Armónicos                           |
| ---------- | -------------------------------------- | ---------------------------- | ----------------------------------- |
| Senoidal   | `sin(p * TAU)`                         | Suave, pura, "electrónica"   | Solo la fundamental (sin armónicos) |
| Cuadrada   | `1.0 if sin(p * TAU) >= 0.0 else -1.0` | Dura, nasal, retro 8-bit     | Impares (1°, 3°, 5°...)             |
| Triangular | `(2.0 / PI) * asin(sin(p * TAU))`      | Suave pero con presencia     | Impares, atenuados                  |
| Sierra     | `2.0 * fmod(p, 1.0) - 1.0`             | Brillante, áspera, sintética | Pares e impares (más rica)          |

En las fórmulas, `p` es la fase (ver la sección siguiente).

**Armónicos:** cuando una cuerda vibra a 440 Hz, también produce vibraciones más débiles a 880 Hz (2°), 1320 Hz (3°), etc. Las distintas mezclas de armónicos crean los distintos timbres.

## La Fase: El Contador del Ciclo

La **fase** es la variable más importante en la síntesis de audio procedural. Va de 0.0 a 1.0 y representa qué tan avanzados estamos en el ciclo actual de la onda.

`fase_nueva = fmod(fase_anterior + (frecuencia / sample_rate), 1.0)`

_Esta línea se ejecuta una vez por cada sample generado (22.050 veces por segundo)._

La siguiente tabla muestra cómo avanza la fase para una onda de 2 Hz (un ciclo cada 11025 muestras), elegida para que los números sean redondos:

| Sample # | fase      | sin(fase × TAU) | Output × amplitud 0.5  |
| -------- | --------- | --------------- | ---------------------- |
| 0        | 0.000     | 0.000           | 0.000                  |
| 2756     | 0.250     | 1.000           | +0.500 (pico máximo)   |
| 5512     | 0.500     | 0.000           | 0.000 (cruce por cero) |
| 8268     | 0.750     | -1.000          | -0.500 (pico mínimo)   |
| 11025    | 1.000→0.0 | 0.000           | 0.000 (ciclo completo) |

**¿Por qué dividimos Hz / sample_rate?** Queremos 440 Hz y tenemos 22050 samples por segundo, así que necesitamos 440 ciclos en esos 22050 pasos: `440 / 22050 ≈ 0.01995` por sample. En 22050 samples: 22050 × 0.01995 ≈ 440 ciclos ✓

**¿Por qué fmod con 1.0?** `fmod(x, 1.0)` devuelve la parte decimal de x. Cuando la fase llega a 1.0, vuelve a 0.0. Esto hace que la onda se repita cíclicamente de forma continua, sin saltos.

## Buffer de Audio y Latencia

El hardware de audio no pide samples uno a uno. El sistema operativo usa un **buffer intermedio**: un bloque de memoria que actúa como "stock" de samples, donde el software deposita datos con anticipación. El hardware consume del buffer continuamente y el software debe rellenarlo antes de que se vacíe.

| Tamaño del buffer            | Latencia          | Riesgo de underrun                     |
| ---------------------------- | ----------------- | -------------------------------------- |
| 0.05 s (50 ms)               | Muy baja          | ALTO - el software tiene poco tiempo   |
| 0.1 s (100 ms) ← USAMOS ESTE | Media - aceptable | BAJO - margen suficiente para GDScript |
| 0.5 s (500 ms)               | Alta - se nota    | Muy bajo                               |

**Buffer underrun:** si el software no rellena el buffer a tiempo, el driver de audio se queda sin datos. El resultado son chasquidos, silencio temporal o ruido estático. Es el enemigo número 1 del audio procedural.

## Limitaciones de GDScript en DSP

**El cuello de botella:** GDScript es un lenguaje de alto nivel que corre sobre una máquina virtual. Funciones como `sin()`, `asin()` y `fmod()` son mucho más lentas que en C++ o Rust. Al llamarlas 22050 veces por segundo, el costo se vuelve significativo. Por eso la documentación de Godot recomienda usar `AudioStreamGenerator` desde C# o GDExtension, y, si se usa desde GDScript, bajar el sample rate a 11025 o 22050 Hz.

**Por qué GDScript es lento aquí:**

- No se compila a código nativo de la máquina.
- Cada llamada a `sin()` tiene el costo extra de llamar a una función.
- Todo corre en el hilo principal, junto al juego.
- 22050 Hz a 60 fps = ~368 samples por frame.

**Mitigaciones usadas en este proyecto:**

- 22050 Hz en vez de 44100 → mitad de trabajo.
- `buffer_length = 0.1` s → margen suficiente.
- `_get_sample()` simple → sin lógica extra.

**Soluciones avanzadas (fuera del alcance de este proyecto):**

- **Thread separado:** mover `_fill_audio_buffer()` a un hilo dedicado con `Thread.new()`.
- **GDExtension en C++:** implementar el DSP en código nativo llamado desde Godot.
- **Wavetable:** pre-calcular la onda una vez como array y leerla, evitando `sin()` en tiempo real.

## AudioStreamGenerator en Godot 4

Godot 4 incluye la clase `AudioStreamGenerator` específicamente para audio procedural. Es el puente entre nuestro código GDScript y el driver de audio del sistema operativo.

**Arquitectura:** `AudioStreamGenerator` (configuración) → `AudioStreamPlayer` (nodo) → `AudioStreamGeneratorPlayback` (escritura).

**Orden crítico:**

1. Crear el `AudioStreamGenerator` y configurar `mix_rate` y `buffer_length`.
2. Asignar el stream al `AudioStreamPlayer`.
3. Llamar a `audio_player.play()`.
4. Obtener el playback con `get_stream_playback()`. Si se llama a `get_stream_playback()` antes de `play()`, devuelve `null`.

| Clase / Método / Propiedad        | Descripción                                                                                               |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `AudioStreamGenerator`            | Recurso que define el stream. Se crea con `.new()`. Tiene `mix_rate` y `buffer_length`.                   |
| `stream.mix_rate`                 | Muestras por segundo que el buffer espera recibir. Debe coincidir con la constante `MIX_RATE` del script. |
| `stream.buffer_length`            | Tamaño del buffer en segundos. Controla latencia vs. estabilidad.                                         |
| `AudioStreamPlayer`               | Nodo de escena. Se le asigna el stream y se llama a `.play()` para activarlo.                             |
| `AudioStreamGeneratorPlayback`    | Objeto obtenido con `get_stream_playback()` DESPUÉS de `play()`. Es la puerta al buffer.                  |
| `playback.get_frames_available()` | Devuelve cuántos frames estéreo vacíos hay en el buffer en este momento.                                  |
| `playback.push_frame(Vector2)`    | Inserta 1 frame estéreo. X = canal izquierdo, Y = canal derecho. Rango: [-1.0, 1.0].                      |
