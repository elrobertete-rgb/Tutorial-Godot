# Polimorfismo e input

## Polimorfismo

El polimorfismo implica responder de una forma distinta ante un mismo comportamiento.

Ejemplo:

Una `CuentaBancaria` permite `extraer()`, pero en su subclase `CajaDeAhorro` hay que implementar que no te deje extraer si va a quedar un número negativo.

En cambio, en la subclase `CuentaCorriente`, hay que implementar que se pueda `extraer()` y dejar un número negativo porque una cuenta corriente permite que un cliente le deba al banco hasta cierto monto.

Es importante destacar que el concepto de polimorfismo está atado a la comprobación de tipos en tiempo de ejecución. El programa no sabe de antemano cuál será el tipo de `CuentaBancaria` de la que extraerá y por ende, cómo tiene que comportarse.

El polimorfismo existe gracias al late binding (o "enlace tardío"): esto significa que las variables se enlazan con su tipo recién durante la ejecución, no antes.

## Recurso complementario

El siguiente video complementa la explicación de polimorfismo con otro ejemplo y una mirada más visual del concepto:

<iframe width="560" height="315"
src="https://www.youtube.com/embed/kkSfvwctJ8A"
title="Video"
frameborder="0"
allowfullscreen>
</iframe>

## Método estático

```gdscript
func _ready():
    print(Personaje.saludo_generico())

static func saludo_generico() -> String:
    return "Hola, saludo desde la clase Personaje"
```

- **`static`:** define un método estático.
- **`Personaje.saludo_generico()`:** se invoca desde la clase `Personaje`, sin necesidad de instancias como `p1` o `p2`.

## Ejecutar comportamiento según teclado

```gdscript
var p1 = Personaje.new("Ryu", 1000)
var p2 = Personaje.new("Ken", 1000)

func _input(event):
    if event.is_action_pressed("ui_up"):
        print("Jugador presionó la tecla W")
        p1.pegar(p2)
        print(p2.nombre + " --- " + str(p2.vida))
```

- **`p1` y `p2`:** se instancian una sola vez en el script `Aprendiendo`, fuera de las funciones, y se pueden usar desde cualquiera de ellas.
- **`_input(event)`:** detecta entradas del jugador.
- **`ui_up`:** una acción asociada por defecto a la tecla `W`.

Puede ser cambiada desde:

```txt
Project → Project Settings → Input Map
```

## Para seguir aprendiendo

- [Tipos de datos en GDScript](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html#data-types): la documentación de Godot sobre los tipos de variables (en inglés).
