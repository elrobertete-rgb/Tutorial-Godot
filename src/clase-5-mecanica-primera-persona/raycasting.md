# Raycasting

## Concepto

Raycasting es el proceso de disparar un rayo desde un punto con una orientación específica para detectar si hay o no algún collider en su proyección.

En caso de haber un collider, se puede obtener más información e invocar una lógica de juego diferente.

![Raycasting](../images/img-clase5/image3.png)

## Raycasting en ControlJugador

Este código se agrega dentro de la función `_unhandled_input(event)` del script `ControlJugador` (el mismo que ya tiene el control de rotación y del Escape), como un `if` más. Se ejecuta cuando se presiona el botón izquierdo del mouse.

```gdscript
func _unhandled_input(event):
    if event is InputEventMouseMotion:
        rotate_y(-event.relative.x * sensibilidad)

    if event is InputEventKey and event.pressed and event.keycode == KEY_ESCAPE:
        Input.set_mouse_mode(Input.MOUSE_MODE_VISIBLE)

    if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT and event.pressed:
        var ray_origin = camara.project_ray_origin(get_viewport().get_visible_rect().size / 2)
        var ray_dir = camara.project_ray_normal(get_viewport().get_visible_rect().size / 2)
        var ray_length = 100.0

        var space_state = get_world_3d().direct_space_state

        var query = PhysicsRayQueryParameters3D.new()
        query.from = ray_origin
        query.to = ray_origin + ray_dir * ray_length

        var result = space_state.intersect_ray(query)

        if result:
            print("Rayo tocó a:", result.collider.name)

            if result.collider.has_method("recibir_dano"):
                result.collider.recibir_dano()
```

- **`InputEventMouseButton` + `MOUSE_BUTTON_LEFT` + `event.pressed`:** detecta cuándo se presiona el botón izquierdo del mouse.
- **`camara.project_ray_origin(...)`:** calcula el origen del rayo, que parte desde el centro de la pantalla (`get_viewport().get_visible_rect().size / 2`).
- **`camara.project_ray_normal(...)`:** obtiene la dirección del rayo desde ese mismo punto.
- **`ray_length`:** la distancia máxima que va a recorrer el rayo (en este caso, 100 unidades).
- **`get_world_3d().direct_space_state`:** obtiene el espacio de colisiones del mundo 3D, necesario para poder lanzar un rayo y detectar objetos.
- **`PhysicsRayQueryParameters3D.new()`:** crea la consulta del rayo, con su origen (`from`) y destino (`to`).
- **`space_state.intersect_ray(query)`:** lanza el rayo con los parámetros definidos y guarda el resultado.
- Si el rayo golpeó algo (`result` no está vacío) y ese objeto tiene un método `recibir_dano()`, se lo llama — así se le aplica daño al objeto impactado (por ejemplo, un bot).
