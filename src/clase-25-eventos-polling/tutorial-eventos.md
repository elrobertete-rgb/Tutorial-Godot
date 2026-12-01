# Tutorial paso a paso práctico de Polling Vs. Eventos en Godot

En este tutorial armamos un Input Manager como **Autoload**: un script que Godot carga al arrancar y que sigue activo en todas las escenas. Crea las acciones desde el código, cambia una tecla mientras el juego corre, la guarda en `user://` y muestra en la consola la diferencia entre polling y eventos.

## Crear el proyecto

1. En el Project Manager, tocamos **Create** y creamos un proyecto nuevo con el nombre `Polling vs Eventos`.
2. En el panel **Scene**, elegimos **2D Scene**. Se crea un `Node2D`.
3. Lo renombramos como `main`.
4. Guardamos la escena con Ctrl + S como `main.tscn`. Queda vacía: solo la necesitamos para poder ejecutar el proyecto.

![Crear la escena 2D](../images/Imagenes-eventos/image5.gif)

## El script

1. En el panel **FileSystem**, hacemos clic derecho sobre `res://` y elegimos **Create New → Script…**.
2. En **Inherits** escribimos `Node`, en **Path** ponemos `res://input_manager.gd` y tocamos **Create**.
3. En el editor de scripts borramos todo menos la primera línea (`extends Node`) y debajo escribimos los fragmentos siguientes, en orden.

Las constantes y `_ready()`:

```gdscript
enum Acciones { SALTAR, PAUSA }

const IDENTIFICADORES_ACCIONES = {
	Acciones.SALTAR: "controles_saltar",
	Acciones.PAUSA: "controles_pausa"
}

const RUTA_GUARDADO = "user://config_controles.cfg"

func _ready():
	print("\n==================================================")
	print("    SISTEMA DE GESTIÓN DE ENTRADAS: LOG DE CONSOLA")
	print("==================================================\n")

	_configurar_teclas_por_defecto()

	_cargar_teclas_guardadas()

	_simular_remapeo_en_runtime()
```

- **`Acciones` e `IDENTIFICADORES_ACCIONES`:** el `enum` y el diccionario guardan los nombres de las acciones en un solo lugar, así no hay que escribir `"controles_saltar"` a mano en cada script y se evitan errores de tipeo.
- **`RUTA_GUARDADO`:** el archivo donde se guarda la configuración de las teclas.
- **`_ready()`:** llama a las demás funciones en orden: primero las teclas por defecto, después la carga del archivo guardado y por último el remapeo de prueba.

Polling y eventos:

```gdscript
func _process(_delta):
	if Input.is_action_just_pressed(IDENTIFICADORES_ACCIONES[Acciones.SALTAR]):
		print("[POLLING] Flanco de subida detectado en frame: Acción SALTAR iniciada.")

func _unhandled_input(event):
	if event.is_action_pressed(IDENTIFICADORES_ACCIONES[Acciones.PAUSA]):
		print("[EVENTO DISCRETO] Cambio de estado detectado: Acción PAUSA ejecutada de forma atómica.")
```

- **`_process()`:** es el polling: pregunta en cada frame si se acaba de apretar SALTAR.
- **`_unhandled_input()`:** es el evento: solo se ejecuta cuando llega una entrada, y reacciona a PAUSA.

Las teclas por defecto:

```gdscript
func _configurar_teclas_por_defecto():
	print("[1/4 - MAPA] Alocando acciones lógicas dentro del recurso InputMap...")

	for accion in IDENTIFICADORES_ACCIONES.values():
		if not InputMap.has_action(accion):
			InputMap.add_action(accion)

	var nombre_salto = IDENTIFICADORES_ACCIONES[Acciones.SALTAR]
	if InputMap.action_get_events(nombre_salto).is_empty():
		var evento_espacio = InputEventKey.new()
		evento_espacio.physical_keycode = KEY_SPACE
		InputMap.action_add_event(nombre_salto, evento_espacio)
		print("[1/4 - MAPA] Asignación inicial completada: SALTAR asignado a -> [Tecla Espacio]")

	var nombre_pausa = IDENTIFICADORES_ACCIONES[Acciones.PAUSA]
	if InputMap.action_get_events(nombre_pausa).is_empty():
		var evento_p = InputEventKey.new()
		evento_p.physical_keycode = KEY_P
		InputMap.action_add_event(nombre_pausa, evento_p)
		print("[1/4 - MAPA] Asignación inicial completada: PAUSA asignado a -> [Tecla P]")
```

- **`_configurar_teclas_por_defecto()`:** crea las dos acciones en el Input Map, si no existen.
- **`InputEventKey`:** si una acción todavía no tiene tecla, le asigna la de fábrica: Espacio para SALTAR y P para PAUSA.

El remapeo:

