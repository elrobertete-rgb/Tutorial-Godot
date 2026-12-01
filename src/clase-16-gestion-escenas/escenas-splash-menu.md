# Cambios de escenas: Splash y Menú

## Organizando las Carpetas

Para el cambio de escenas, vamos a crear una carpeta **"Menu"**, dentro de la carpeta **"MotorPrincipal"**.

![Crear carpeta Menu](../images/img-claseGestionEscenas/59-crear-carpeta-menu.png)

Dentro de la carpeta **"Menu"**, vamos a crear la carpeta **"Splash"**, y dentro de esa vamos a crear dos carpetas: **"Logo"** y **"Godot"**.

![Carpetas Splash, Logo y Godot](../images/img-claseGestionEscenas/60-carpeta-splash-logo-godot.png)

## Escena LogoSplash

Ahora vamos a crear las escenas. En la carpeta **"Logo"** creamos una nueva escena del tipo 2D llamada **"LogoSplash"**.

![Crear escena del logo](../images/img-claseGestionEscenas/61-crear-escena-logo.png)

![Selector de tipo Escena 2D](../images/img-claseGestionEscenas/62-escena-2d-selector.png)

Le vamos a agregar algunos nodos con clic derecho → **Añadir Nodo Hijo**, hasta tener esta estructura:

```text
LogoSplash (Node2D)
└── Control
    ├── ColorRect
    └── CenterContainer
        └── HBoxContainer
            ├── TextureRect
            └── Label
```

![Nodos HBoxContainer, TextureRect y Label](../images/img-claseGestionEscenas/64-hboxcontainer-nodos.png)

### Tamaño y Anclaje

En el nodo **"Control"**:

- Cambiamos el tamaño mínimo (**Custom Minimum Size**) al tamaño de la ventana (en el ejemplo, 1080 × 576).
- Que se expanda horizontal y verticalmente (**Expandir**).
- El anclaje (**Anchors Preset**) va a ser **Completo**.

![Configuración de dimensiones](../images/img-claseGestionEscenas/65-config-dimensiones.png)

<div class="imagenes-dobles">
  <img src="../images/img-claseGestionEscenas/66-config-anclaje.png" alt="Position en 0, 0">
  <img src="../images/img-claseGestionEscenas/67-config-posicion-reiniciar.png" alt="Control con tamaño mínimo y anclaje Completo">
</div>

> **Importante:** la posición se tiene que reiniciar a `(0, 0)`.

Hacemos lo mismo para **"ColorRect"** y le elegimos un color de fondo (en el ejemplo, celeste).

![Configuración de ColorRect](../images/img-claseGestionEscenas/68-colorrect-config.png)

![Resultado del ColorRect configurado](../images/img-claseGestionEscenas/69-colorrect-resultado.png)

En **CenterContainer** solo cambiamos el **Anchors Preset** a **Completo**.

![CenterContainer con anclado predeterminado](../images/img-claseGestionEscenas/70-centercontainer-anclado.png)

### Logo y Texto

Para la textura, arrastramos el logo a la propiedad `Texture` del **TextureRect**. Podemos usar el `icon.svg` que trae todo proyecto de Godot, que es el logo de Godot.

![Propiedad Texture del logo](../images/img-claseGestionEscenas/71-textura-logo-propiedad.png)

También cambiamos **Expand Mode** a **Fit Width** y el tamaño mínimo a `130 × 130`.

![Otras propiedades de la textura](../images/img-claseGestionEscenas/72-textura-propiedades.png)

Por último vamos a configurar el `Label`. Le escribimos el texto **"Bienvenido"** y, en **Label Settings**, elegimos **Nuevo LabelSettings** para cambiarle la fuente.

<div class="imagenes-dobles">
  <img src="../images/img-claseGestionEscenas/73-label-settings.png" alt="Nuevo LabelSettings">
  <img src="../images/img-claseGestionEscenas/74-label-fuente.png" alt="Propiedad Font de LabelSettings">
</div>

