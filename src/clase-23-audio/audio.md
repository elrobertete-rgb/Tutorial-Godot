# Audio

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Reconocer los objetos necesarios para reproducir sonido (Stream, AudioStreamPlayer, AudioListener).
> - Usar `AudioStreamPlayer` para la música y los efectos globales, y `AudioStreamPlayer3D` para sonidos con posición en el mundo.
> - Conocer los Streams especiales `AudioStreamPlaylist` y `AudioStreamInteractive`.
>
> **Requisitos previos:** nociones básicas del editor de Godot (ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)).

El audio es un elemento esencial para cualquier videojuego. Para que un sonido se reproduzca se necesitan 3 objetos:

**Stream**: el archivo de sonido a reproducir. Es el recurso de audio (ogg, wav, mp3). Se lo asignás al AudioStreamPlayer.

**AudioStreamPlayer**: es el nodo que reproduce sonido. Puede ser AudioStreamPlayer (global, sin posición), AudioStreamPlayer2D o AudioStreamPlayer3D. Define también varias características como volumen, pitch, etc.

**AudioListener**: es el que se encarga de escuchar la fuente de sonido para que salga por los parlantes. Se agrega a la cámara. Si no se crea un AudioListener, se asigna automáticamente a la cámara o a las coordenadas 0,0,0 del mundo.

## Preparar la escena

Esta escena se usa en todo el capítulo: para probar el AudioController y, después, para el audio 3D.

**1. Crear la escena.** En un proyecto nuevo, en el panel **Scene**, elegí **3D Scene**. Se crea un `Node3D`; renombralo `Nivel`.

**2. Crear el piso.** Seleccioná `Nivel`, presioná Ctrl + A y agregá un `StaticBody3D` llamado `Piso`. Dentro de `Piso`, agregá:

- un `MeshInstance3D` con **Mesh → New BoxMesh** y **Size** en `20, 1, 20`;
- un `CollisionShape3D` con **Shape → New BoxShape3D** y el mismo **Size**.

Conviene cambiar el **Size** y no escalar el cubo, porque Godot da una advertencia si se escala un cuerpo físico.

**3. Crear el jugador.** Dentro de `Nivel`, agregá un `CharacterBody3D` llamado `Jugador` y poné su **Transform → Position → Y** en `2`. Dentro de `Jugador`, agregá:

- un `MeshInstance3D` con **Mesh → New CapsuleMesh**;
- un `CollisionShape3D` con **Shape → New CapsuleShape3D**.

Sin el `CollisionShape3D`, Godot muestra una advertencia amarilla al lado de `Jugador` y el jugador atraviesa el piso.

**4. Agregar el movimiento.** Seleccioná `Jugador`, hacé clic derecho → **Attach Script**. En **Template**, elegí **CharacterBody3D: Basic Movement** y tocá **Create**. Con eso, el jugador camina con las flechas y salta con Espacio.

**5. Cámara y luz.** Agregá una `Camera3D` dentro de `Nivel` y movela hasta ver el piso y el jugador (podés tildar **Preview** en el Viewport para comprobarlo). Agregá también una `DirectionalLight3D` y rotala en X a `-45`. Sin esta luz, el juego se ve oscuro al ejecutarlo: la luz del editor no aparece en el juego.

![Escena Vista](../images/Imagenes-Audio/image26.png)

**6. Guardar y probar.** Guardá la escena como `res://Escenas/nivel.tscn` y presioná F5. Cuando Godot pregunte por la escena principal, elegí **Select Current**.

## Sonido global

En esta parte armamos los sonidos globales del juego, que no tienen posición: la música de fondo y el efecto de salto.

