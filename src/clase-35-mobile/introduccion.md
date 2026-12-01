# Desarrollo Mobile con Godot 4

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Manejar eventos touch y gestos táctiles.
> - Implementar un joystick virtual y leer sensores.
> - Simular, depurar y gestionar permisos en Android.
>
> **Requisitos previos:** GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y nociones de física 3D (`RigidBody3D`, colisiones; ver [Física y colisiones](../clase-34-sistema-nodos/fisica-colisiones.md)).

En este capítulo se ve cómo recibe Godot el input de un celular: toques, gestos con uno y dos dedos, el joystick virtual y los sensores del teléfono. Después se aplica todo en un juego 3D y se prueba en un celular Android.

## El juego

Un laberinto sobre una plataforma que se inclina. El jugador inclina la plataforma para que la pelota ruede hasta la meta verde:

- **Con sensores:** inclinando el teléfono, que se lee con el giroscopio. Una sacudida hace saltar la pelota, que se lee con el acelerómetro.
- **Con joystick:** un joystick en la pantalla, para la PC o para celulares donde los sensores no sean cómodos. En la PC también andan las flechas y WASD.
- **Cámara táctil:** zoom con dos dedos (pinch) y desplazamiento con uno (pan).
- **Interfaz:** botones de pausa y reinicio, un menú para elegir entre sensores y joystick, y los valores de los sensores en pantalla.

Cada script tiene una responsabilidad:

- **`plataforma.gd`:** lee el giroscopio o el joystick, inclina la plataforma y detecta la meta.
- **`pelota.gd`:** ajusta la física de la pelota y la devuelve al inicio si se cae.
- **`interfaz.gd`:** pausa, reinicio, cambio de modo de control y cartel de meta.
- **`juego.gd`:** zoom y desplazamiento de la cámara con los dedos.

## Proyecto base

**[Proyecto base](https://drive.google.com/file/d/1jHrTGq0y42G-nvupeGKGNL2e_cuWQrpR/view?usp=sharing).** Trae la escena `juego.tscn` armada, sin scripts ni interfaz: la plataforma con el laberinto, la meta, la pelota, la cámara y la luz. Todo está hecho con formas de Godot (cajas, cilindro y esfera), así que no usa assets externos.

![Vista Laberinto](../images/Imagenes-Mobile/vista-juego.png)

Así queda la escena al terminar. Lo que trae el base está arriba; `Interfaz` y los scripts se agregan en los pasos:

```text
Juego (Node3D)                          → juego.gd
├── Camera3D
├── DirectionalLight3D
├── WorldEnvironment
├── Plataforma (AnimatableBody3D)       → plataforma.gd
│   ├── Piso y ColisionPiso
│   ├── ParedNorte, ParedSur, ParedOeste y ParedEste (cada una con su Colision…)
│   ├── Pared1, Pared2 y Pared3 (cada una con su Colision…)
│   └── Meta (Area3D)
│       ├── Marca (MeshInstance3D)
│       └── CollisionShape3D
├── Pelota (RigidBody3D)                → pelota.gd
│   ├── MeshInstance3D
│   └── CollisionShape3D
└── Interfaz (CanvasLayer)              → interfaz.gd
    ├── BotonReiniciar (Button)
    ├── BotonPausa (Button)
    ├── LabelDebug (Label)
    ├── LabelGanar (Label)
    ├── VirtualJoystick
    └── MenuPausa (PanelContainer)
        └── Opciones (VBoxContainer)
            ├── Titulo (Label)
            ├── CheckSensores (CheckButton)
            └── BotonContinuar (Button)
```

Cada pared es un `MeshInstance3D`, que se ve, más un `CollisionShape3D` hermano, que choca. Los dos son hijos directos de `Plataforma`, porque un `CollisionShape3D` tiene que estar justo debajo del cuerpo físico para funcionar.

![Arbol Escena](../images/Imagenes-Mobile/arbol-escena.png)
