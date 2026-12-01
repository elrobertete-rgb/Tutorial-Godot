# Sintaxis, semántica y depuración

## Sintaxis

La sintaxis es el conjunto de reglas que define la combinación de símbolos correcta para tener un documento o fragmento bien estructurado acorde a un lenguaje de programación.

## Error sintáctico

Si se declarase una variable de esta forma en GDScript, no compilaría:

```gdscript
numero int = 5
```

Se utilizan símbolos válidos del lenguaje, pero su combinación es inválida.

La forma correcta sería:

```gdscript
var numero: int = 5
```

## Semántica

La semántica está relacionada al significado de los programas.

Ejemplo:

```gdscript
var n: int = 5
```

En esa instrucción se define una variable entera de nombre `n` cuyo valor es `5`:

- **`var`:** indica que es una variable.
- **`n`:** el nombre de la variable.
- **`:`:** indica la declaración del tipo.
- **`int`:** el tipo de variable.
- **`=`:** la instrucción de asignación.
- **`5`:** el valor a asignar.

## Misma semántica

Estas dos funciones tienen la misma semántica porque calculan el perímetro de un cuadrado.

```gdscript
func calcular_perimetro_de_un_cuadrado(lado: int) -> int:
    return lado * 4
```

```gdscript
func calcular_perimetro_de_un_cuadrado(lado: int) -> int:
    return lado + lado + lado + lado
```

## Error semántico

Este código no significa calcular un perímetro, aunque se utilicen símbolos válidos y una sintaxis correcta.

```gdscript
func calcular_perimetro_de_un_cuadrado(lado: int) -> int:
    return lado * 154
```

## Error semántico por división

Esto hace que `numero` contenga el resultado de la división de otras dos variables.

```gdscript
var numero: int = 10
var divisor: int = 2
numero = numero / divisor
```

Si el divisor fuera `0`, la semántica sería inválida.

## Excepción

Una excepción es una situación inesperada o excepcional que se produce cuando se ejecuta un programa, impidiendo su flujo normal.

## Depuración en GDScript

La depuración permite encontrar errores durante la ejecución del programa.

En Godot se pueden utilizar breakpoints para detener la ejecución en una línea específica del código.
![Depuración en GDScript](../images/img-clase3/diapo9.png)

## Depuración en Godot

Godot permite visualizar registros de errores y advertencias desde su panel de depuración.
![Depuración en Godot](../images/img-clase3/diapo8.png)
