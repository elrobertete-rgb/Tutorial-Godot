# Autotranslate en nodos

AutoTranslate permite que algunos nodos traduzcan automáticamente su texto sin necesidad de escribir código. Es especialmente útil en nodos como Label, Button, RichTextLabel o elementos de interfaz.

Por ejemplo, si un Label tiene como texto la clave `MovementInstructionText` y esa clave existe en el archivo de traducción, Godot la reemplaza automáticamente por "Usa ← → para moverte" o por "Use ← → to move", según el idioma activo.

## Paso a paso

**1. Elegir el Label.** En la escena Game, seleccioná `MovementInstructionLabel`, la etiqueta con la instrucción de movimiento.

![Autotranslate](../images/Imagenes-localizacion/image25.png)

**2. Escribir la clave.** En el Inspector, en la propiedad **Text**, escribí la clave `MovementInstructionText`.

![Autotranslate](../images/Imagenes-localizacion/image27.png)

**3. Activar AutoTranslate.** En **Auto Translate → Mode**, elegí **Always**.

![Autotranslate](../images/Imagenes-localizacion/image30.png)

**4. Repetir con las otras etiquetas.** Hacé lo mismo con el resto de los carteles:

| Label                         | Text                         |
| ----------------------------- | ---------------------------- |
| `JumpInstructionLabel`        | `JumpInstructionText`        |
| `CoinCollectInstructionLabel` | `CoinCollectInstructionText` |
| `AtackInstructionLabel`       | `AtackInstructionText`       |
| `DeathZoneLabel`              | `DeathZoneText`              |

En el editor, las etiquetas muestran la clave; el texto traducido aparece al ejecutar el juego.

![Autotranslate](../images/Imagenes-localizacion/image29.png)

**5. Probar con un idioma fijo.** Para comprobar que funciona, abrí el script de Game (`game.gd`) y hacé que el juego arranque en inglés. Esta línea es solo una prueba: la vamos a borrar cuando agreguemos la persistencia del idioma.

```gdscript
extends Node2D

func _ready():
	TranslationServer.set_locale("en")

func _process(delta: float) -> void:
	pass
```

Ejecutá el juego: los carteles tienen que aparecer en inglés. Si cambiás `"en"` por `"es"`, aparecen en español.

Este método es ideal para textos fijos dentro de la escena, como carteles, botones o instrucciones. Funciona gracias a los archivos de traducción configurados en la [página anterior](localizacion.md): cuando Godot encuentra una clave como `MovementInstructionText`, la busca en las traducciones cargadas y la reemplaza por el texto del idioma activo. Si las traducciones no estuvieran configuradas, Godot mostraría la clave tal cual.

## Cambiar idioma en runtime

Cambiar idioma en runtime significa permitir que el jugador cambie el idioma mientras el juego está ejecutándose, sin cerrar ni reiniciar la aplicación. En Godot esto se hace con `TranslationServer.set_locale("es")` o `TranslationServer.set_locale("en")`.

Para implementarlo, vamos a crear un menú de idioma que se abre con Esc, con botones para elegir entre español e inglés y para salir del juego.

**1. Crear los nodos.** En la escena Game, agregá esta estructura (clic derecho → **Añadir Nodo Hijo**):

```text
Game
└── LanguageMenu (CanvasLayer)
    └── CenterContainer
        └── Panel
            ├── TitleLable (Label)
            ├── ButtonES (Button)
            ├── ButtonEN (Button)
            └── ButtonExitGame (Button)
```

![Árbol de nodos del menú de idioma](../images/Imagenes-localizacion/image35.png)

**2. Centrar el menú.** Seleccioná `CenterContainer` y, en **Anchors Preset**, elegí **Centro**.

![Anchors Preset del CenterContainer en Centro](../images/Imagenes-localizacion/image36.png)

**3. Darle tamaño al panel.** Seleccioná `Panel`, poné **Custom Minimum Size** en `200` × `150` y activá **Clip Contents**.

![Custom Minimum Size y Clip Contents del Panel](../images/Imagenes-localizacion/image38.png)

**4. Escribir los textos.** En `TitleLable`, escribí `Menu` en **Text**. En cada botón, escribí su clave en **Text**: `ButtonES`, `ButtonEN` y `ButtonExitGame`.

