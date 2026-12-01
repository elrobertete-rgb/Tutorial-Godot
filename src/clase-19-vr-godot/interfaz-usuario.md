# Interfaz de Usuario

También podemos crear interfaces de usuario con distintos controles como botones con los cuales podemos interactuar directamente con nuestras manos.

La creación de interfaces de usuario complejas dentro de Godot es común a cualquier tipo de videojuego, no solamente a la realidad virtual.

Explicar todas las posibilidades que nos ofrece este motor de videojuegos en cuanto a la creación de UIs nos tomaría tiempo y se escapa al alcance de este tutorial.

Por eso, vamos a limitarnos a implementar una UI sencilla, con los componentes básicos, y con esos conocimientos vos vas a poder, si querés, ahondar más en el tema por tu cuenta.

## Pointers para interactuar con la UI

Para usar la UI con las manos necesitamos "apuntadores" o pointers. En `player.tscn`, agregá `function_pointer.tscn` (**Ctrl + Shift + A**) a `LeftPhysicsHand` y a `RightPhysicsHand`. Además de usar la UI, el pointer permite agarrar objetos a distancia.

![Instanciar function_pointer en cada mano](../images/img-claseVR/115-ui-function-pointer.png)

En cada pointer, poné **Laser Length** en **Collide**, para que el láser no atraviese las cosas.

![Laser Length en Collide, XRToolsHandAimOffset](../images/img-claseVR/116-ui-laser-hand-aim-offset.png)

## Crear una escena de UI

Creá una nueva escena eligiendo **User Interface** como raíz y armá este árbol: un `CanvasLayer` llamado **Respawn**, y dentro un `Control` con un `ColorRect` y un `CenterContainer`; dentro del `CenterContainer`, un `VBoxContainer` con un `Label` ("Moriste") y un `Button` ("Reiniciar"). Guardala como `res://scenes/respawn.tscn`.

![Escena de UI de ejemplo: "Moriste" y botón Reiniciar](../images/img-claseVR/117-ui-respawn-scene.png)

## ¿Para qué sirve cada nodo de UI?

- **CanvasLayer** es un lienzo que asegura que sus componentes queden fijos en la pantalla.
- **Control** es el nodo base de cualquier elemento de interfaz en Godot.
- **ColorRect** sirve para dibujar un rectángulo de color sólido.
- **CenterContainer** centra automáticamente todos sus nodos hijos.
- **VBoxContainer** alinea sus hijos de forma vertical, uno encima del otro.
- **Label** es un nodo de texto.
- Y **Button** es un nodo interactivo que podés presionar.

Para reiniciar la escena, podés usar `get_tree().reload_current_scene()` cuando se emite la signal del botón presionado. Agregale un script a `Respawn` y conectá la señal `pressed` del `Button` a ese script:

```gdscript
extends CanvasLayer

func _on_button_pressed() -> void:
    get_tree().reload_current_scene()
```

También podés modificar visualmente cada control de tu UI a través de sus propiedades.

## Mostrar la UI en el mundo 3D

En `main.tscn`, apretá **Ctrl + Shift + A** y agregá `viewport_2d_in_3d.tscn`: es una pantalla en el mundo 3D que muestra una escena de UI y te deja usarla en VR. En su propiedad **Scene**, arrastrá `respawn.tscn`, y activá **Unshaded** para que no la afecte la luz del entorno.

- **Screen Size** es el tamaño de la pantalla en el mundo 3D. En la imagen está igual que la resolución (1920 × 1080), y por eso queda gigante: lo arreglamos más abajo bajando la escala.
- **Viewport Size** es la resolución en píxeles de la UI.

![Configuración de XRToolsViewport2DIn3D](../images/img-claseVR/118-ui-3d-viewport-moriste.png)

La resolución de tu proyecto está en **Project → Project Settings → Display → Window**: **Viewport Width** es el ancho en píxeles y **Viewport Height**, el alto.

![Viewport Width y Height en Project Settings](../images/img-claseVR/119-viewport-size-resolucion.png)

## Ajustar la escala

Seguramente te quedó una pantalla gigante como interfaz de usuario. Eso es porque ahora tenemos que bajar su escala.

En el inspector, buscá la propiedad "Scale" dentro del transform del nodo del viewport. Dale un valor bajo, como 0.001, como el ejemplo de la imagen. Así, una pantalla de 1920 × 1080 queda de unos 1.92 × 1.08 metros.

Por defecto, va a mantener la misma escala tanto para X, como Y y Z. Dejalo así, para mantener las proporciones.

![Scale en 0.001 dentro del Transform del viewport](../images/img-claseVR/120-scale-transform-viewport-0-001.png)