**1. Descargar los sonidos.** De [Kenney Digital Audio](https://kenney.nl/assets/digital-audio), elegimos un efecto para el salto (por ejemplo `phaseJump1.ogg`) y otro para la moneda (por ejemplo `powerUp1.ogg`). Del [Short Loops Background Music Pack](https://opengameart.org/content/short-loops-background-music-pack), una música de fondo (por ejemplo `Swinging Sweet.ogg`). Los copiamos a una carpeta `Audio` del proyecto y, desde el panel **FileSystem**, los renombramos (clic derecho → **Rename...**) a `Salto.ogg`, `Monedita.ogg` y `MusicaFondo.ogg`, para reconocerlos fácilmente.

**2. Crear el AudioController.** Creamos una nueva escena con un nodo `Node` llamado `AudioController` y le agregamos dos `AudioStreamPlayer`: `MusicPlayer` y `SfxPlayer`. Usá el `AudioStreamPlayer` común (no el 2D ni el 3D): la música y los efectos generales tienen que sonar igual en cualquier parte del mapa. Después, asignale a cada uno el sonido que va a reproducir:

- Seleccioná `MusicPlayer` y, desde el panel **FileSystem**, arrastrá `MusicaFondo.ogg` al campo **Stream** del Inspector.
- Seleccioná `SfxPlayer` y arrastrá `Salto.ogg` a su **Stream**.

Si no se asignan, el juego corre sin errores, pero no suena nada. Si la música tapa los efectos, seleccioná `MusicPlayer` y poné **Volume dB** en un número negativo, por ejemplo `-35`. El valor`0` es el volumen original del archivo.
Guardamos la escena como `res://Escenas/audio_controller.tscn`.

![Audio Global](../images/Imagenes-Audio/image4.png)

**3. Agregar el script.** Seleccioná `AudioController`, hacé clic derecho → **Adjuntar Script** y tocá **Crear**. Después, reemplazá el contenido del script por este código:

```gdscript
extends Node

@onready var music_player: AudioStreamPlayer = $MusicPlayer
@onready var sfx_player: AudioStreamPlayer = $SfxPlayer

func play_music():
	if not music_player.playing:
		music_player.play()

func play_sfx():
	sfx_player.play()
```

### Singleton con AutoLoad

- ¿Qué es AutoLoad?
  - Sistema que permite cargar un script o escena al inicio y mantenerlo vivo durante toda la ejecución.
- Cómo configurarlo:
  - Abrir **Proyecto → Configuración del Proyecto → Globales → Autoload**.
  - Agregar la escena `audio_controller.tscn`.
  - Asignar un nombre global (ej: `AudioController`).

![Audio Global](../images/Imagenes-Audio/image5.png)

- AutoLoad en Godot Engine garantiza una única instancia global durante toda la ejecución.
- ¿Por qué?:
  - Se carga una sola vez al iniciar el proyecto.
  - Persiste entre escenas (no se destruye).
  - Es accesible globalmente por su nombre.
  - Evita duplicar lógica en múltiples nodos.
  - Podemos acceder a AudioController desde cualquier script. Ejemplo: reproducir música en `_ready()` y efectos al saltar.

En el script del jugador, donde salta:

```gdscript
if Input.is_action_just_pressed("ui_accept") and is_on_floor():
	velocity.y = JUMP_VELOCITY
	AudioController.play_sfx()
```

Estas líneas ya están en el script de la plantilla; solo hay que agregar `AudioController.play_sfx()`. Si usás otro script de movimiento, buscá dónde salta.

Para que arranque la música, agregá al script del jugador (o del nivel) una función `_ready()` nueva, porque la plantilla no la trae:

```gdscript
func _ready():
	AudioController.play_music()
```

### Resultado

![Resultado Escena](../images/Imagenes-Audio/image25.png)

<video width="100%" controls>
  <source src="../images/Imagenes-Audio/resultado-audio-global.mp4" type="video/mp4">
  Tu navegador no soporta la reproducción de videos.
</video>

## Sonido con Posicion

A diferencia del AudioController, estos sonidos tienen posición en el mundo. Los vamos a probar en la escena que preparamos al principio, con una moneda que suena en el piso.

- **AudioListener3D** es el nodo que escucha los sonidos emitidos por un AudioStreamPlayer3D.
- **AudioStreamPlayer3D** es un nodo que emite sonido y, según su posición en el mundo, el Listener lo escucha más alto, más bajo o desde otra dirección.

**1. Hacer que el sonido se repita.** Seleccioná `Monedita.ogg` en el panel **FileSystem**, abrí la pestaña **Import** (al lado de **Scene**), tildá **Loop** y tocá **Reimport**.

**2. Crear la moneda.** Dentro de `Nivel`, agregá un `MeshInstance3D` llamado `Moneda`, con **Mesh → New CylinderMesh**. Abrí el CylinderMesh y poné **Top Radius** y **Bottom Radius** en `0.5` y **Height** en `0.1`. En **Transform**, poné **Position** en `6, 1, 0`, a un costado del jugador, y **Rotation X** en `90`, para que quede parada.

![Escena Vista](../images/Imagenes-Audio/image21.png)

**3. Darle sonido a la moneda.** Dentro de `Moneda`, agregá un `AudioStreamPlayer3D`. Arrastrá `Monedita.ogg` a su **Stream**, tildá **Autoplay** y cambiá **Unit Size** a `3`. **Unit Size** indica hasta qué distancia el sonido se escucha fuerte. Con eso, el volumen baja al alejarse, pero nunca llega a cero. Para que deje de escucharse lejos de la moneda, poné **Max Distance** en `8`: a 8 metros, el sonido desaparece del todo. Con `0`, que es el valor por defecto, no hay límite.

![Audio con Posicion](../images/Imagenes-Audio/image27.png)

**4. Hacer que escuche el jugador.** Dentro de `Jugador`, agregá un `AudioListener3D`. Para que sea el que escucha, hay que activarlo por código; si no, escucha la cámara, que está quieta. Agregá esta línea al `_ready()` del jugador, que queda así:

```gdscript
func _ready():
	AudioController.play_music()
	$AudioListener3D.make_current()
```

**5. Probar.** Presioná F5 y caminá hacia la moneda. El sonido tiene que ponerse más fuerte al acercarte, más bajo al alejarte, y escucharse más de un lado según dónde quede la moneda. Lejos de ella, tiene que dejar de escucharse.

### Resultado

![Resultado Escena](../images/Imagenes-Audio/image24.png)

<video width="100%" controls>
  <source src="../images/Imagenes-Audio/resultado-audio-posicion.mp4" type="video/mp4">
  Tu navegador no soporta la reproducción de videos.
</video>

En un juego 2D se usa `AudioStreamPlayer2D`, que funciona igual pero en el plano. El que escucha es la `Camera2D`, o un `AudioListener2D` si se agrega uno.

## Propiedades del AudioStreamPlayer3D

Estas son las propiedades que aparecen en el Inspector del `AudioStreamPlayer3D` de la moneda:

![Audio con Posicion](../images/Imagenes-Audio/image22.png)

- **Stream**: el archivo de sonido que se reproduce.
- **Attenuation Model**: cómo baja el volumen con la distancia. `Inverse` (por defecto) lo baja de forma suave, `Inverse Square` más rápido, `Logarithmic` más parejo y `Disabled` no lo baja.
- **Volume dB**: el volumen en decibeles. `0` es el volumen original del archivo y los números negativos lo bajan.
- **Unit Size**: hasta qué distancia el sonido se escucha fuerte. Cuanto más grande, más lejos llega.
- **Max dB**: el volumen máximo que puede alcanzar, aunque el que escucha esté pegado a la fuente.
- **Pitch Scale**: velocidad y tono. `1` es normal, `2` suena más rápido y agudo, `0.5` más lento y grave.
- **Playing**: indica si está sonando. Tildarlo en el editor sirve para escucharlo sin ejecutar el juego.
- **Autoplay**: empieza a sonar solo cuando arranca la escena.
- **Stream Paused**: pausa el sonido sin perder el punto donde iba.
- **Max Distance**: distancia en la que el sonido deja de escucharse del todo. Con `0` no hay límite.
- **Max Polyphony**: cuántas veces puede sonar superpuesto el mismo sonido. Con `1`, cada `play()` corta el anterior.
- **Panning Strength**: cuánto se reparte el sonido entre el parlante izquierdo y el derecho según dónde esté la fuente. Con `0` suena igual en los dos.
- **Bus**: el canal de la mezcladora al que se manda el sonido (por defecto `Master`). Se ve en el capítulo [Bus de audio](../clase-24-bus-audio/bus-audio.md).

El `AudioStreamPlayer` común, el del AudioController, también tiene **Stream**, **Volume dB**, **Pitch Scale**, **Playing**, **Autoplay**, **Stream Paused**, **Max Polyphony** y **Bus**. Las demás dependen de la posición y solo están en los nodos 2D y 3D.

## Tipos de Stream especiales

El sistema de sonido también trae algunos tipos de Stream especiales. Esta sección es para conocerlos: no forma parte del nivel, y las capturas usan los sonidos del capítulo solo como ejemplo. Se eligen con la flecha de **Stream**, en la sección **Nuevo**:

![Audio y particulas](../images/Imagenes-Audio/image9.png)

**AudioStreamPlaylist** permite tener varios Streams (sonidos) que se reproducen uno detrás de otro:

- **Añadir Transmisión** suma un sonido a la lista.
- **Shuffle** los reproduce en orden aleatorio.
- **Loop** vuelve a empezar la lista al terminar.
- **Fade Time** es el tiempo de fundido entre un sonido y el siguiente.

![Audio y particulas](../images/Imagenes-Audio/image10.png)

**AudioStreamInteractive** permite armar una música que cambia según la situación, dividida en varios clips con transiciones entre ellos; por ejemplo, para pasar de la música de exploración a la de combate:

- Cada **Clip** es una parte de la música, con su **Name** y su **Stream**.
- **Auto Advance** y **Next Clip** indican a qué clip pasa al terminar.
- **Initial Clip** es el clip con el que arranca.
- **Editar Transiciones** define cómo se pasa de un clip a otro.

![Audio y particulas](../images/Imagenes-Audio/image11.png)

## Créditos de Assets

- **Digital Audio**, de [Kenney](https://kenney.nl/assets/digital-audio). Licencia CC0. Archivos usados: `phaseJump1.ogg` y `powerUp1.ogg`.
- **Short Loops Background Music Pack**, de hernandack ([OpenGameArt](https://opengameart.org/content/short-loops-background-music-pack)). Licencia CC0. Archivo usado: `Swinging Sweet.ogg`.
