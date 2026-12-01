# Procedimientos y funciones

Un procedimiento es un *conjunto de instrucciones* para realizar una tarea particular.

Una función es lo mismo que un procedimiento con la diferencia que *devuelve un valor* y ambos pueden recibir parámetros.

En POO (Programación Orientada a Objetos) se utiliza el término “método” tanto para funciones como procedimientos.

## Ejemplo procedimiento 1

```gdscript
func _ready() -> void:
    _saludar()

func _saludar() -> void:
    print("Hola mundo!")
```

- **`_saludar()`:** un procedimiento que se invoca dentro de `_ready()`.
- **`void`:** indica que no devuelve nada.

## Ejemplo procedimiento 2

```gdscript
func _ready() -> void:
    _multiplicar(9, 9)

func _multiplicar(x: int, y: int) -> void:
    print(x * y)
```

- **`_multiplicar(x: int, y: int)`:** recibe dos números enteros como parámetros, los multiplica y muestra el resultado en pantalla.
- **`_multiplicar(9, 9)`:** se invoca pasándole los dos números.

## Ejemplo función

```gdscript
func _ready():
    print(dame_numero_elevado_al_cubo(2))

func dame_numero_elevado_al_cubo(numero: int) -> int:
    return numero * numero * numero
```

- **`dame_numero_elevado_al_cubo(2)`:** se invoca la función pasándole `2` como parámetro, y se imprime en pantalla lo que devuelve.
- **`return`:** indica lo que devuelve la función.
- **`-> int`:** indica el tipo de dato que devuelve.
