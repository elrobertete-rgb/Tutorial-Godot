# Incorporación de GDScript

Ahora vamos a programar el comportamiento: al presionar cada botón, el caldero visible y el color del humo van a cambiar según la poción elegida.

## Adjuntar el Script

1. Seleccionamos el nodo `main`, hacemos clic derecho sobre este y oprimimos el botón `Attach Script`.
2. Oprimimos el botón `Create` para poder trabajar el Script.

<div class="imagenes-dobles">
  <img src="../images/img-claseParticulasGodot/attach-script-godot.png" alt="Attach Script">
  <img src="../images/img-claseParticulasGodot/sprite-sheet-config.png" alt="Crear script">
</div>

> **Nota:** En caso de que no se esté visualizando la pantalla del GDScript, en la parte superior central de la pantalla se puede seleccionar la viñeta de `Script`, la cual nos permitirá modificar los Scripts que queramos.

## Variables y Configuración de Colores

1. Una vez en la pantalla de Script, seleccionamos casi todas las líneas y dejamos únicamente la que se encuentra en la parte superior (`extends Node2D`).
2. Escribimos lo siguiente para definir las variables y configurar los colores:

```gdscript
@onready var sprite_verde = $Cauldron/CauldronVerde
@onready var sprite_rojo = $Cauldron/CauldronRojo
@onready var sprite_azul = $Cauldron/CauldronAzul
@onready var particles = $Cauldron/GPUParticles2D

var color_rojo = Color("#ff4444")
var color_azul = Color("#44aaff")
var color_verde = Color("#44ff44")

func _ready():
	$CanvasLayer/HBoxContainer/BtnRojo.pressed.connect(_on_btn_rojo_pressed)
	$CanvasLayer/HBoxContainer/BtnAzul.pressed.connect(_on_btn_azul_pressed)
	$CanvasLayer/HBoxContainer/BtnVerde.pressed.connect(_on_btn_verde_pressed)
	actualizar_visibilidad_y_particulas(sprite_verde, color_verde)
```

- **`sprite_verde`, `sprite_rojo` y `sprite_azul`:** los tres sprites de caldero, uno por color.
- **`particles`:** el sistema de partículas, el humo.
- **`color_rojo`, `color_azul` y `color_verde`:** el color de cada poción: fuego, hielo y ácido.
- **`_ready()`:** conecta cada botón con la función que se ejecuta al presionarlo y, al arrancar el juego, muestra la poción verde.

## Callbacks de los Botones

A continuación, agregamos las funciones que se ejecutan al presionar cada botón:

```gdscript
func _on_btn_rojo_pressed():
	print("¡Poción de fuego activada!")
	actualizar_visibilidad_y_particulas(sprite_rojo, color_rojo)

func _on_btn_azul_pressed():
	print("¡Poción de hielo activada!")
	actualizar_visibilidad_y_particulas(sprite_azul, color_azul)

func _on_btn_verde_pressed():
	print("¡Poción de ácido activada!")
	actualizar_visibilidad_y_particulas(sprite_verde, color_verde)
```

- **`_on_btn_rojo_pressed()`, `_on_btn_azul_pressed()` y `_on_btn_verde_pressed()`:** cada una imprime un mensaje por consola y llama a la función que cambia el caldero y el color del humo.

## Modificación de Partículas y Sprites

Finalmente, escribimos la función que hace el trabajo pesado:

```gdscript
func actualizar_visibilidad_y_particulas(sprite_activo: Sprite2D, nuevo_color: Color):
	sprite_verde.visible = false
	sprite_rojo.visible = false
	sprite_azul.visible = false

	if sprite_activo:
		sprite_activo.visible = true

	var material_particulas = particles.process_material as ParticleProcessMaterial

	if material_particulas and material_particulas.color_ramp:
		var textura_gradiente = material_particulas.color_ramp as GradientTexture1D
		var gradiente = textura_gradiente.gradient

		if gradiente:
			gradiente.set_color(0, nuevo_color)
			gradiente.set_color(1, Color(nuevo_color.r, nuevo_color.g, nuevo_color.b, 0))

			textura_gradiente.emit_changed()
			particles.emit_changed()
	else:
		material_particulas.color = nuevo_color
```

- **`actualizar_visibilidad_y_particulas()`:** cambia qué caldero se ve y de qué color es el humo.
- **`visible`:** oculta los tres calderos y muestra solo el de la poción elegida.
- **`gradiente.set_color()`:** cambia los dos colores del gradiente del humo. El `0` es el color de la partícula recién nacida, y el `1`, el de la partícula justo antes de desaparecer: el mismo color con alpha en 0, o sea, transparente.
- **`emit_changed()`:** le avisa a Godot que el gradiente cambió, para que se actualice al instante.
- **`else`:** si no hay gradiente configurado, aplica directamente un color sólido.

## Cómo Ejecutar

Oprimimos `F5` o el botón ▶ que está en la parte superior derecha, y seleccionamos `Select Current`.

![Diálogo para seleccionar la escena principal](../images/img-claseParticulasGodot/como-ejecutar.png)

Al presionar los botones, vas a ver cómo cambia el caldero visible, el color del humo, y los mensajes que se imprimen por consola.
