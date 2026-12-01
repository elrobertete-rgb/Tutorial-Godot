# Bus de audio, Efectos sonoros y Atenuación en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Comprender el Audio Bus Layout, la jerarquía y el enrutamiento de señales.
> - Aplicar efectos sonoros sobre buses.
> - Configurar la atenuación del sonido.
>
> **Requisitos previos:** haber visto [Audio](../clase-23-audio/audio.md).

## El Audio Bus Layout: Jerarquía y Enrutamiento de Señales

- **Definición**: Es el panel de control central donde manejamos y mezclamos todos los sonidos del juego en tiempo real.
- **El Canal Máster**: Es la vía principal y obligatoria. Absolutamente todos los sonidos del juego pasan por acá antes de salir a los parlantes o auriculares.
- **Sub-Buses de Aislamiento**: Son canales independientes que creamos para agrupar sonidos por categorías (por ejemplo, un canal para la Música, otro para los Efectos de Sonido/SFX y otro para los Diálogos). Esto nos permite, por ejemplo, bajarle el volumen a la música desde las opciones sin apagar los efectos de los disparos o pasos.

![Audio Bus Diagrama](../images/Imagenes-BusAudio/image16.png)

## Componentes de Reproducción: AudioStreamPlayer

- **El Nodo Base (AudioStreamPlayer)**: Es el componente básico para reproducir sonidos planos o globales, como la música de fondo o los clics de los menús. No importa dónde esté el personaje, este sonido se escucha siempre igual.
- **Cargar el Archivo (Stream)**: Dentro de este nodo guardamos nuestro archivo de audio digital (formatos como .wav, .ogg o .mp3) y lo hacemos sonar en el momento exacto usando la función .play() en el código.
- **Asignación del Bus**: Es la propiedad donde elegimos a qué canal de nuestra mezcladora queremos mandar ese sonido (por ejemplo, configuramos la música para que viaje directo al bus de Música).

## Procesamiento de Señales: Efectos en los Buses

A cada bus le podemos agregar efectos que modifican el sonido en tiempo real. Se agregan con **Add Effect**, en la pestaña **Audio**, y el sonido pasa por ellos en orden, de arriba hacia abajo. Cada efecto tiene una casilla para apagarlo sin borrarlo.

Estos son los efectos principales. La propiedad en negrita es la que más se usa de cada uno y se cambia desde el Inspector al hacer clic sobre el efecto.

| Efecto | Qué hace | Ejemplo en un juego |
| --- | --- | --- |
| `LowPassFilter` | Corta los agudos y deja pasar los graves, a partir de **Cutoff Hz**. | Sonido bajo el agua, detrás de una pared o lejano |
| `HighPassFilter` | Corta los graves y deja pasar los agudos. | Sonido "fino", sin cuerpo |
| `BandPassFilter` | Deja pasar solo una franja de frecuencias alrededor del corte. | Voz por teléfono, radio o megáfono |
| `Reverb` | Agrega una cola de ecos que simula un espacio; **Room Size** define qué tan grande es. | Cueva, catedral, baño |
| `Delay` | Repite el sonido después de un tiempo, cada vez más bajo. | Eco en un cañón o una montaña |
| `Distortion` | Deforma la onda y la vuelve áspera; **Mode** elige el tipo y **Drive** la intensidad. | Radio vieja, megáfono, guitarra eléctrica |
| `PitchShift` | Sube o baja el tono sin cambiar la velocidad, con **Pitch Scale**. | Voces de robot, monstruo o ardilla |
| `Chorus` | Suma copias levemente desfasadas, como si sonaran varias fuentes a la vez. | Coro, ambiente más amplio |
| `Phaser` | Mezcla una copia desfasada que va variando y produce un barrido. | Efectos de ciencia ficción |
| `Compressor` | Baja el volumen cuando supera un **Threshold**, para emparejar sonidos fuertes y suaves. | Bajar la música mientras habla un personaje |
| `HardLimiter` | Impide que el sonido pase un techo (**Ceiling dB**) y así evita que se sature. | En el bus `Master`, como protección |
| `Amplify` | Sube o baja el volumen del bus, con **Volume dB**. | Reforzar un bus que suena bajo |

En la práctica de este capítulo se usa `LowPassFilter` en el bus `SFX`: al bajar su **Cutoff Hz** a 450 todo se escucha tapado o "sordo".

## Manipulación Dinámica en Runtime

- **Control de Amplitud (Volumen)**: Modificamos el volumen de los canales en pleno juego usando la escala de Decibelios (dB), que es la medida real que entiende el hardware de sonido.
- **Interacción en Caliente**: Aprendemos a conectar el código con los efectos. Esto nos permite, por ejemplo, activar el filtro sordo automáticamente en el instante exacto en que nuestro personaje se mete abajo del agua.
- **Conversión de Escalas**: Los humanos medimos el volumen de forma lineal (un deslizador de opciones que va de 0% a 100%), pero el motor necesita procesarlo en escala logarítmica. Usamos las funciones nativas `linear_to_db()` y `db_to_linear()` para traducir estos valores sin romper el sonido.

## Atenuación Espacial y Posicionamiento 2D

- **AudioStreamPlayer2D**: Un nodo especial de sonido que sí tiene coordenadas en el mapa del juego. Se usa para objetos físicos del escenario, como una fogata, un río o un caldero mágico.
- **Curvas de Atenuación**: Fórmulas matemáticas automáticas que hacen que el volumen baje a medida que la fuente del sonido se aleja de quien escucha. Por defecto, Godot escucha desde el centro de la pantalla; se puede cambiar con un nodo AudioListener2D. Si la cámara se aleja del caldero, se escucha cada vez más despacio.
- **Balance Estereofónico (Paneo)**: El motor calcula la posición de la pantalla y reparte el sonido entre el parlante izquierdo y el derecho. Si el caldero está a la derecha del personaje, el jugador lo va a escuchar principalmente en su auricular derecho.
