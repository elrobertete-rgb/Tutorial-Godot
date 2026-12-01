# Funciones Lambda para Arrays

Los arrays tienen métodos que reciben una lambda para recorrerlos sin escribir un `for`: `map()`, `filter()`, `reduce()`, `any()`, `all()`, `find_custom()` y `sort_custom()`.

Los ejemplos de este archivo usan una clase sencilla para representar monedas, con una variable `valor`. Pegala debajo de `extends Node`, antes del `_ready()` de cada ejemplo:

```gdscript
class Coin:
	var valor := 0
```

## Función MAP

La función `map()` permite recorrer todos los elementos de un array y generar un nuevo array transformado a partir de ellos. Para definir cómo se transforma cada elemento, se utiliza una expresión lambda.

```gdscript
func _ready() -> void:
	var monedas_recogidas = [Coin.new(), Coin.new(), Coin.new()]
	monedas_recogidas[0].valor = 10
	monedas_recogidas[1].valor = 50
	monedas_recogidas[2].valor = 25
	var monedas_MAP = monedas_recogidas.map(func(moneda):
		return moneda.valor * 100
	)
	print(monedas_MAP)
```

**Salida en consola**:

```text
[1000, 5000, 2500]
```

- **`map()`:** pasa cada moneda del array a la lambda, en el parámetro `moneda`.
- **`return moneda.valor * 100`:** el valor transformado de cada moneda.
- **`monedas_MAP`:** el array nuevo, cargado con los resultados. El array original no cambia.

## Función FILTER

La función `filter()` se usa para crear un nuevo array con solo los elementos que cumplen una condición. A diferencia de `map()`, que transforma, `filter()` selecciona o descarta elementos. La condición se establece mediante una expresión lambda que devuelve `true` para conservar un elemento o `false` para excluirlo.

```gdscript
func _ready() -> void:
	var monedas_original = [Coin.new(), Coin.new(), Coin.new()]
	monedas_original[0].valor = 10
	monedas_original[1].valor = 50
	monedas_original[2].valor = 25

	var monedas_FILTER = monedas_original.filter(func(moneda):
		return moneda.valor > 10
	)
	for moneda in monedas_FILTER:
		print("Moneda de valor ", moneda.valor)
```

**Salida en consola**:

```text
Moneda de valor 50
Moneda de valor 25
```

- **`return moneda.valor > 10`:** la condición: la lambda devuelve `true` para las monedas que valen más de 10.
- **`monedas_FILTER`:** el array nuevo, solo con las monedas que cumplen la condición.

## Función REDUCE

La función `reduce()` permite recorrer un array y combinar todos sus elementos para obtener un único resultado. Para ello, utiliza una expresión lambda que recibe un acumulador y el elemento actual del recorrido.

```gdscript
func _ready() -> void:
	var moneda_original = [Coin.new(), Coin.new(), Coin.new()]
	moneda_original[0].valor = 10
	moneda_original[1].valor = 50
	moneda_original[2].valor = 25
	var valor_total = moneda_original.reduce(func(acumulador, moneda):
		return acumulador + moneda.valor
	, 0)
	print("Valor total:", valor_total)
```

**Salida en consola**:

```text
Valor total:85
```

- **`acumulador`:** guarda el resultado parcial. Empieza en `0`, el segundo argumento de `reduce()`.
- **`moneda`:** el elemento actual del array.
- **`return acumulador + moneda.valor`:** suma el valor de la moneda al acumulador; ese resultado se usa en la vuelta siguiente. Al final, `valor_total` tiene la suma de las 3 monedas.

El uso de `reduce()` permite obtener totales, promedios o estadísticas de un array sin escribir bucles manuales, centralizando la lógica de acumulación en una única expresión lambda.

## Funciones ANY, ALL y FIND_CUSTOM

Estas tres funciones también reciben una lambda que devuelve `true` o `false`, pero en lugar de armar un array nuevo, responden una pregunta sobre el array:

- `any()` devuelve `true` si **al menos un** elemento cumple la condición.
- `all()` devuelve `true` si **todos** los elementos la cumplen.
- `find_custom()` devuelve la posición del **primer** elemento que la cumple, o `-1` si ninguno la cumple.

```gdscript
func _ready() -> void:
	var monedas = [Coin.new(), Coin.new(), Coin.new()]
	monedas[0].valor = 10
	monedas[1].valor = 50
	monedas[2].valor = 25
	print(monedas.any(func(moneda): return moneda.valor > 40))
	print(monedas.all(func(moneda): return moneda.valor >= 5))
	print(monedas.find_custom(func(moneda): return moneda.valor > 20))
```

**Salida en consola**:

```text
true
true
1
```

- **`any()`:** pregunta si alguna moneda vale más de 40. La de 50 sí, así que da `true`.
- **`all()`:** pregunta si todas valen al menos 5. Las tres cumplen, así que también da `true`.
- **`find_custom()`:** busca la posición de la primera moneda que vale más de 20. Es la de 50, en la posición `1`, porque las posiciones empiezan en 0.

## Lambdas con sort_custom()

El método `sort_custom()` permite ordenar los elementos de un array utilizando un criterio definido por el desarrollador. Para esto, recibe una función de comparación que indica qué elemento debe ubicarse antes que otro.

Las expresiones lambda son especialmente útiles en este contexto, ya que permiten definir el criterio de ordenamiento directamente en la llamada a `sort_custom()`, sin necesidad de crear una función auxiliar.

