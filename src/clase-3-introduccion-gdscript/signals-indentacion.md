# Signals e indentación

## ¿Que es un Signal?

Las signals son un sistema de mensajería que le permite a un nodo avisarle a otros cuando ocurre un evento.

## ¿Cómo usarlas?

Podés conectar una signal desde el editor: seleccioná el nodo y hacé clic sobre la sección **Signals**.

![Signals en Godot](../images/img-clase3/diapo6.png)

## Señales personalizadas

Se pueden emitir señales personalizadas desde código.

```gdscript
signal shoot

func disparar():
    shoot.emit()
```

- **`signal shoot`:** declara la señal.
- **`shoot.emit()`:** emite la señal: avisa a todos los nodos conectados a ella.

## Conexión manual desde código

```gdscript
nodo.shoot.connect(_on_disparado)

func _on_disparado():
    print("¡Se disparó la señal!")
```

- **`connect()`:** conecta la señal `shoot` de `nodo` con la función `_on_disparado()`, que se ejecuta cada vez que se emite la señal.

## Indentación de código

En Godot la indentación es obligatoria y parte de la sintaxis del lenguaje.

Si el código no está bien indentado puede generar errores o directamente evitar la compilación.

Usar `Tab` para indentar una línea o bloque de código.

Usar `Shift + Tab` para desindentar una línea o bloque de código.
![GIF_Identacion](../images/img-clase3/diapo7.gif)
