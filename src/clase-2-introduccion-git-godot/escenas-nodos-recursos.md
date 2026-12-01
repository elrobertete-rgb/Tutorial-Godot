# Armar una escena

## Jerarquía de nodos

Dentro de una escena, los nodos se organizan en forma de árbol: cada nodo puede tener un nodo padre y, a la vez, uno o varios nodos hijos. Esta relación es importante porque los nodos hijos heredan ciertas propiedades del padre (por ejemplo, su posición) y porque el orden del árbol define cómo se dibujan y se recorren los elementos de la escena.

![Jerarquía de nodos](../images/img-clase2/diapo43.png)

## Res://

`res://` es la ruta que usa Godot para referenciar los archivos dentro de tu proyecto (texturas, scripts, escenas, etc.), sin importar en qué carpeta de tu computadora esté guardado el proyecto. Esto te permite consultar fácilmente esos recursos.

![Res](../images/img-clase2/diapo44.png)

## Nodos

Un nodo es la unidad básica con la que armás cualquier cosa en Godot: un personaje, un botón de menú, una luz, un sonido, etc. Cada nodo cumple una función específica y tiene sus propias propiedades, que podés ajustar desde el Inspector. Combinando varios nodos dentro de una escena es como armás objetos más complejos.

![Nodos](../images/img-clase2/diapo45.png)

## Objetos físicos

Los objetos físicos son nodos que le permiten a Godot detectar colisiones y aplicar física a tu juego, como gravedad o rebotes. Gracias a ellos, un personaje puede chocar contra una pared, caer al piso o detectar cuándo toca a un enemigo.

![Objetos físicos](../images/img-clase2/diapo46.png)

## Malla

Una malla (o _Mesh_) es la geometría que le da forma visual a un objeto 3D: es, básicamente, el "molde" que definen sus caras, bordes y vértices. Godot trae varios tipos de mallas ya armadas para que no tengas que crear la geometría desde cero.

![Malla](../images/img-clase2/diapo47.png)

## BoxMesh

`BoxMesh` es un tipo de malla con forma de caja o cubo, lista para usar. Es una de las formas más simples para empezar a probar objetos 3D en tu escena.

![BoxMesh](../images/img-clase2/diapo48.png)

## Organización

**Buena práctica:** Debemos ser ordenados con los res:// y nombrarlos bien.
![Organización](../images/img-clase2/diapo49.png)
