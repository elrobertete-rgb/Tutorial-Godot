# Colisiones y coleccionables

## Colisiones en Godot

En lugar de usar Collider3D y marcarlo como IsTrigger, se utiliza un nodo Area3D para detectar solapamientos, como un trigger.

En vez de agregarle un RigidBody3D, se usa directamente Area3D como raíz del objeto LingoteDeOro, ya que no necesita física ni colisión activa.

Dentro del Area3D, se agrega un hijo CollisionShape3D con una forma adecuada, como BoxShape3D o SphereShape3D, para definir el volumen del detector.

Para simular el comportamiento de IsKinematic + IsTrigger de Unity, no se necesita ningún ajuste adicional: Area3D ya actúa como un trigger que no recibe fuerzas.

Asignar el nodo LingoteDeOro al grupo coleccionable desde el panel Grupos → + → escribir coleccionable, hacerlo global y hacer clic en Add.

Aclaración: para que aparezca la pestaña se debe seleccionar un nodo cualquiera.

![Colisiones en Godot](../images/img-clase4/image10.png)
![Global](../images/img-clase4/image11.png)
![Global2](../images/img-clase4/image12.png)

## Señal body_entered

Conectar la señal body_entered(body) del Area3D para detectar cuándo el jugador entra en contacto con el lingote.

Area3D no responde a la física, no recibe fuerzas, pero sí detecta colisiones u overlaps, no se recalculan colisiones al rotarlo con _process() o rotate_y(), lo que mejora el rendimiento.

Esto es similar a usar Transform.Rotate() en Unity sin físicas.

![Señal body_entered](../images/img-clase4/image13.png)

## Conectar señal desde el editor

Al hacer doble click en la señal deseada se procede a elegir el nodo que tiene el script que llamará a la función de la señal.

![Conectar señal](../images/img-clase4/image14.png)
![Conectar señal2](../images/img-clase4/image15.png)

## Colisiones.gd

Este script se coloca en el lingote.

```gdscript
extends Area3D

@export var velocidad: Vector3 = Vector3(0, 45, 0)

func _ready():
    body_entered.connect(_on_body_entered)

    add_to_group("coleccionable")

func _process(delta):
    rotate_x(deg_to_rad(velocidad.x) * delta)
    rotate_y(deg_to_rad(velocidad.y) * delta)
    rotate_z(deg_to_rad(velocidad.z) * delta)

func _on_body_entered(body: Node):
    if body.name == "JUGADOR":
        print("¡Lingote recogido!")
        queue_free()
```

- **`velocidad`:** la velocidad de rotación del lingote en cada eje, en grados por segundo.
- **`_ready()`:** conecta la señal `body_entered`, para detectar cuándo un cuerpo entra al área, y agrega el nodo al grupo `coleccionable`, para identificarlo desde otros scripts.
- **`_process()`:** rota el lingote todo el tiempo. Se multiplica por `delta` para que la rotación no dependa de los FPS.
- **`_on_body_entered()`:** se llama sola cuando un cuerpo entra al área. Si el cuerpo se llama `JUGADOR`, muestra un mensaje y borra el lingote con `queue_free()`.
