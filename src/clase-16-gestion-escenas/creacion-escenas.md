# Creación de una Escena en Godot

Para la creación de la escena vamos a abrir una escena nueva (**Escena → Nueva Escena**) y elegir **Escena 2D** como nodo raíz.

Por defecto se crea con el nombre de `Node2D`. Le cambiamos el nombre (clic derecho → **Renombrar**), por ejemplo, a **"Personaje"**.

A esta escena le podemos agregar algunos nodos haciendo clic derecho sobre el nodo → **Añadir Nodo Hijo**:

![Añadir Nodo Hijo](../images/img-claseGestionEscenas/23-agregar-nodos-02.png)

- **AnimatedSprite2D**
- **CharacterBody2D**
- **CollisionShape2D** (con `CharacterBody2D` seleccionado, para que quede como su hijo), entre otros.

Esta escena nos quedaría de la siguiente manera:

![Resultado de los nodos agregados](../images/img-claseGestionEscenas/28-panel-remoto.png)

> **Nota:** En un personaje que se mueve, lo habitual es que `CharacterBody2D` sea el nodo raíz y el sprite y la colisión sean sus hijos, para que se muevan juntos (como en [Tutorial de Movimiento en Godot](../clase-13-movimiento-godot/introduccion.md)).

## Organizar en Carpetas

Podemos crear en la parte **"Sistema de Archivos"** una carpeta que se llame **"Scenes"** (clic derecho sobre `res://` → **Crear Nuevo → Carpeta**). Acá es donde se van a guardar todas las escenas que vamos a crear.

![Crear Nuevo → Carpeta](../images/img-claseGestionEscenas/19-guardar-escena-boton.png)

Ahora sí podemos guardar la escena **"Personaje"** seleccionando en la barra superior la opción **"Escena"** y luego **Guardar Escena**.

![Escena → Guardar Escena](../images/img-claseGestionEscenas/18-carpeta-scenes-crear.png)

Buscamos la carpeta **"Scenes"** que creamos y le damos a guardar.

![Elegir la carpeta Scenes al guardar](../images/img-claseGestionEscenas/20-buscar-carpeta-scenes.png)

Y ya tenemos la escena de **"Personaje"** creada. Nos aparecerá con la extensión `.tscn`.

![Escena Personaje guardada con extensión .tscn](../images/img-claseGestionEscenas/21-escena-guardada-tscn.png)

Además de usar carpetas, podemos organizarlas **por colores**: clic derecho sobre una carpeta → **Establecer Color de Carpeta…** y elegimos un color. Así, por ejemplo, las carpetas de escenas y las de scripts se distinguen de un vistazo.

![Cambiar color carpetas](../images/img-claseGestionEscenas/SetColorCarpeta.gif)

## Ver el Árbol de Escenas en Ejecución

Para ver la estructura de árbol mientras el juego corre:

1. Creamos otra escena con **Escena 2D**, la renombramos a **"Game"** y la guardamos en **"Scenes"**.
2. Arrastramos `personaje.tscn` desde el **Sistema de Archivos** sobre el nodo **Game**. Así la escena Personaje queda dentro de Game.
3. Ejecutamos el juego con `F5`. Si pregunta por la escena principal, elegimos la actual (`game.tscn`).
4. En el panel **Escena**, hacemos clic en **"Remoto"**. Esto muestra los nodos que están actualmente conectados al árbol.

![Demo del árbol de escenas remoto](../images/img-claseGestionEscenas/29-demo-arbol-remoto.gif)
