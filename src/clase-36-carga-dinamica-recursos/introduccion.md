# Carga dinámica de recursos en Godot 4

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Diferenciar `preload()` y `load()`, y la carga sincrónica de la asincrónica.
> - Usar `ResourceLoader`, la cache e instanciar escenas dinámicamente.
> - Liberar recursos y prevenir memory leaks.
> - Aplicar todo en un juego sencillo: un runner que arma su camino cargando tramos mientras se juega, con una skin y una música de fondo que elige el jugador.
>
> **Requisitos previos:** GDScript intermedio (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y manejo de escenas (`PackedScene`, ver [Escenas guardadas: .tscn y .scn](../clase-34-sistema-nodos/packed-scenes.md)).

Aprendé a cargar, instanciar, cachear y liberar recursos mientras el juego corre, y aplicalo en un runner 2D sencillo.

**Conceptos cubiertos:** PackedScene, ResourceLoader, cache, memory leaks, streaming y archivos externos.

## Índice de contenidos

**Parte 1: teoría**

- Qué es la carga dinámica de recursos
- Diferencia entre `preload()` y `load()`
- Carga sincrónica y asincrónica
- `ResourceLoader`, la cache y la instanciación dinámica
- Liberar recursos y memory leaks
- Streaming de assets y archivos fuera del proyecto (`user://`)

**Parte 2: proyecto, el juego «Corredor»**

- Qué se arma y el proyecto base
- El generador de tramos: `preload`, `load` dinámico, instanciación y cache
- Carga en segundo plano, liberar tramos y el experimento del memory leak
- Una skin del personaje desde `user://`
- Elegir la música de fondo mientras se juega

## ¿Qué es la carga dinámica de recursos?

**Definición:** Es el proceso de cargar archivos (escenas, texturas, sonidos, scripts) en la memoria RAM del computador durante la **ejecución** del juego, en lugar de tenerlos todos precargados desde el inicio.

**¿Por qué es importante?** Si un juego tiene 500 escenas, cargar todas al inicio consumiría toda la RAM disponible. La carga dinámica permite cargar solo lo que se necesita, cuando se necesita. Es la base de juegos de mundo abierto, niveles grandes y contenido modular.

**En Godot 4:**

- Todo archivo del proyecto (imagen, escena, script, audio) es un `Resource`.
- Godot provee funciones como `load()`, `preload()` y `ResourceLoader` para gestionarlos.
- El sistema de archivos interno se llama `res://` y empaqueta todo en un `.pck` al exportar.
