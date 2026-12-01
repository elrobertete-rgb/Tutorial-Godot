# Variables y tipos

## ¿Que es una variable?

Una variable es una zona en memoria que contiene un valor.

Las variables pueden ligarse a un nombre y a un tipo.

Todos los lenguajes tienen un sistema de tipos y la comprobación de esos tipos se puede hacer en compilación, mediante tipado estático, o en ejecución, mediante tipado dinámico.

## Declaración de variables

Declaro una variable llamada `numero` cuyo valor es `10` y establezco de forma explícita el tipo de la variable.

```gdscript
var numero: int = 10
```

- **`var`:** indica que se declara una variable.
- **`numero`:** el nombre de la variable.
- **`int`:** el tipo de dato, entero.
- **`10`:** el valor asignado.

**Mostrar en consola el valor de una variable**

```gdscript
var numero: int = 10
print(numero)
```

**Mostrar en consola el resultado de la suma de dos variables**

```gdscript
var numero1: int = 3
var numero2: int = 4
print(numero1 + numero2)
```

## Variables públicas y privadas

**Variables públicas**

```gdscript
var numero: int
```

Se simboliza poniendo directamente el nombre.

**Variables privadas**

```gdscript
var _numero: int
```

Se simboliza con un `_` antes del nombre.
