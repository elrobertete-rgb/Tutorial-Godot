# POO, clases y objetos

En la Programación Orientada a Objetos se analiza el problema identificando objetos, sus características, sus comportamientos y la forma en la que se relacionan entre sí.

## Pasos para entender correctamente el paradigma orientado a objetos

1. Observo el mundo, o mi GDD, en forma sistémica.

2. Analizo los objetos:
   - Cómo son.
   - Qué hacen.
   - Cómo se comunican entre sí.
   - Cómo están relacionados.
3. Luego obtengo las abstracciones para mi sistema y las implemento como clases.

## Clases y objetos

Las clases poseen responsabilidades específicas y pueden ser vistas como moldes, con sus propiedades y métodos. Los objetos son instancias de una clase y colaboran para lograr un objetivo.

En el contexto de Godot, debemos instanciar los objetos necesarios de acuerdo al diseño del juego.

Los objetos tienen:

- Identidad.
- Estado.
- Comportamiento.

También existen relaciones entre objetos, como:

- Agregación.
- Generalización.
- Uso.

## Definir una clase

```gdscript
class_name Personaje

var nombre: String
var vida: int

func _init(n: String, v: int) -> void:
    nombre = n
    vida = v

func pegar(a_personaje: Personaje) -> void:
    a_personaje.vida -= 10
```

- **`class_name Personaje`:** el nombre de la clase.
- **`nombre` y `vida`:** las propiedades.
- **`_init()`:** el constructor. Se ejecuta al instanciar el personaje con `Personaje.new()`.
- **`pegar()`:** un método. Recibe un personaje y le saca `10` de vida.

Todos los `Personaje` que se instancian tendrán un nombre y una vida que habrá que especificar al inicio por su constructor, y sabrán pegar.

Las propiedades también pueden exponer cualquier tipo de objeto.

`pegar()` es público. Si fuera privado, se escribiría `_pegar()` y solo se podría invocar desde los métodos de `Personaje`.

## Instanciar un objeto

Get y Set de propiedades e invocación de métodos.

```gdscript
func _ready():
    var p1 = Personaje.new("Ryu", 100)
    var p2 = Personaje.new("Ken", 90)

    p1.nombre = "Chun-Li"

    p1.pegar(p2)
    print(p2.nombre, " tiene ", p2.vida, " de vida")
```

- **`p1` y `p2`:** dos variables de tipo `Personaje`.
- **`Personaje.new()`:** crea un objeto nuevo.
- **`p1.nombre = "Chun-Li"`:** cambia el valor de la propiedad `nombre` de `p1`.
- **`p1.pegar(p2)`:** invoca el método `pegar()` de `p1`; `p2` es el personaje que recibe el golpe.
- **`print()`:** muestra en consola las propiedades de `p2`.

## ¿Sobreescritura del ToString()?

En GDScript los objetos no imprimen automáticamente sus propiedades cuando se usa `print()`.

Para imprimir información personalizada al imprimir una instancia, se puede definir un método propio.

```gdscript
func _to_string() -> String:
    return "Mi nombre es: %s" % nombre

print(p1)
```

Esto no es una sobreescritura real ya que GDScript no tiene herencia desde `Object` de esa forma, pero es útil para representar una instancia como texto.

En Godot no existe `To_String()` sino que se usa `str(variable_a_convertir)`.

Es una buena práctica para organizar código orientado a objetos y simular comportamientos de polimorfismo.
