# Posprocesado

Los efectos de posprocesado se aplican a la imagen ya renderizada, como un filtro sobre toda la pantalla. En Godot se configuran en el recurso `Environment` de un `WorldEnvironment` (el mismo nodo de [Luces 3D](luces-3d.md#worldenvironment)), así que se aplican a **toda la escena** que ve la cámara activa.

Algunos efectos que trae el `Environment`:

- **Glow:** genera un brillo alrededor de las zonas más intensas de la imagen.
- **Tonemap:** ajusta el modo de tonemapping y la exposición general.
- **SSAO** y **SSR:** sombras de contacto y reflejos más realistas (solo en 3D).
- **Adjustments:** brillo, contraste y saturación.

Otros efectos comunes no vienen en el `Environment` de Godot 4.8 y se hacen con un shader de pantalla completa o un addon: la viñeta (*vignette*), el ruido fílmico (*grain*) y la aberración cromática.

## Glow en el juego 2D

Se aplica sobre la escena del juego de Scorpion (`game.tscn`).

**1. Agregar el nodo.** Agregar a `Game` un `WorldEnvironment` llamado `PostProcessing`. En **Environment**, elegir **New Environment**:

![Post Procesing](../images/Imagenes-Iluminacion/image18.png)

**2. Configurarlo.** Desplegar el `Environment` y configurar:

1. **Background → Mode** en `Canvas`, para que el efecto se aplique sobre el juego 2D.
2. **Glow** en **Activado**.
3. Los parámetros del glow: **Intensity** `0.8`, **Strength** `0.9` y **Blend Mode** `Additive`.

![Post Procesing](../images/Imagenes-Iluminacion/image19.png)

Al ejecutar con **F6**, las zonas más claras del juego brillan.

La calidad del glow depende de **Project Settings → Rendering → Environment → Glow → Upscale Mode**. Por defecto ya está en `Bicubic`, que se ve suave; `Linear` es más rápido pero se ve en bloques, y es el que se usa en móviles.

![Post Procesing](../images/Imagenes-Iluminacion/image20.png)

## Cambiar un efecto desde código

Los efectos se pueden activar y ajustar desde un script, por ejemplo para que el glow aparezca en un momento del juego. Agregarle a `PostProcessing` un script llamado `post_pro.gd`:

```gdscript
extends WorldEnvironment

func _ready():
	environment.glow_enabled = true
	environment.glow_intensity = 2.0
	environment.glow_strength = 2.0
```

Al ejecutar, el glow arranca más fuerte que el configurado en el **Inspector**.

## Posprocesado en una zona

Godot no tiene "volúmenes" de posprocesado: el `WorldEnvironment` afecta a toda la escena. Para que un efecto aparezca solo en una zona, se puede usar un `Area3D` que lo active cuando entra el jugador y lo desactive cuando sale. Se prueba en la escena `Iluminacion3D` de [Luces 3D](luces-3d.md), que ya tiene el `Player` y el `WorldEnvironment` `EntornoMundial`.

**1. Crear la zona.** Agregar a `Iluminacion3D` un `Area3D` con un `CollisionShape3D` hijo. En **Shape**, elegir **New BoxShape3D** y ubicar el `Area3D` donde se quiere el efecto, en un lugar por donde camine el jugador.

**2. Agregar el script.** Agregarle al `Area3D` este script:

```gdscript
extends Area3D

@export var world_environment: WorldEnvironment
var env: Environment

func _ready() -> void:
	env = world_environment.environment
	env.glow_enabled = false
	body_entered.connect(_on_area_body_entered)
	body_exited.connect(_on_area_body_exited)

func _on_area_body_entered(body):
	if body.name == "Player":
		print("entró")
		env.glow_enabled = true

func _on_area_body_exited(body):
	if body.name == "Player":
		print("salió")
		env.glow_enabled = false
```

**3. Asignar el entorno.** Seleccionar el `Area3D` y, en **World Environment** del **Inspector**, elegir `EntornoMundial`.

Al ejecutar, el glow se activa cuando el `Player` entra en la zona y se apaga cuando sale. Si no se nota, subir **Glow → Intensity** o bajar **HDR Threshold** en el `Environment`.

## Para seguir aprendiendo

- [Fundamentos del rendering en las películas de Pixar](https://es.khanacademy.org/partner-content/pixar/rendering/rendering1/v/overview-rendering): un curso de Khan Academy sobre cómo se calcula la luz y el color de cada pixel (en español).

## Proyecto terminado

Los proyectos del capítulo terminados, el juego 2D y las escenas 3D: [Proyecto terminado](https://drive.google.com/file/d/1Fv7KrVm81xAW5vLH7CXxhHF4tZwsTMgu/view?usp=sharing).
