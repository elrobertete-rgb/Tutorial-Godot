# Partículas por Botones: Interfaz de Usuario

Para poder cambiar el color y el efecto del caldero en tiempo real, vamos a agregar tres botones en pantalla: uno por cada poción.

## Creación de los Botones

1. Nuevamente en la escena `main`, abrimos el selector de nodos seleccionando el botón con el ícono de un `+` (o utilizamos el atajo `Ctrl + A`) y buscamos `CanvasLayer` y lo agregamos dentro de la escena.
2. Buscamos otro nodo que agregaremos debajo de este, el cual se llama `HBoxContainer`, y lo agregamos.
3. Finalmente debajo del `HBoxContainer`, buscamos y agregamos 3 nodos llamados `Button`.
4. Movemos los nodos de tal forma que quede así:
   ![Nodos](../images/img-claseParticulasGodot/gdscript-variables.gif)

   ![Vista Arbol](../images/img-claseParticulasGodot/vista-arbol-particulas.png)

5. Renombramos los nodos de tal forma (clic derecho → `Rename`): `BtnRojo`, `BtnAzul` y `BtnVerde`.
6. Seleccionamos `BtnRojo` y, en el Inspector, usamos el recuadro de texto para colocar el siguiente texto: `Poción de Fuego!`.
7. Repetimos con los otros botones, escribiendo `Poción de Hielo!` en `BtnAzul` y `Poción de Ácido!` en `BtnVerde`.

## Ajustes Finales de la UI

1. Seleccionamos el `HBoxContainer` y, en el Inspector, buscamos la propiedad `Alignment` y la cambiamos a `Center`, para que los botones queden centrados.
2. Seleccionamos `CanvasLayer` y, en el Inspector, activamos `Follow Viewport`. (Esto hace que los botones se mantengan en pantalla sin importar el movimiento de la cámara.)

![Visual final aproximado con bruja, caldero y botones](../images/img-claseParticulasGodot/visual-final-aproximado.png)
