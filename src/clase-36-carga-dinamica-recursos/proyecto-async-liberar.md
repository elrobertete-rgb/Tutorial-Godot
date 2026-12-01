# Proyecto: carga en segundo plano y liberar tramos

Este archivo explica la otra mitad de `generador.gd`, el script del archivo anterior.

## Cargar el próximo tramo en segundo plano

Si cada tramo se cargara con `load()` justo cuando hace falta, el juego se trabaría un instante en cada tramo: `load()` es sincrónica y detiene todo hasta terminar de leer. Con tramos chicos casi no se nota, pero en un juego con niveles grandes sí. Por eso el generador **pide el próximo tramo por adelantado**, mientras el jugador corre por el actual:

1. **Pedir.** `pedir_proximo_tramo()` elige la ruta y llama a `ResourceLoader.load_threaded_request()`. La carga empieza en un hilo de fondo y el juego sigue como si nada.
2. **Consultar.** En cada frame, `_process` llama a `obtener_tramo_pedido()`, que pregunta el estado con `load_threaded_get_status()`:
   - si sigue `THREAD_LOAD_IN_PROGRESS`, actualiza el porcentaje del HUD y devuelve `null`;
   - si ya está `THREAD_LOAD_LOADED`, lo obtiene con `load_threaded_get()`, lo guarda en `escenas_cargadas` y lo devuelve;
   - si falló, muestra un error y pide otro tramo.
3. **Usar.** El tramo listo no se agrega enseguida. `_process` espera a que el camino que queda adelante del jugador sea menor que `DISTANCIA_ADELANTE` (dos tramos). Recién ahí lo agrega y pide el siguiente.

Así, cuando el jugador necesita un tramo nuevo, ya está cargado desde hace rato.

## Liberar los tramos que quedan atrás

Si los tramos nunca se borraran, después de unos minutos habría cientos de tramos en memoria, todos fuera de la pantalla. Esto es el **streaming** de la teoría: se carga lo que está cerca y se descarga lo que quedó lejos.

`liberar_tramos_viejos()` mira el tramo más viejo, el primero del array `tramos`. Si su final quedó más de `DISTANCIA_ATRAS` píxeles detrás del jugador (fuera de la pantalla), lo saca del array con `pop_front()` y lo borra con `queue_free()`, junto con sus monedas y pinchos. Lo repite con un `while` por si hay más de uno.

## El experimento del memory leak

La tecla **L** cambia a la forma **incorrecta** de sacar tramos, para ver qué pasa.

**1. Crear la acción.** En **Project → Project Settings → Input Map**, agregar una acción llamada `modo_leak` y asignarle la tecla **L**.

![InputMap](../images/Imagenes-CargaDinamica/inputmap-modoleak.png)

En `liberar_tramos_viejos()`, si `modo_leak` está activado, el tramo viejo se saca con `remove_child()` en lugar de `queue_free()`. Desaparece de la pantalla y el juego sigue igual, pero el tramo **no se borró**: queda en memoria como nodo huérfano, con todos sus hijos. El array `fugados` los guarda solo para poder arreglarlo después.

Al apagar el modo con **L**, `liberar_fugados()` borra con `queue_free()` todos los tramos que habían quedado perdidos. `_exit_tree()` hace lo mismo cuando el nivel se reinicia, para que no queden huérfanos de una partida a otra.

**Qué se ve en el HUD.** Con el modo leak activado, «Nodos huérfanos» sube con cada tramo que queda atrás: entre 15 y 20 por tramo, porque cada tramo tiene varios hijos. En cambio, «Tramos en la escena» sigue igual: desde el juego no se nota nada. Por eso los memory leaks son difíciles de ver: el juego funciona, pero la memoria crece sin parar. Al apretar **L** de nuevo, los huérfanos vuelven a 0.

El mismo número se puede ver en el editor mientras el juego corre: en el panel **Debugger**, pestaña **Monitors**, **Object → Orphan Nodes**.