![Autotranslate](../images/Imagenes-localizacion/image40.png)

![Autotranslate](../images/Imagenes-localizacion/image34.png)

![Autotranslate](../images/Imagenes-localizacion/image31.png)

**5. Activar AutoTranslate en los botones.** En los tres botones, poné **Auto Translate → Mode** en **Always**.

![Autotranslate](../images/Imagenes-localizacion/image37.png)

**6. Acomodar los botones.** Dentro del panel, ubicá el título arriba y los botones uno debajo del otro: `ButtonEN`, `ButtonES` y, al pie, `ButtonExitGame`.

**7. Agregar el script.** Hacé clic derecho sobre `LanguageMenu` → **Adjuntar Script** y escribí:

```gdscript
extends CanvasLayer

func _ready():
	visible = false
	process_mode = Node.PROCESS_MODE_ALWAYS

func _process(delta):
	if Input.is_action_just_pressed("ui_cancel"):
		visible = !visible
		get_tree().paused = visible

		if visible:
			$CenterContainer/Panel/ButtonExitGame.add_theme_font_size_override("font_size", 13)

func _on_button_es_pressed():
	TranslationServer.set_locale("es")
	visible = false
	get_tree().paused = false

func _on_button_en_pressed():
	TranslationServer.set_locale("en")
	visible = false
	get_tree().paused = false

func _on_button_exit_game_pressed() -> void:
	get_tree().quit()
```

El menú se oculta al iniciar el juego y aparece cuando el jugador presiona Esc. Además, al abrir el menú se pausa el juego, para que el personaje no siga moviéndose mientras se elige el idioma. Con `PROCESS_MODE_ALWAYS`, el menú sigue funcionando aunque el juego esté en pausa.

**8. Conectar las señales.** Seleccioná `ButtonES`, andá a la pestaña **Señales**, hacé doble clic en `pressed()`, elegí `LanguageMenu` y conectá con el método `_on_button_es_pressed`. Repetí con `ButtonEN` (`_on_button_en_pressed`) y con `ButtonExitGame` (`_on_button_exit_game_pressed`).

![Ventana para conectar la señal pressed a LanguageMenu](../images/Imagenes-localizacion/image28.png)

![Señal pressed conectada en la pestaña Señales](../images/Imagenes-localizacion/image32.png)

Ejecutá el juego, presioná Esc y cambiá de idioma: los carteles y los botones del menú se traducen en el momento.

![Resultado](../images/Imagenes-localizacion/resultado.gif)

## Usar tr() en el código

Hasta ahora se usó AutoTranslate para traducir textos escritos directamente en nodos como Label o Button. Sin embargo, cuando un texto se asigna desde código, es necesario usar la función `tr()`.

Esto sirve cuando el texto no está fijo en un Label desde el editor, sino que lo cambiás mediante script. Por ejemplo: mensajes al recoger una moneda, avisos temporales, diálogos, objetivos o textos de interfaz que aparecen durante el juego.

La función `tr()` recibe una clave de traducción y devuelve el texto correspondiente al idioma activo. Por ejemplo, `tr("WellDoneText")` devuelve "¡Bien Hecho!" si el idioma es español y "Well Done!" si es inglés.

**1. Crear el Label.** En la escena Game, agregá un nodo hijo **Label** llamado `WellDoneLabel`. Ubicalo en el escenario donde quieras que aparezca el mensaje. Si querés que se vea igual que los otros carteles, usá la misma fuente en **Theme Overrides → Fonts**.

```text
Game
└── WellDoneLabel
```

![Buscar el nodo Label al agregarlo](../images/Imagenes-localizacion/image45.png)

**2. Ocultarlo.** Con `WellDoneLabel` seleccionado, desactivá **Visible**. Así, el mensaje permanece oculto al iniciar el juego.

![Nodo WellDoneLabel](../images/Imagenes-localizacion/image47.png)

**3. Agregar la clave.** Sumá esta fila al final de `translations.csv`:

```csv
WellDoneText,¡Bien Hecho!,Well Done!
```

Podés editar el CSV desde Godot (doble clic en el Sistema de Archivos) o con un editor de texto. Si Godot no toma el cambio, hacé clic derecho sobre el archivo → **Reimportar**; a veces tarda un poco en reconocerlo.

