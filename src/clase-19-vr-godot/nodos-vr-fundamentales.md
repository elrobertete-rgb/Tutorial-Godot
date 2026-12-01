# Nodos más importantes de VR en Godot

En Godot, la configuración de Realidad Virtual en la escena 3D se compone de tres nodos específicos que se organizan en una jerarquía estricta para sincronizar el hardware real con el entorno virtual.

- **XR Origin 3D:** Es el nodo raíz de la entidad del jugador. Define el punto de origen o el centro del espacio de rastreo físico (el suelo de tu habitación). Funciona como el contenedor principal. Para desplazar al jugador por el mundo virtual, se debe mover este nodo.
- **XR Camera 3D:** Es un nodo que anula el control de la cámara estándar y lo vincula directamente al giroscopio y sensores de movimiento del visor de VR. Sincroniza de forma automática la posición y rotación de la cabeza del usuario con la vista de la cámara en el juego.
- **XR Controller 3D:** Es el nodo encargado de representar los mandos físicos. Se debe configurar un nodo para cada mano (asignándoles en **Tracker** `left_hand` o `right_hand`). Captura la posición de los controles en el espacio y gestiona la entrada de sus botones y gatillos.

Al final de este capítulo, en el apartado de **hand tracking**, vamos a ver un par de nodos adicionales.

## Origen vs. Cámara

Este GIF nos deja más en claro la diferencia entre el origen y la cámara.

El origen representa el centro fijo de tu habitación real (el punto de partida en el suelo), mientras que la cámara representa tu cabeza en el mundo real, la cual se mueve libremente por el espacio a medida que caminás y mirás a tu alrededor.

![Demo de la diferencia entre XR Origin y XR Camera](../images/img-claseVR/53-demo-origen-vs-camara.gif)

## XR Server

Además de los nodos anteriores, hay otras clases que también se usan dentro del sistema XR de Godot.

`XRServer` es el núcleo del sistema XR y actúa como el procesador central, y de hecho lo usamos en nuestro script anterior.

Una de sus funciones es registrar los dispositivos de seguimiento, como la cámara o los controles. Además, como los visores VR necesitan mostrar una imagen distinta para cada ojo (para que veas en 3D), este componente se mete en el sistema gráfico y se encarga de preparar esas dos imágenes.

## XR Interface

La `XRInterface` recibe esas imágenes mencionadas anteriormente y se las manda al visor.

Funciona de dos formas según el aparato que uses:

- **Visores independientes:** Apaga por completo la pantalla normal de la computadora y manda todo el juego directamente a las pantallas de adentro del visor.
- **Visores conectados a la PC:** Separa las pantallas, manda el juego en 3D al visor y, al mismo tiempo, deja la ventana de la computadora libre para mostrar otra cosa (como lo que está viendo el jugador, para que los demás puedan mirar desde afuera).

