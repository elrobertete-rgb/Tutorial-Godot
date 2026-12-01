# Tutorial de Expresiones Lambda en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Entender qué son las funciones anónimas (lambdas) en GDScript.
> - Usar lambdas para conectar signals y ejecutar lógica puntual.
> - Aplicar lambdas sobre arrays con `map`, `filter` y `reduce`.
>
> **Requisitos previos:** conocer variables, funciones y arrays en GDScript (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)).

## ¿Qué son las expresiones Lambda?

Las expresiones lambda en Godot son funciones anónimas, es decir, funciones que no tienen nombre y se definen directamente en el lugar donde se necesitan.

Se utilizan principalmente para tareas cortas, como manejar eventos (signals), transformar datos o ejecutar lógica puntual sin necesidad de crear una función separada.

Las principales ventajas del uso de expresiones Lambda son:

- **Código limpio**, ya que permite escribir lógica sin crear funciones separadas, y de esta forma se evita llenar el script con funciones pequeñas que solo se usan una vez.
- **Flexibilidad**, ya que en Godot las lambdas se tratan como cualquier otra variable. Es decir, es posible meterlas dentro de diccionarios, pasarlas como argumentos a otras funciones, o guardarlas en arrays para ejecutarlas en cola.

## Cómo probar los ejemplos

Todos los ejemplos del capítulo son de código y muestran su resultado en la consola:

1. Creá una escena nueva con un nodo `Node` como raíz.
2. Hacé clic derecho sobre el nodo → **Attach Script** y tocá **Create**.
3. Pegá el ejemplo debajo de `extends Node`, reemplazando el ejemplo anterior.
4. Ejecutá la escena con F6 y mirá el resultado en el panel **Output**.

## Sintaxis Básica

La sintaxis básica de las funciones Lambda se compone de la siguiente forma:

- Palabra clave `func`
- Parámetros entre paréntesis
- Operador `->` (opcional para indicar el tipo de retorno)
- Cuerpo de la función

Como ejemplo, vamos a ver una función lambda usada para calcular daño a partir de un valor base y aplicando un multiplicador:

![Lambda](../images/Imagenes-lambda/Imagen1.png)

## ¿Qué significa que sean Callable?

En Godot, `Callable` es un tipo de objeto que representa a una función. Cualquier función en GDScript, sea normal o lambda, se almacena y transporta como un objeto `Callable`.

Al ser un objeto de este tipo, para ejecutar el código que contienen las funciones lambda se debe usar el método `.call()`.

Volviendo al ejemplo anterior, vamos a ver cómo se ejecuta la función:

```gdscript
var calcular_daño = func(base: int, multiplicador: float) -> int:
	var final = base * multiplicador
	return int(final)

func _ready() -> void:
	print(calcular_daño.call(2, 1.5))
```

```text
3
```

- **`calcular_daño`:** una variable que guarda la lambda.
- **`.call(2, 1.5)`:** ejecuta la lambda con los valores entre paréntesis: `2`, un `int`, y `1.5`, un `float`. La consola muestra el resultado, lo que demuestra que se llamó a la función con éxito.

## Lambdas como argumentos (Callbacks)

Un callback es una función que se pasa como argumento a otra función para que esta última la ejecute cuando termine una tarea o cuando ocurra un evento.

Los callbacks permiten que un sistema sea flexible y reutilizable, ya que una función puede delegar parte de su comportamiento a otra función que recibe como parámetro.

Como ejemplo, vamos a ver una función que aplica un efecto a un personaje. Qué efecto se aplica lo decide la lambda que recibe:

```gdscript
func aplicar_efecto(objetivo: String, efecto: Callable) -> void:
	print("Aplicando efecto a ", objetivo)
	efecto.call(objetivo)

func _ready() -> void:
	aplicar_efecto("Enemigo", func(nombre):
		print(nombre, " quedó congelado")
	)
	aplicar_efecto("Jugador", func(nombre):
		print(nombre, " recuperó vida")
	)
```

```text
Aplicando efecto a Enemigo
Enemigo quedó congelado
Aplicando efecto a Jugador
Jugador recuperó vida
```

- **`aplicar_efecto()`:** recibe el nombre de un personaje y un `Callable`, y ejecuta este último con `call()`.
- **Las dos lambdas:** se la llama dos veces con lambdas distintas, así que la misma función hace cosas diferentes.

## Lambdas con `connect()` en signals

Una de las aplicaciones más comunes de las lambdas en Godot es utilizarlas como callbacks de signals. En lugar de conectar una señal a una función ya existente, se puede conectar directamente una función anónima.

**Ventajas**:

- Se evita la creación de funciones auxiliares adicionales para acciones cortas que suceden solo una vez.
- Si la señal envía argumentos, la lambda puede recibirlos.

A continuación veremos un ejemplo donde ambas ventajas pueden verse en acción:

```gdscript
signal moneda_recogida(valor: int)

func _ready() -> void:
	moneda_recogida.connect(func(valor):
		print("Recogiste una moneda de ", valor)
	)
	moneda_recogida.emit(10)
	moneda_recogida.emit(50)
```

```text
Recogiste una moneda de 10
Recogiste una moneda de 50
```