![CSV con la nueva fila WellDoneText](../images/Imagenes-localizacion/image42.png)

**4. Script del Label.** Hacé clic derecho sobre `WellDoneLabel` → **Adjuntar Script** y escribí:

```gdscript
extends Label

func show_message():
	text = tr("WellDoneText")
	visible = true

	await get_tree().create_timer(1.0).timeout

	visible = false
```

**5. Script de la moneda.** Abrí el script de la moneda (`coin.gd`) y agregá las dos líneas marcadas: la referencia al Label y la llamada a `show_message()` cada vez que Scorpion recoge una moneda.

```gdscript
extends Area2D

@export var well_done_label: Label # Nuevo

func _on_body_entered(body: Node2D) -> void:
	if body.name == "Scorpion":
		get_tree().get_first_node_in_group("main_camera").shake(10)

		well_done_label.show_message() # Nuevo

		$AnimationPlayer.play("pickup")
		$AnimatedSprite2D.visible = false
		$CollisionShape2D.disabled = true
		print("+1 coin")
```

**6. Asignar la referencia.** En la escena Game, seleccioná la moneda `coin` y, en el Inspector, asigná **Well Done Label** al nodo `WellDoneLabel`. Si el nodo no aparece en la lista, activá **Mostrar Todo**. Hacé lo mismo con la otra moneda (`Coin2`): si a una moneda le falta la referencia, el juego da error al recogerla.

![Script de la moneda con Well Done Label asignado](../images/Imagenes-localizacion/image53.png)

![Elegir WellDoneLabel con Mostrar Todo activado](../images/Imagenes-localizacion/image43.png)

## Persistir el idioma seleccionado

La persistencia del idioma permite guardar la elección del jugador para que el juego recuerde el idioma seleccionado en futuras ejecuciones. Sin esta configuración, el idioma cambiaría durante la partida, pero al cerrar y volver a abrir el juego volvería al idioma predeterminado.

En Godot, esto puede resolverse usando [ConfigFile](../clase-17-ui-godot/configfile-ui.md), que permite crear un archivo local de configuración en la carpeta [`user://`](../clase-25-eventos-polling/tutorial-eventos.md). El flujo es: el jugador selecciona un idioma → se aplica con `TranslationServer.set_locale()` → se guarda en `user://settings.cfg` → al reiniciar el juego se carga el idioma guardado.

**1. Borrar la prueba.** En `game.gd`, borrá la función `_ready()` con `TranslationServer.set_locale("en")`. Si queda, el juego siempre arranca en inglés: Game ejecuta su `_ready()` después que LanguageMenu (que es su hijo) y pisa el idioma guardado.

**2. Reemplazar el script del menú.** En `LanguageMenu`, reemplazá el script anterior por este y probá el juego:

```gdscript
extends CanvasLayer

const CONFIG_PATH = "user://settings.cfg"

func _ready():
	visible = false
	process_mode = Node.PROCESS_MODE_ALWAYS
	load_language()

func _process(delta):
	if Input.is_action_just_pressed("ui_cancel"):
		visible = !visible
		get_tree().paused = visible

		if visible:
			$CenterContainer/Panel/ButtonExitGame.add_theme_font_size_override("font_size", 13)

func _on_button_es_pressed():
	set_language("es")

func _on_button_en_pressed():
	set_language("en")

func set_language(locale: String):
	TranslationServer.set_locale(locale)
	save_language(locale)
	visible = false
	get_tree().paused = false

func save_language(locale: String):
	var config = ConfigFile.new()
	config.set_value("settings", "language", locale)
	config.save(CONFIG_PATH)

func load_language():
	var config = ConfigFile.new()
	var err = config.load(CONFIG_PATH)
	if err == OK:
		var saved_language = config.get_value("settings", "language", "es")
		TranslationServer.set_locale(saved_language)
	else:
		TranslationServer.set_locale("es")

func _on_button_exit_game_pressed() -> void:
	get_tree().quit()
```

Para comprobarlo, elegí inglés en el menú, cerrá el juego y volvé a ejecutarlo: tiene que arrancar en inglés.

![Resultado Persistencia](../images/Imagenes-localizacion/traduccion-persistencia.gif)

## Localización de assets

