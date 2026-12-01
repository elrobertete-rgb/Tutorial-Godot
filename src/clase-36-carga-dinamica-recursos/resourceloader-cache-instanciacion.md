# ResourceLoader, Cache e Instanciación Dinámica

## ResourceLoader: la API explícita de carga

***¿Qué es `ResourceLoader`?***

Es una clase Singleton (accesible globalmente) que gestiona la carga de recursos.

Cuando escribís `load("res://algo.tscn")`, internamente Godot llama a `ResourceLoader.load()`.

`ResourceLoader` da control **explícito** sobre cómo y cuándo se cargan los recursos.

**Métodos principales:**

- `ResourceLoader.load(path)` → Carga sincrónica. Devuelve el `Resource` directamente.
- `ResourceLoader.load_threaded_request(path)` → Inicia carga asincrónica en background.
- `ResourceLoader.load_threaded_get_status(path, progreso)` → Consulta el estado de la carga; en el array `progreso` deja el avance (de 0 a 1).
- `ResourceLoader.load_threaded_get(path)` → Obtiene el recurso ya cargado.
- `ResourceLoader.has_cached(path)` → Consulta si el recurso ya está en cache de RAM.
- `ResourceLoader.exists(path)` → Verifica si el archivo existe en el sistema `res://`.

**Ventaja sobre `load()`:** `load()` es un atajo de conveniencia. `ResourceLoader` da acceso a la carga asincrónica y al sistema de cache, que `load()` simple no expone directamente.

## Cache de recursos (Resource Cache)

***¿Cómo funciona la cache?***

Cuando Godot carga un recurso por primera vez con `load()` o `ResourceLoader.load()`, lo almacena en un cache interno en la RAM.

Si volvemos a pedir el mismo recurso (misma ruta), Godot **no** vuelve a leer el disco: devuelve la misma referencia (`Ref<Resource>`) que ya tiene en memoria.

***¿Cuándo se expulsa de la cache?***

El recurso se elimina de la cache cuando ninguna variable lo referencia.

Godot usa conteo de referencias (reference counting): cuando el contador llega a 0, el recurso se marca para liberación y se expulsa de la cache.

Para forzar la expulsión: asignar `null` a todas las variables que lo referencian.

**`ResourceLoader.has_cached(path)`:** devuelve `true` si el recurso en esa ruta ya está cargado en la cache de RAM, o `false` si habría que leerlo del disco de nuevo.

> **Importancia:** la cache evita lecturas redundantes de disco, mejorando drásticamente el rendimiento. Pero si nunca soltamos las referencias, la RAM crece sin control (memory leak potencial).

## Instanciación dinámica

***¿Qué es?***

Es el proceso de crear nodos en tiempo de ejecución usando `PackedScene.instantiate()`.

A diferencia de colocar nodos manualmente en el editor, la instanciación dinámica permite decidir qué crear, dónde crearlo y cuántos crear durante el juego.

**Flujo completo:**

1. Obtener el recurso `PackedScene`: `var rec = load("res://enemy.tscn")`
2. Instanciarlo: `var inst = rec.instantiate()`
3. Configurar propiedades: `inst.position = Vector2(100, 200)`
4. Agregar al árbol de escena: `add_child(inst)`
5. El nodo ahora es visible, procesable y forma parte del juego.

**Ejemplos de uso:**

- Spawners de enemigos que crean oleadas dinámicamente.
- Sistemas de partículas que generan efectos visuales al impacto.
- Constructores de niveles que cargan tiles/bloques según un mapa.
- Inventarios que crean items del jugador a partir de datos guardados.