- **`moneda_recogida`:** una señal propia del script, que envía el valor de la moneda.
- **`connect()`:** le conecta una lambda que recibe ese valor en el parámetro `valor`.
- **`emit()`:** cada vez que se emite la señal, la lambda se ejecuta automáticamente.

## bind(): Callables con argumentos fijos

El método `bind()` crea una copia de un `Callable` que ya trae algunos argumentos cargados. Así se puede guardar o conectar una función junto con los datos que necesita:

```gdscript
signal moneda_recogida(valor: int)

func elegir_nivel(numero: int) -> void:
	print("Elegiste el nivel ", numero)

func sumar_puntos(valor: int, jugador: String) -> void:
	print(jugador, " sumó ", valor, " puntos")

func _ready() -> void:
	var nivel_2 = elegir_nivel.bind(2)
	nivel_2.call()
	var nivel_3 = func(): elegir_nivel(3)
	nivel_3.call()
	moneda_recogida.connect(sumar_puntos.bind("Jugador 1"))
	moneda_recogida.emit(10)
```

```text
Elegiste el nivel 2
Elegiste el nivel 3
Jugador 1 sumó 10 puntos
```

- **`elegir_nivel.bind(2)`:** guarda el argumento, así que al llamar con `call()` no hace falta pasarlo.
- **`func(): elegir_nivel(3)`:** hace lo mismo con una lambda.
- **`sumar_puntos.bind("Jugador 1")`:** con señales, primero llegan los datos de la señal y después los de `bind()`. La señal envía `10` y `bind()` agrega `"Jugador 1"`, por eso `sumar_puntos()` recibe los dos.

`bind()` y las lambdas sirven para lo mismo. `bind()` conviene cuando la función ya existe y solo hay que fijarle un dato; la lambda, cuando hace falta escribir una lógica nueva y corta. Por ejemplo, los botones del osciloscopio del capítulo [Audio Procedural](../clase-28-audio-procedural/oscilloscope.md) usan lambdas para pasarle a cada botón su número de onda, y también podrían usar `_set_wave_type.bind(0)`.

## Lambdas guardadas en diccionarios

Como las lambdas se tratan como cualquier otra variable, se pueden guardar en un diccionario y ejecutar por su nombre:

```gdscript
var acciones = {
	"saltar": func(): print("¡El personaje salta!"),
	"atacar": func(): print("¡El personaje ataca!"),
	"curar": func(): print("¡El personaje se cura!"),
}

func _ready() -> void:
	ejecutar("atacar")
	ejecutar("curar")
	ejecutar("volar")

func ejecutar(nombre: String) -> void:
	if acciones.has(nombre):
		acciones[nombre].call()
	else:
		print("No existe la acción ", nombre)
```

```text
¡El personaje ataca!
¡El personaje se cura!
No existe la acción volar
```

Esto sirve para elegir qué hacer según un texto (un comando, una tecla configurada o el estado de un enemigo) sin escribir una cadena larga de `if`. Para agregar una acción nueva alcanza con sumar una línea al diccionario.

## Captura de Variables (Closure)

Las capturas de variables (closures) ocurren cuando una función lambda utiliza variables que fueron declaradas fuera de ella.

La lambda no solo las usa, sino que también las conserva en memoria, permitiendo acceder a esos valores incluso después de que la función original haya terminado.

**Ventajas**:

- Permite conservar información para usarla posteriormente.
- Evita crear variables globales o de clase innecesarias.
- Resulta útil para efectos temporales, temporizadores y callbacks.

En el siguiente ejemplo, se aplica un aumento de velocidad durante 5 segundos, como si el jugador tomara una poción:

```gdscript
var velocidad := 150.0

func aplicar_pocion_velocidad() -> void:
	var velocidad_anterior = velocidad
	velocidad *= 2
	print("Velocidad aumentada a: ", velocidad)
	get_tree().create_timer(5.0).timeout.connect(func():
		velocidad = velocidad_anterior
		print("El efecto terminó. Velocidad restaurada a: ", velocidad)
	)

func _ready() -> void:
	aplicar_pocion_velocidad()
```

En la consola se ve primero el aumento y, 5 segundos después, la velocidad restaurada:

```text
Velocidad aumentada a: 300.0
El efecto terminó. Velocidad restaurada a: 150.0
```

- **`velocidad_anterior`:** guarda la velocidad original antes de aplicar el efecto. Se declara fuera de la lambda.
- **`velocidad *= 2`:** aplica el efecto: duplica la velocidad.
- **La lambda del timer:** captura `velocidad_anterior`; eso es el closure. Aunque `aplicar_pocion_velocidad()` ya terminó, cuando pasan los 5 segundos la lambda todavía puede usar esa variable y restaura la velocidad original.

Algo importante a tener en cuenta es que la lambda guarda una **copia** de las variables locales que usa, en el momento en que se crea. Si después la variable cambia afuera, la lambda sigue viendo el valor que tenía al crearse:

```gdscript
func _ready() -> void:
	var contador = 1
	var mostrar = func(): print("Contador: ", contador)
	contador = 5
	mostrar.call()
```

```text
Contador: 1
```

- Con arrays, diccionarios u objetos es distinto: la lambda comparte su contenido, así que los cambios dentro de ellos sí se ven.
- Las variables del script, como `velocidad` en el ejemplo de la poción, no son locales: la lambda siempre las lee con su valor actual.