El uso de `sort_custom()` tiene como ventaja que mantiene la lógica de comparación junto al código que realiza el ordenamiento.

Algo que se debe tener en cuenta es que el algoritmo que usa Godot para `sort_custom()` es inestable (internamente usa Heap Sort). Esto significa que si dos elementos son exactamente iguales en su criterio de ordenamiento, Godot podría cambiar su orden relativo original.

**Ejemplo 1: ordenar monedas por valor.**

Se ordenan las monedas en un array desde la de mayor valor hasta la de menor valor, permitiendo priorizar las recompensas más importantes.

```gdscript
func _ready() -> void:
	var monedas = [
		Coin.new(),
		Coin.new(),
		Coin.new()
	]
	monedas[0].valor = 10
	monedas[1].valor = 50
	monedas[2].valor = 25
	monedas.sort_custom(func(a, b):
		return a.valor > b.valor
	)
	for moneda in monedas:
		print(moneda.valor)
```

**Salida en consola**:

```text
50
25
10
```

- **`return a.valor > b.valor`:** si la moneda `a` vale más que la `b`, va antes en el array. Así quedan ordenadas de mayor a menor valor.

**Ejemplo 2: ordenar monedas por distancia al jugador.**

Se ordenan las posiciones de las monedas desde la que está más cerca del jugador hasta la que está más alejada.

```gdscript
func _ready() -> void:
	var posicion_jugador = Vector2(0, 0)
	var monedas = [Vector2(72, 39), Vector2(-8, 39), Vector2(-23, 23)]
	monedas.sort_custom(func(a, b):
		return posicion_jugador.distance_to(a) < posicion_jugador.distance_to(b)
	)
	for moneda in monedas:
		print(moneda, " Distancia: %.1f" % posicion_jugador.distance_to(moneda))
```

**Salida en consola**:

```text
(-23.0, 23.0) Distancia: 32.5
(-8.0, 39.0) Distancia: 39.8
(72.0, 39.0) Distancia: 81.9
```

- **`monedas`:** las posiciones de las monedas en el nivel.
- **`distance_to()`:** la moneda que está más cerca del jugador va antes, así que quedan ordenadas de la más cercana a la más alejada.

## Cuando NO usar lambdas

- **Cuando la lógica es muy compleja o extensa**: las lambdas están pensadas para tareas pequeñas y concisas. Si la lambda tiene más de 5 o 6 líneas de código, se está violando el principio de legibilidad.
Si la lógica requiere condicionales complejos, bucles largos o múltiples variables, es mejor crear una función tradicional.
- **Cuando se necesita reutilizar la lógica**: la esencia de una lambda es que es "desechable". Si se debe escribir la misma lambda en dos señales distintas o en diferentes partes del código, eso significa que se está duplicando la lógica.
Si la misma lógica aparece varias veces, una función nombrada es más mantenible.
- **Cuando se necesita depurar (Debug) paso a paso**: si ocurre un error dentro de una lambda, el Stack Trace (el rastro del error) a menudo se vuelve confuso o genérico, mostrando que el fallo ocurrió en una función anónima sin dar un nombre claro.
Por este motivo es recomendable no usar lambdas para sistemas críticos propensos a fallos (código de red o físicas complejas, por ejemplo).
- **Cuando forma parte de la lógica principal del juego**: las lambdas son ideales para expresar una acción rápida, pero cuando empiezan a contener la lógica principal de una mecánica, el código se vuelve más difícil de entender porque el comportamiento queda "escondido" dentro de funciones anónimas.
Por este motivo, las lambdas deberían ser detalles pequeños, no el núcleo del comportamiento.
- **En procesos de alto rendimiento (`_process` o `_physics_process`)**: si se crea una lambda dentro de un método que se ejecuta 60 o 120 veces por segundo, se está obligando a Godot a instanciar y destruir un objeto de función constantemente en memoria.
Se debe evitar el uso de lambdas en bucles o funciones que se ejecutan en cada frame.
- **Cuando se necesita desconectar señales de forma dinámica**: para desconectar una señal (`disconnect()`), Godot necesita una referencia exacta a la función que se conectó. Como las lambdas son anónimas, si no se guarda la lambda en una variable, después no se la puede desconectar.
Si la conexión no es permanente (por ejemplo, un menú que se destruye y recrea), se debería usar una función normal con nombre.

## Conclusiones

Las expresiones lambda constituyen una herramienta flexible para la programación en Godot. Usadas de forma apropiada, simplifican tareas comunes y mejoran la claridad del código, aunque deben emplearse con criterio para evitar afectar su legibilidad.

- Las expresiones lambda permiten definir funciones anónimas de forma rápida y concisa.
- Su uso favorece un código más compacto y expresivo cuando la lógica es simple y se utiliza en un único lugar.
- Son objetos de tipo `Callable`, por lo que pueden almacenarse, pasarse como parámetros y ejecutarse dinámicamente.
- Resultan útiles para callbacks, señales, procesamiento de arrays y ordenamiento de elementos.
- Mediante los closures, las lambdas pueden capturar variables de su contexto y utilizarlas posteriormente.
- Para comportamientos complejos, reutilizables o que requieren mantenimiento frecuente, suele ser preferible utilizar funciones con nombre para mejorar la legibilidad y facilitar la depuración.