```gdscript
func _simular_remapeo_en_runtime():
	print("\n[3/4 - RUNTIME] Interceptando solicitud de modificación dinámica de controles...")
	var nombre_salto = IDENTIFICADORES_ACCIONES[Acciones.SALTAR]
	print("-> Mutando el evento asociado a SALTAR hacia la dirección física: [Tecla W]...")

	var nueva_tecla_w = InputEventKey.new()
	nueva_tecla_w.physical_keycode = KEY_W

	InputMap.action_erase_events(nombre_salto)
	InputMap.action_add_event(nombre_salto, nueva_tecla_w)

	print("[3/4 - RUNTIME] Reconfiguración exitosa. La acción ahora responde a la directiva física [W].")
	_guardar_teclas_en_disco()
```

- **`_simular_remapeo_en_runtime()`:** simula que el jugador cambió la tecla de SALTAR en un menú de opciones.
- **`action_erase_events()`:** borra las teclas que tenía la acción (Espacio). Después, `action_add_event()` le asigna W y `_guardar_teclas_en_disco()` guarda el cambio.

El guardado:

```gdscript
func _guardar_teclas_en_disco():
	print("\n[4/4 - PERSISTENCIA] Serializando estructuras de datos hacia el almacenamiento persistente...")
	var archivo = ConfigFile.new()

	var nombre_salto = IDENTIFICADORES_ACCIONES[Acciones.SALTAR]
	var eventos = InputMap.action_get_events(nombre_salto)

	if not eventos.is_empty():
		var evento_actual = eventos[0]
		archivo.set_value("Teclado", nombre_salto, evento_actual)
		archivo.save(RUTA_GUARDADO)
		print("[4/4 - PERSISTENCIA] Registro consolidado de manera exitosa en la ruta: ", RUTA_GUARDADO)
```

- **`_guardar_teclas_en_disco()`:** escribe la tecla de SALTAR en `user://config_controles.cfg` con un `ConfigFile` (lo vimos en [ConfigFile en la UI](../clase-17-ui-godot/configfile-ui.md)).
- **`if not eventos.is_empty()`:** se asegura de que la acción tenga una tecla antes de leer `eventos[0]`; si no, daría error.

La carga:

```gdscript
func _cargar_teclas_guardadas():
	var archivo = ConfigFile.new()
	var nombre_salto = IDENTIFICADORES_ACCIONES[Acciones.SALTAR]

	if archivo.load(RUTA_GUARDADO) == OK:
		print("[2/4 - PERSISTENCIA] Archivo persistente detectado. Restaurando configuración...")
		var evento_guardado = archivo.get_value("Teclado", nombre_salto)

		InputMap.action_erase_events(nombre_salto)
		InputMap.action_add_event(nombre_salto, evento_guardado)
		print("[2/4 - PERSISTENCIA] Configuración del mapa de entradas restaurada con éxito.")
	else:
		print("[2/4 - PERSISTENCIA] Inexistencia de registros previos. Inicializando con variables estándar.")
```

- **`_cargar_teclas_guardadas()`:** si el archivo ya existe, desde la segunda ejecución, recupera la tecla guardada: borra la que tenía la acción y le asigna la del archivo.

Guardamos el script con Ctrl + S.

## Registrar el Autoload

1. Vamos a **Project → Project Settings** y abrimos la pestaña **Globals → Autoload**.
2. En **Path**, elegimos `res://input_manager.gd`; en **Node Name**, escribimos `InputManager`.
3. Tocamos **Add**. El script aparece en la lista con **Enable** activado.

![Configurar Autoload](../images/Imagenes-eventos/config-autoload.gif)

Desde ahora, Godot crea el nodo `InputManager` al arrancar el juego, sin importar qué escena se abra. Es lo mismo que hicimos con el SceneManager en [Scene Manager-Global](../clase-16-gestion-escenas/game-manager-global.md).

## Ejecutar y probar

1. Presionamos F5 o el botón **Run Project**, arriba a la derecha.
2. Como el proyecto todavía no tiene escena principal, Godot lo pregunta: tocamos **Select Current**.

![Ventana para elegir la escena principal](../images/Imagenes-eventos/image7.png)

3. En el panel **Output** aparecen los mensajes de los pasos 1/4 a 4/4.
4. Hacé clic en la ventana del juego y presioná **W**: aparece `[POLLING]…`. Espacio ya no hace nada, porque el remapeo la reemplazó por W.
5. Presioná **P**: aparece `[EVENTO DISCRETO]…`.
6. Cerrá el juego y ejecutalo otra vez: ahora el paso 2/4 dice "Archivo persistente detectado", porque la tecla se cargó desde el archivo.

![Mensajes de la consola al ejecutar y tocar W y P](../images/Imagenes-eventos/resultado-polling-evento.gif)

Para ver el archivo guardado, vamos a **Project → Open User Data Folder**. En Windows, esa carpeta es `%APPDATA%\Godot\app_userdata\Polling vs Eventos\`.

![Archivo config_controles.cfg en la carpeta de datos del usuario](../images/Imagenes-eventos/image2.png)

El polling sirve para estados que duran, como mantener una tecla o mover un stick; los eventos, para acciones puntuales como abrir la pausa, sin preguntar en cada frame. A partir de acá, podés probar a mover un personaje con polling y abrir un menú con eventos.