En **Font** le damos a **Carga Rápida** y seleccionamos la fuente ya descargada (ver [Créditos de Assets](#créditos-de-assets)). Como detalle, en el ejemplo se usó **Size** 65, color negro y un contorno (**Outline**) de tamaño 8 en blanco.

<div class="imagenes-dobles">
  <img src="../images/img-claseGestionEscenas/75-carga-rapida-fuente.png" alt="Carga Rápida de la fuente">
  <img src="../images/img-claseGestionEscenas/76-color-contorno-label.png" alt="Color y contorno del Label">
</div>

Nos quedaría algo así:

![Resultado del LogoSplash](../images/img-claseGestionEscenas/77-resultado-logo-splash.png)

### Transición Simple

A esta escena le vamos a agregar una transición simple, para que se vea algo bonito. Para ello agregamos otro **ColorRect** como hijo de **"LogoSplash"** (debajo de `Control`), de color negro y con el mismo tamaño y anclaje, para que cubra toda la pantalla.

<div class="imagenes-dobles">
  <img src="../images/img-claseGestionEscenas/78-agregar-nodo-transicion.png" alt="Segundo ColorRect hijo de LogoSplash">
  <img src="../images/img-claseGestionEscenas/79-transicion-config.png" alt="ColorRect negro con anclaje Completo">
</div>

Ahora agregamos un nodo **AnimationPlayer** y lo llamamos **"Animator"**.

![Agregar el nodo de animación](../images/img-claseGestionEscenas/80-agregar-animacion.png)

En el panel **Animación** elegimos **Animación → Nueva** y la llamamos **"animacion"**.

![Panel de animación](../images/img-claseGestionEscenas/81-animacion-panel.png)

![Crear nueva animación](../images/img-claseGestionEscenas/82-animacion-nueva.png)

![Animación nueva vacía](../images/img-claseGestionEscenas/83-animacion-config.png)

Con el **ColorRect** negro seleccionado, hacemos clic en el ícono de la llave al lado de **Color** y luego en **Crear**. Esto crea la pista y una clave en el segundo 0.

![Crear pista para la propiedad color](../images/img-claseGestionEscenas/84-duracion-animacion.png)

En la casilla con el ícono de reloj, a la derecha, cambiamos la duración de la animación a **4** segundos.

![Duración de 4 segundos](../images/img-claseGestionEscenas/85-insertar-clave-seg1.png)

En los segundos 1, 3 y 4 le vamos a insertar una clave (clic derecho sobre la pista → **Insertar Clave**).

![Insertar Clave](../images/img-claseGestionEscenas/86-insertar-clave-seg3.png)

![Claves en los segundos 0, 1, 3 y 4](../images/img-claseGestionEscenas/87-insertar-clave-seg4.png)

Le cambiamos la transparencia en los segundos **1** y **3**: seleccionamos la clave, abrimos su **Value** y bajamos **A** (alfa) a 0.

![Seleccionar la clave y cambiar su Value](../images/img-claseGestionEscenas/88-transparencia-seg3.png)

![Alfa en 0](../images/img-claseGestionEscenas/89-transparencia-seg1.png)

![Resultado de la transparencia animada](../images/img-claseGestionEscenas/90-resultado-transparencia.png)

Como resultado, la escena aparece desde negro, se mantiene y vuelve a negro:

![Demo de la animación del LogoSplash](../images/img-claseGestionEscenas/91-demo-animacion-logosplash.gif)

## LogoGodot y Menú Principal

También hicimos otra escena: **"LogoGodot"**, en la carpeta **"Godot"**, siguiendo el mismo proceso.

![Demo de la escena LogoGodot](../images/img-claseGestionEscenas/92-demo-logogodot.gif)

Hacemos una última escena llamada **"MenuPrincipal"**, en la carpeta **"Menu"**; esta escena no tiene animación. Solo tiene un `Control` con un `ColorRect` y un `CenterContainer` con un `Label`.

Estas serían las escenas que vamos a usar: `LogoSplash`, `LogoGodot` y `MenuPrincipal`.

![Escena Menú Principal](../images/img-claseGestionEscenas/93-escena-menuprincipal.png)

## Créditos de Assets

- **Fuente:** [FFF Forward](https://www.1001fonts.com/fff-forward-font.html), de Fonts For Flash. Gratis para uso personal y comercial; no se puede redistribuir. Archivo usado: `FFFFORWA.TTF`.
- **Logo:** `icon.svg`, el logo de Godot que viene con todo proyecto nuevo.