La localización no se limita únicamente a traducir textos dentro de Label, Button o mensajes generados por código. En algunos casos, también es necesario adaptar recursos del juego según el idioma seleccionado. Estos recursos pueden ser imágenes, audios, voces, carteles, cinemáticas o cualquier elemento que contenga información dependiente del idioma.

Por ejemplo, si un personaje tiene una línea de voz, no alcanza con traducir el texto: también puede ser necesario reproducir un audio diferente para cada idioma. Lo mismo ocurre con imágenes que contienen palabras, como carteles de "INICIO" / "START", instrucciones dibujadas dentro del escenario o elementos gráficos con texto integrado.

La localización de assets se demuestra usando audio localizado para Scorpion. Cuando el jugador ataca, el juego consulta el idioma activo mediante `TranslationServer.get_locale()` y reproduce un archivo de audio diferente según corresponda. Si el idioma está en español, se reproduce la versión en español; si está en inglés, se reproduce la versión en inglés.

Este enfoque permite que la experiencia del jugador sea coherente con el idioma elegido, no solo en los textos de interfaz, sino también en los recursos audiovisuales del juego.

### Audio

**1. Ubicar los audios.** El proyecto base trae dos audios en `res://assets/audio/`: `scorpion_ven_aqui.mp3` (español) y `scorpion-get_over_here.mp3` (inglés). Si usás audios propios, Godot acepta `.ogg`, `.wav` y `.mp3`.

**2. Agregar el reproductor.** Abrí la escena de Scorpion y agregá un nodo hijo **AudioStreamPlayer2D**. Renombralo como `LocalizedAudioPlayer`.

```text
Scorpion
├── AnimatedSprite2D
├── CollisionShape2D
└── LocalizedAudioPlayer (AudioStreamPlayer2D)
```

![Buscar el nodo AudioStreamPlayer2D](../images/Imagenes-localizacion/image52.png)

![Árbol de Scorpion con LocalizedAudioPlayer](../images/Imagenes-localizacion/image51.png)

**3. Agregar las variables.** Abrí el script de Scorpion (`scorpion.gd`) y agregá arriba, debajo de `extends CharacterBody2D`:

```gdscript
@export var audio_es: AudioStream
@export var audio_en: AudioStream
@onready var localized_audio_player = $LocalizedAudioPlayer
```

**4. Agregar la función.** Al final del script, agregá:

```gdscript
func play_localized_audio():
	if TranslationServer.get_locale() == "en":
		localized_audio_player.stream = audio_en
	else:
		localized_audio_player.stream = audio_es

	localized_audio_player.play()
```

**5. Llamarla al atacar.** Scorpion ataca con la tecla F, en la función `attack()`. Agregá ahí la llamada a `play_localized_audio()`, después de la animación:

```gdscript
func attack() -> void:
	is_attacking = true
	$AnimatedSprite2D.play("attack")
	play_localized_audio()
	await $AnimatedSprite2D.animation_finished
	is_attacking = false
```

**6. Asignar los audios.** Volvé a la escena, seleccioná Scorpion y, en el Inspector, arrastrá `scorpion_ven_aqui.mp3` a **Audio Es** y `scorpion-get_over_here.mp3` a **Audio En**.

![Audio Es y Audio En asignados en el Inspector](../images/Imagenes-localizacion/image48.png)

Resultado: en español, al tocar F suena "¡Ven aquí!"; en inglés, suena "Get over here!".

<video width="100%" controls>
  <source src="../images/Imagenes-localizacion/audio-traduccion.mp4" type="video/mp4">
  Tu navegador no soporta la reproducción de videos.
</video>

### Imágenes

Al igual que sucede con los audios, algunos elementos visuales del juego también pueden requerir traducción. Sin embargo, cuando el texto forma parte de la propia imagen, no es posible utilizar AutoTranslate ni la función `tr()` para traducirlo. En estos casos, se crean múltiples versiones del mismo asset, una para cada idioma soportado por el juego. Luego, mediante código, se detecta el idioma activo y se carga automáticamente la imagen correspondiente. Acá se usa un cartel que muestra la bandera del idioma activo: la de España en español y la del Reino Unido en inglés. En un juego real se hace lo mismo con imágenes que tienen texto, como un cartel de "INICIO" / "START".

