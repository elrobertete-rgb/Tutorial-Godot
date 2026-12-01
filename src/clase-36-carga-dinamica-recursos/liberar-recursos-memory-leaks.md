# Liberar recursos y Memory Leaks

## Cuándo liberar recursos: queue_free() y soltar referencia

**`queue_free()` — liberar nodos:**

- Marca un nodo para destrucción segura al final del frame actual.
- El nodo y todos sus hijos se eliminan del árbol de escena y se liberan de la RAM.
- Es seguro porque espera a que termine el frame (no interrumpe procesos en curso).
- Preferí `queue_free()` a `free()`: `free()` destruye el nodo en el momento y puede causar errores si otro código lo está usando en ese frame.

**Soltar la referencia — liberar recursos:**

- Para recursos (no nodos), asignar `null` a la variable que los contiene.
- Cuando ninguna variable referencia un `Resource`, Godot lo expulsa de la cache.
- Ejemplo: `referencia_cache = null` → si era la última referencia, se libera.

**Reglas de oro:**

- Si creaste un nodo con `instantiate()` o `.new()`, sos responsable de liberarlo.
- Si removiste un nodo con `remove_child()`, debés llamar `queue_free()` después.
- Si no lo hacés: el nodo se vuelve **huérfano** (existe en RAM pero invisible).
- Los nodos huérfanos son la causa más común de memory leaks en Godot.

### Código: queue_free() y soltar referencia

```gdscript
tramo_viejo.queue_free()

var escena: PackedScene = load("res://tramos/tramo_1.tscn")
print(ResourceLoader.has_cached("res://tramos/tramo_1.tscn"))
escena = null
print(ResourceLoader.has_cached("res://tramos/tramo_1.tscn"))

remove_child(tramo_viejo)
tramo_viejo.queue_free()
```

- **`queue_free()`:** es la forma segura de destruir un nodo: espera al final del frame para evitar conflictos.
- **Soltar referencia:** al asignar `null`, el contador de referencias del recurso baja. Si llega a 0, Godot lo libera y lo saca de la cache. Por eso el primer `print` muestra `true` y el segundo `false`.
- **Error común:** `remove_child()` saca el nodo del árbol pero **no** lo destruye. El nodo sigue vivo en RAM como un nodo huérfano. Si no se va a volver a usar, hay que llamar a `queue_free()`.

## Memory Leaks: Fugas de memoria

***¿Qué es un memory leak?***

Ocurre cuando un objeto deja de ser necesario pero su memoria nunca se libera. El programa consume cada vez más RAM hasta que el SO lo mata o el juego se cuelga.

**En Godot, un memory leak ocurre cuando:**

1. Removemos un nodo con `remove_child()` pero **no** llamamos `queue_free()`.
2. Guardamos esos nodos en un `Array` o una variable y nunca los borramos. Ojo: los nodos no se borran solos aunque nadie los referencie; guardarlos solo sirve para poder borrarlos después.
3. Creamos nodos con `.new()` o `.instantiate()` pero nunca los agregamos al árbol ni los liberamos. Quedan flotando en la RAM sin dueño.

**Nodos huérfanos:** un nodo huérfano es uno que **existe** en la RAM pero **no** pertenece al árbol de escena. Es invisible, no se procesa, pero consume memoria. Godot tiene un monitor interno, `Performance.OBJECT_ORPHAN_NODE_COUNT`, que cuenta cuántos nodos huérfanos hay en un momento dado.

**¿Cómo detectarlos?**

- Monitor de rendimiento (`Performance`) → `OBJECT_ORPHAN_NODE_COUNT`.
- Si este número crece sin parar durante el juego, tenés un memory leak.
- En el editor: `Debugger → Monitors → Object → Orphan Node Count`.

### Código: Memory Leak incorrecto vs. correcto

```gdscript
var fugados: Array[Node] = []


func sacar_tramo_mal(tramo: Node) -> void:
	remove_child(tramo)
	fugados.append(tramo)


func sacar_tramo_bien(tramo: Node) -> void:
	tramo.queue_free()


func corregir_fuga() -> void:
	for nodo in fugados:
		if is_instance_valid(nodo):
			nodo.queue_free()
	fugados.clear()
```

- **Incorrecto:** `remove_child()` saca al tramo del árbol, así que desaparece de la pantalla, pero nadie lo destruye: queda como huérfano, con todos sus hijos. El `append()` no causa la fuga; solo guarda el tramo para poder arreglarlo después.
- **Correcto:** `queue_free()` destruye el nodo y toda su jerarquía de hijos. No hace falta llamar antes a `remove_child()`.
- **Corregir la fuga:** se recorren los nodos guardados y se llama a `queue_free()` en cada uno. `is_instance_valid()` verifica que el nodo no haya sido liberado por otro medio. Al final, `clear()` vacía el array.

En el juego de la parte 2, la tecla **L** activa justamente la forma incorrecta, para ver crecer el contador de huérfanos.
