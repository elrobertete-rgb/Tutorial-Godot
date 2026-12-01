# El proyecto: osciloscopio interactivo

## ¿Qué vamos a construir?

Un osciloscopio interactivo: una herramienta educativa que genera audio procedural en tiempo real y dibuja la forma de onda en pantalla al mismo tiempo.

**Controles del usuario:**

- Slider de Frecuencia: 50 Hz a 1200 Hz (tono).
- Slider de Amplitud: 0.0 a 1.0 (volumen).
- Botón Seno: onda suave y pura.
- Botón Cuadrada: onda dura estilo retro 8-bit.
- Botón Triangular: onda lineal suave.
- Botón Sierra: onda brillante y sintética.

**Lo que se ve en pantalla:**

- Fondo oscuro estilo osciloscopio real.
- Una línea que dibuja la onda actual.
- El color de la línea cambia con el tipo de onda.
- La forma refleja la frecuencia y la amplitud actuales.
- Una etiqueta con la fórmula matemática activa.

**Principio educativo:** lo que se ve en pantalla sale de la misma función que calcula el sonido que se envía al driver de audio. El mismo algoritmo dibuja la onda y produce el sonido.

En este archivo se arma la escena `oscilloscope.tscn` en el editor. En el siguiente se escribe su script, `oscilloscope.gd`. El archivo `project.godot` lo crea Godot solo.

## La escena: árbol de nodos

Este es el árbol que se va a armar. Sirve de referencia durante los pasos: los nombres tienen que ser exactamente estos, porque el script busca cada nodo por su nombre.

```text
Oscilloscope (Control)            ← nodo raíz, con oscilloscope.gd
├── BG (ColorRect)                ← fondo azul oscuro
├── MarginContainer               ← 20 px de margen en los 4 bordes
│   └── VBox (VBoxContainer)      ← apila los hijos verticalmente
│       ├── TitleLabel (Label)
│       ├── ScreenPanel (Panel)   ← pantalla del osciloscopio
│       │   └── WaveformLine (Line2D)
│       ├── FreqRow (HBoxContainer)
│       │   ├── FreqLabel (Label)
│       │   ├── FreqSlider (HSlider)
│       │   └── FreqValueLabel (Label)
│       ├── AmpRow (HBoxContainer)
│       │   ├── AmpLabel (Label)
│       │   ├── AmpSlider (HSlider)
│       │   └── AmpValueLabel (Label)
│       ├── WaveTypeRow (HBoxContainer)
│       │   ├── WaveTypeLabel (Label)
│       │   ├── BtnSeno (Button)
│       │   ├── BtnCuadrada (Button)
│       │   ├── BtnTriangular (Button)
│       │   └── BtnSierra (Button)
│       └── InfoLabel (Label)     ← muestra la fórmula activa
└── AudioStreamPlayer             ← el stream se asigna desde código
```

En todos los pasos, para agregar un nodo hijo: seleccioná el nodo padre en el panel **Scene**, presioná Ctrl + A, buscá el tipo de nodo y tocá **Create**. Para renombrarlo, hacé doble clic sobre él.

**1. Crear el proyecto.** En el Project Manager de Godot 4.8, tocá **Create**, poné el nombre `audio-procedural`, dejá el renderer en **Compability+** y creá el proyecto.

**2. Crear el nodo raíz.** En el panel **Scene**, elegí **User Interface**. Esto crea un nodo `Control`: renombralo `Oscilloscope`. En el **Inspector**, poné **Layout → Anchors Preset** en **Full Rect**, para que ocupe toda la ventana sin importar la resolución. Guardá la escena con Ctrl + S como `res://oscilloscope.tscn`.

**3. Fondo.** Agregale a `Oscilloscope` un `ColorRect` y renombralo `BG`. Ponelo en **Full Rect** igual que la raíz y, en **Color**, escribí el código `0e0e1e` en el campo **Hex**: un azul muy oscuro, casi negro.

**4. Contenedores.**