**1. Descargar las imágenes.** Las dos banderas están en Wikimedia Commons, en dominio público: [bandera de España](https://commons.wikimedia.org/wiki/File:Flag_of_Spain.svg) y [bandera del Reino Unido](https://commons.wikimedia.org/wiki/File:Flag_of_the_United_Kingdom.svg). En cada página, tocá **Descargar** y, en la ventana que se abre, elegí **330px** (la opción más chica). Así las dos quedan en PNG y con el mismo ancho. Creá la carpeta `res://assets/signs/` y guardalas ahí como `bandera_es.png` y `bandera_en.png`.

**2. Crear el cartel.** En la escena Game, agregá un nodo hijo **Sprite2D** llamado `TutorialSign`. En **Texture**, asigná `bandera_es.png` para verlo en el editor, y movelo a donde quieras que aparezca (por ejemplo, cerca del inicio). Como la cámara del juego tiene zoom, la bandera se ve gigante: en **Transform → Scale**, con los dos valores enlazados, poné `0.1`. Con ese valor queda de un tamaño parecido al de un cartel, un poco más ancha que Scorpion.

**3. Agregar el script.** Hacé clic derecho sobre `TutorialSign` → **Adjuntar Script**, guardalo como `tutorial_sign.gd` y escribí:

```gdscript
extends Sprite2D

@export var sign_es: Texture2D
@export var sign_en: Texture2D

func _ready():
	update_localized_sign()

func update_localized_sign():
	if TranslationServer.get_locale() == "en":
		texture = sign_en
	else:
		texture = sign_es
```

**4. Asignar las imágenes.** Guardá el script y volvé a seleccionar `TutorialSign`. En el Inspector aparecen **Sign Es** y **Sign En**: asigná `bandera_es.png` y `bandera_en.png`.

![Sign Es y Sign En asignados en el Inspector](../images/Imagenes-localizacion/image54.png)

**5. Agregar el grupo.** Con `TutorialSign` seleccionado, andá a la pestaña **Grupos** (al lado de Inspector y Señales), tocá **+** y creá el grupo `localized_signs`. El menú lo usa para encontrar el cartel.

![Grupo localized_signs en la pestaña Grupos](../images/Imagenes-localizacion/image46.png)

**6. Actualizar el cartel al cambiar de idioma.** En el script de `LanguageMenu`, agregá esta función:

```gdscript
func update_localized_assets():
	var cartel = get_tree().get_first_node_in_group("localized_signs")
	if cartel != null:
		cartel.update_localized_sign()
```

Después, reemplazá `set_language()` y `load_language()` por estas versiones, que la llaman al cambiar el idioma y al cargar el idioma guardado:

```gdscript
func set_language(locale: String):
	TranslationServer.set_locale(locale)
	update_localized_assets()
	save_language(locale)
	visible = false
	get_tree().paused = false

func load_language():
	var config = ConfigFile.new()
	var err = config.load(CONFIG_PATH)
	if err == OK:
		var saved_language = config.get_value("settings", "language", "es")
		TranslationServer.set_locale(saved_language)
	else:
		TranslationServer.set_locale("es")

	update_localized_assets()
```

Ejecutá el juego y cambiá de idioma con Esc: la bandera cambia junto con los textos.

Con esto, el proyecto tiene un sistema de localización bilingüe completo: los carteles, los mensajes generados por código, el audio de Scorpion y las imágenes se adaptan al idioma elegido, y la elección queda guardada para la próxima partida. Los mismos conceptos sirven para juegos más grandes o con más idiomas.

![Resultado](../images/Imagenes-localizacion/auto-translate-imagen.gif)

## Créditos de Assets

- **Banderas:** "Flag of Spain" y "Flag of the United Kingdom", de [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flag_of_Spain.svg) ([Reino Unido](https://commons.wikimedia.org/wiki/File:Flag_of_the_United_Kingdom.svg)). Dominio público. Archivos usados: `bandera_es.png` y `bandera_en.png` (PNG de 330 px).

## Proyecto terminado

El proyecto con el sistema de localización completo: [Proyecto terminado](https://drive.google.com/file/d/1K3CQs6Y28nCEWs1Md7vksfjobk410-WS/view?usp=sharing).
