# Estructuras de control

## Estructura IF

```gdscript
func _ready():
    var vida_restante: int = 100

    if vida_restante > 0:
        print("Personaje puede atacar")
    else:
        print("Personaje se encuentra inutilizado")
```

- **`vida_restante > 0`:** la condición que se evalúa.
- **`if`:** si la condición se cumple, se ejecuta su bloque.
- **`else`:** si no se cumple, se ejecuta este otro bloque.

## Algunos operadores

### Lógicos

- `and`: Y lógico.
- `or`: O lógico.
- `not`: Negación.

### Comparación

- `==`: igual a.
- `!=`: distinto a.
- `>`: mayor a.
- `<`: menor a.

## Estructura For

```gdscript
for x in range(4):
    print("Imprimo el número", x)
```

- **`range(4)`:** genera los números del 0 al 3. `x` empieza en 0, aumenta de a 1 en cada vuelta y el bucle se repite mientras sea menor que 4.

## Estructura Match

```gdscript
func _ready():
    var nombre_personaje: String = "Squall"

    match nombre_personaje:
        "Squall":
            print("Hola, soy Squall, el protagonista.")
        "Rinoa":
            print("Hola, soy Rinoa, la protagonista.")
        "Quistis":
            print("Hola, soy Quistis, la instructora.")
        _:
            print("Hola, soy un personaje común.")
```

- **`match`:** compara un valor con distintos casos posibles y ejecuta el que coincide.
- **`_`:** el caso por defecto, que se ejecuta si no coincide ninguno de los anteriores.
