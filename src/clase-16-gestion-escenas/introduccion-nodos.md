# Gestión de Escenas en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Crear y organizar escenas y comprender la relación entre nodos y escenas.
> - Entender el patrón Singleton y cómo lo implementa Godot con Autoload.
> - Estructurar un script global (`Game.gd`) y el nodo raíz `App`.
> - Acceder a nodos y realizar cambios de escena.
> - Implementar un `SceneManager` con transiciones personalizadas.
>
> **Requisitos previos:** GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y manejo de escenas/nodos (ver [Sistema de Nodos y TSCN](../clase-34-sistema-nodos/introduccion.md)).

Para entender lo que es una escena primero debemos entender lo que son los nodos. Vamos a hacer una breve definición para entender mejor el tema.

## ¿Qué son los Nodos?

Los nodos son los componentes básicos que nos sirven para construir aplicaciones o juegos.

Al crear una escena, Godot nos ofrece estas opciones para el **nodo raíz**: Escena 2D, Escena 3D, Interfaz de usuario u Otro Nodo.

![Opciones para crear el nodo raíz](../images/img-claseGestionEscenas/01-intro-nodos.png)

Con **Otro Nodo** podemos encontrar todos los tipos de nodos que podemos utilizar. Todos estos son nodos integrados.

![Ventana de Otro Nodo](../images/img-claseGestionEscenas/02-nodos-2d-3d-ui-a.png)

## Nodo Raíz y Jerarquía

Al elegir uno de los nodos, se va a crear un **"Nodo Raíz"**. Será el primer nodo de la jerarquía y esa jerarquía se puede guardar como escena.

![Panel Crear Nodo Raíz](../images/img-claseGestionEscenas/05-jerarquia-tipos.png)

Por ejemplo, si hacemos clic en **"Escena 2D"**, el nodo aparece por defecto con el nombre **"Node2D"**. Se puede cambiar el nombre haciendo clic derecho sobre él → **Renombrar**, por ejemplo, a **"Game"**. Esta va a ser la escena principal del juego, y por ahora tiene un solo nodo.

![Jerarquía simple: escena Game](../images/img-claseGestionEscenas/game.png)

Otro ejemplo: un nodo raíz llamado **"Enemigo"** de tipo `AnimatedSprite2D`, con un `CharacterBody2D` como hijo y, dentro de este, un `CollisionShape2D`.

![Jerarquía del nodo Enemigo](../images/img-claseGestionEscenas/08-jerarquia-enemigo.png)

> En este ejemplo tenemos 3 escenas: **enemigo**, **game** y **personaje**. Se guardaron en una carpeta **"Scenes"** para que esté más ordenado.

![Carpeta Scenes ordenada](../images/img-claseGestionEscenas/06-carpeta-scenes.png)

## Scene Tree o Árbol de Escenas

El Scene Tree es la jerarquía de todos los nodos que están corriendo en el juego, y Godot lo usa para gestionar el bucle de juego. Cada nodo puede tener nodos hijos, y el de más arriba es el nodo raíz.

![Diagrama del Scene Tree / Árbol de Escenas](../images/img-claseGestionEscenas/09-scene-tree-diagrama.png)

## ¿Qué son las Escenas?

Al definir una escena en Godot se define un plano o una planilla de nodos con una estructura específica. Son la forma principal en la que se estructuran y organizan los elementos en Godot.

- Puede ser simple, como un nodo.

  ![Escena simple: un solo nodo](../images/img-claseGestionEscenas/10-escena-game-simple.png)

- Puede ser compleja, como una combinación de varios nodos que trabajan juntos para crear una funcionalidad específica, ya sea en un juego o aplicación.

  ![Escena compleja: varios nodos](../images/img-claseGestionEscenas/12-nodo-raiz-ejemplos.png)

## ¿Qué es un Singleton?

De una clase podés crear todas las instancias que quieras: de una clase `Enemigo` salen diez enemigos, cada uno con su propia vida y posición. A veces conviene lo contrario: que de una clase exista **una sola instancia** y que cualquier parte del programa pueda usarla. Eso es un **Singleton**, un patrón de diseño (una solución conocida a un problema que aparece seguido al programar).

Un Singleton cumple dos condiciones:

- **Instancia única:** existe una sola copia de la clase en todo el programa.
- **Acceso global:** cualquier script puede usarla sin tener que buscarla en el árbol ni recibirla como parámetro.

En un juego sirve para lo que tiene que ser uno solo y estar siempre disponible: el puntaje, la música, la configuración o el sistema de guardado. Si cada nivel tuviera su propio puntaje, al pasar al siguiente se perdería.

## Autoload: el Singleton de Godot

Cuando el juego cambia de escena, Godot saca la escena actual del Scene Tree y pone la nueva en su lugar, y con ella se borran todos sus nodos y variables. Para lo que tiene que sobrevivir a ese cambio, Godot implementa el Singleton con los **Autoload**:

- Se registran en **Project → Project Settings → Globals → Autoload**, eligiendo un script (o una escena) y un nombre.
- Al iniciar el juego, Godot crea una instancia y la agrega como hijo de `root`, al lado de la escena actual. Al cambiar de escena solo se reemplaza la escena; el Autoload sigue ahí.
- Desde cualquier script se usa escribiendo el nombre que le diste.

Por ejemplo, un script `Puntaje.gd` registrado como Autoload con el nombre `Puntaje`:

```gdscript
extends Node

var puntos = 0
```

Desde el script de cualquier escena:

```gdscript
func _ready():
	Puntaje.puntos += 10
	print(Puntaje.puntos)
```

Hay un detalle técnico: Godot no impide crear otra copia de ese script a mano. Por eso su [documentación](https://docs.godotengine.org/en/latest/tutorials/scripting/singletons_autoload.html) aclara que un Autoload **funciona como** un Singleton, pero no lo es en sentido estricto: que haya una sola instancia depende de quien programa.

En la práctica de este capítulo vas a crear tres Autoloads: `Game`, `SceneManager` y `BusdeSeñales`.