1. Agregale a `Oscilloscope` un `MarginContainer` y ponelo en **Full Rect**. En **Theme Overrides → Constants**, tildá **Margin Left**, **Margin Top**, **Margin Right** y **Margin Bottom** y poné `20` en cada uno. Así la interfaz nunca toca los bordes de la ventana.
2. Agregale al `MarginContainer` un `VBoxContainer` y renombralo `VBox`. En **Theme Overrides → Constants → Separation**, poné `14`: es el espacio entre cada fila. El `VBox` apila sus hijos de arriba hacia abajo, así que no hace falta posicionar nada a mano.

**5. Título y pantalla.** Dentro de `VBox`, en este orden:

1. Un `Label` llamado `TitleLabel`:
   - **Text**: `OSCILOSCOPIO INTERACTIVO — Audio Procedural en Godot`.
   - **Horizontal Alignment**: **Center**.
   - **Theme Overrides → Colors → Font Color**: `33ffb3` (verde cian).
   - **Theme Overrides → Font Sizes → Font Size**: `19`.
2. Un `Panel` llamado `ScreenPanel`. En **Layout → Container Sizing → Vertical**, tildá **Expand**: así el panel ocupa todo el alto que sobra. Su fondo verde oscuro y su borde se aplican desde el script.
3. Dentro de `ScreenPanel`, un `Line2D` llamado `WaveformLine`:
   - **Width**: `2.5`.
   - **Default Color**: `1aff80` (verde lima).
   - **Capping → Begin Cap Mode** y **End Cap Mode**: **Round**.

   No le agregues puntos: el script crea los 400 puntos de la línea.

![Interfaz](../images/imagens-AudioProcedural/interfaz.png)

**6. Fila de frecuencia.** Agregale a `VBox` un `HBoxContainer` llamado `FreqRow` y, dentro, en este orden:

1. Un `Label` llamado `FreqLabel`, con **Text** `Frecuencia:`.
2. Un `HSlider` llamado `FreqSlider`:
   - **Layout → Container Sizing → Horizontal**: tildá **Expand**, para que el slider ocupe el ancho que sobra en la fila.
   - **Min Value**: `50`. **Max Value**: `1200`. **Step**: `1`. **Value**: `440` (La4, la nota estándar de afinación).
3. Un `Label` llamado `FreqValueLabel`, con **Text** `440 Hz`.

**7. Fila de amplitud.** Seleccioná `FreqRow` y presioná Ctrl + D para duplicarla. Renombrá la copia y sus hijos:

- La fila: `AmpRow`.
- El primer `Label`: `AmpLabel`, con **Text** `Amplitud:`.
- El `HSlider`: `AmpSlider`, con **Min Value** `0`, **Max Value** `1`, **Step** `0.01` y **Value** `0.5`.
- El último `Label`: `AmpValueLabel`, con **Text** `0.50`.

El **Step** `0.01` es importante: con el valor por defecto, `1`, el slider de amplitud solo podría valer `0` o `1`.

**8. Botones de onda.** Agregale a `VBox` un `HBoxContainer` llamado `WaveTypeRow` y, dentro, en este orden:

1. Un `Label` llamado `WaveTypeLabel`, con **Text** `Onda:`.
2. Cuatro `Button`: `BtnSeno`, `BtnCuadrada`, `BtnTriangular` y `BtnSierra`, con **Text** `Seno`, `Cuadrada`, `Triangular` y `Sierra`.

**9. Etiqueta de la fórmula.** Agregale a `VBox` un último `Label` llamado `InfoLabel`, con **Horizontal Alignment** en **Center**. Dejalo sin texto: lo completa el script con la fórmula de la onda activa.

**10. Reproductor de audio.** Agregale a `Oscilloscope` (no al `VBox`) un `AudioStreamPlayer`. No le asignes **Stream**: el `AudioStreamGenerator` se crea y se asigna desde el código.

Al terminar, el árbol del panel **Scene** tiene que quedar igual al de arriba.

![Arbol Escena](../images/imagens-AudioProcedural/arbol-escena.png)

**11. Agregar el script.** Hacé clic derecho sobre `Oscilloscope` → **Attach Script**. Dejá **Inherits** en `Control`, poné el nombre `oscilloscope.gd` y tocá **Create**. El código se escribe en el archivo siguiente, [El script: oscilloscope.gd](oscilloscope.md).
