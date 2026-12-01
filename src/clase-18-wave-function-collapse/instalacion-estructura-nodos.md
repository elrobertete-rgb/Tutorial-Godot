# Instalación del plugin y estructura de nodos

Para este ejemplo usamos **Godot 4.8**. Godot no trae "WFC" incorporado y el plugin no está en el Asset Store, así que lo instalamos a mano desde GitHub:

1. Entramos al repositorio [AlexeyBond/godot-constraint-solving](https://github.com/AlexeyBond/godot-constraint-solving) y descargamos el código con **Code → Download ZIP**.
2. Descomprimimos el archivo y arrastramos la carpeta `addons` dentro de la carpeta de nuestro proyecto, para que quede en `res://addons`.

![Carpeta Addons](../images/img-claseWFC/28-carpeta-addons.png)

## Habilitar el plugin

Una vez instalado, tenemos que habilitarlo. En **Project → Project Settings**, pestaña **Addons**, marcamos **Enabled** en la fila de WFC, y ya podríamos usarlo.

![Plugin activado](../images/img-claseWFC/08-activar-wfc.png)

## Estructura de Nodos

Para este ejemplo vamos a crear un `Node2D` que tendrá como hijos dos `TileMapLayer` ('Ejemplo' y 'Destino') y un `WFC2DGenerator`

![Crear el nodo WFC2DGenerator](../images/img-claseWFC/09-crear-nodo-wfc2dgenerator.png)

Quedando de la siguiente manera:

![Estructura final de nodos: Ejemplo, Destino y WFC2DGenerator](../images/img-claseWFC/10-estructura-nodos-final.png)

## Créditos

- **Plugin:** [Wave Function Collapse (WFC)](https://github.com/AlexeyBond/godot-constraint-solving), de Alexey Bondarenko. Licencia MIT.
