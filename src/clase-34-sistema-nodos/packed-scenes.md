# Escenas guardadas: .tscn y .scn

## ¿Qué es una Packed Scene?

Es un archivo que almacena un árbol de nodos completo (escena) como un `Resource`.

- **Formato texto legible:** `.tscn` (text scene) — se puede abrir con cualquier editor.
- **Formato binario compacto:** `.scn` (binary scene) — más liviano pero no editable a mano.

Godot guarda las escenas como `.tscn` por defecto. Como es texto, Git puede mostrar qué líneas cambiaron en cada commit.

## Estructura de un .tscn

- `[gd_scene]` → Encabezado del archivo.
- `[ext_resource]` → Recursos externos (scripts, texturas, otros `.tscn`).
- `[sub_resource]` → Recursos embebidos, guardados dentro de la escena (formas de colisión, StyleBox, materiales).
- `[node]` → Definición de cada nodo del árbol (tipo, padre, propiedades).
- `[connection]` → Señales conectadas entre nodos.

## ¿Por qué importan?

Son la unidad fundamental de reutilización en Godot.

Una `PackedScene` se puede **instanciar** múltiples veces en runtime, creando copias independientes del árbol de nodos que contiene.

Es como un "molde" o "plantilla" del cual se crean copias.

## Ejemplo: `moneda.tscn`

Una moneda con este árbol:

```text
Moneda (Area2D)
├── Sprite2D
└── CollisionShape2D
```

Godot 4.8 la guarda así:

```text
[gd_scene format=3]

[ext_resource type="Texture2D" path="res://sprites/moneda.svg" id="1_nghqc"]

[sub_resource type="CircleShape2D" id="CircleShape2D_r4iok"]
radius = 8.0

[node name="Moneda" type="Area2D" unique_id=1984699048]

[node name="Sprite2D" type="Sprite2D" parent="." unique_id=2038568726]
texture = ExtResource("1_nghqc")

[node name="CollisionShape2D" type="CollisionShape2D" parent="." unique_id=2102537367]
shape = SubResource("CircleShape2D_r4iok")
```

**Estructura del archivo:**

- **`gd_scene`:** el encabezado. `format=3` es la versión del formato que usa Godot 4.
- **`ext_resource`:** declara un recurso externo, la imagen `moneda.svg`. El `id` permite referenciarlo más abajo.
- **`sub_resource`:** la forma de colisión, un círculo de radio 8. No es un archivo aparte: queda guardada dentro de la escena.
- **`node`:** cada nodo del árbol. El primero, sin `parent`, es la raíz (`Moneda`). Los otros dos tienen `parent="."`, que significa «hijo de la raíz». Debajo de cada uno van solo las propiedades que se cambiaron: la textura del `Sprite2D` y la forma del `CollisionShape2D`. El `unique_id` lo asigna Godot a cada nodo y no hace falta tocarlo.
- **Instanciación:** al llamar `.instantiate()` sobre esta `PackedScene`, Godot crea el `Area2D` con sus dos hijos, listo para usar.

Al guardar desde el editor, también aparecen valores `uid="uid://…"`. Son identificadores que Godot usa para encontrar cada archivo aunque se mueva de carpeta.
