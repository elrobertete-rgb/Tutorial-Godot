# Estructuras de datos

## Array

Como agregar elementos y mostrarlos en consola.

```gdscript
var nombres_personajes: Array = []

nombres_personajes.append("Squall")
nombres_personajes.append("Rinoa")
nombres_personajes.append("Zell")
nombres_personajes.append("Quistis")
nombres_personajes.append("Selphie")

for nombre in nombres_personajes:
    print(nombre)
```

- **`nombres_personajes`:** una variable de tipo `Array`.
- **`append()`:** agrega un elemento al final del array.
- **`for`:** recorre el array completo, sin importar cuántos nombres tenga.

## Pila y cola

Una pila y una cola son estructuras de datos que permiten organizar elementos de diferentes formas.
![Pila vs Cola](../images/img-clase3/diapo13.png)

## Pila

Una pila, o stack, trabaja con el criterio **LIFO**:

```txt
Last In, First Out
```

Es decir, el último elemento en entrar es el primero en salir.

```gdscript
var pila: Array = []

pila.append(1)
pila.append(2)
pila.append(3)
pila.append(4)
pila.append(5)

pila.pop_back()
pila.pop_back()

print("Cantidad de elementos en la pila: ", pila.size())

for i in range(1, 6):
    print("¿Tiene la pila el elemento %d? %s" % [i, pila.has(i)])
```

- **`append()`:** es el push: agrega un elemento al final de la pila.
- **`pop_back()`:** es el pop: saca el último elemento. Acá se sacan el 5 y el 4.
- **`size()` y `has()`:** devuelven la cantidad de elementos y si la pila tiene un elemento determinado.

## Cola

Una cola, o queue, trabaja con el criterio **FIFO**:

```txt
First In, First Out
```

Es decir, el primer elemento en entrar es el primero en salir.

```gdscript
var cola: Array = []

cola.append(1)
cola.append(2)
cola.append(3)
cola.append(4)

cola.pop_front()
cola.pop_front()

for numero in cola:
    print(numero)

print("Cantidad de objetos en cola: ", cola.size())

for i in range(1, 5):
   print("¿Tiene la cola el %d? %s" % [i, cola.has(i)])
```

- **`append()`:** es el enqueue: agrega un elemento al final de la cola.
- **`pop_front()`:** es el dequeue: saca el primer elemento. Acá se sacan el 1 y el 2.

## Diccionario

Como agregar elementos y mostrarlos en consola.

```gdscript
var mi_diccionario: Dictionary = {
    "Poción": 200,
    "Espada": 850,
    "Escudo": 460
}

print("El diccionario posee ", mi_diccionario.size(), " elementos.")

for clave in mi_diccionario.keys():
    print(clave, "-", mi_diccionario[clave])

print("El precio de una espada es: ", mi_diccionario["Espada"])
```

- **`size()`:** devuelve la cantidad de elementos del diccionario.
- **`keys()`:** devuelve todas las claves, para recorrer el diccionario y mostrar cada elemento.
- **`mi_diccionario["Espada"]`:** devuelve el valor de una clave específica.

## Estructuras de datos no lineales

Las estructuras de datos no lineales no organizan los elementos de manera secuencial.

Ejemplos:

- Árboles.
- Grafos.

## Árboles

![Árboles](../images/img-clase3/diapo11.png)

## Grafos

![Grafos](../images/img-clase3/diapo12.png)
