# Export Presets y exportación Desktop

## ¿Qué son los Export Presets?

Los `Export Presets` son configuraciones guardadas que permiten exportar el proyecto a distintas plataformas.
Cada preset almacena parámetros específicos como:

- Plataforma de destino.
- Nombre del ejecutable.
- Ícono.
- Modo debug o release.
- Configuraciones de exportación.

Gracias a esto, un mismo proyecto puede exportarse fácilmente a diferentes sistemas operativos o entornos.

## Cómo crear Export Presets

### Paso 1 — Abrir la ventana de exportación

Con el proyecto abierto, ir a:
`Project → Export`

Se abrirá la ventana:
`Export`

### Paso 2 — Crear un Export Preset

En la parte izquierda de la ventana, presionar:
`Añadir...`

Godot mostrará la lista de plataformas disponibles.
Por ejemplo:

- Windows Desktop.
- Linux/X11.
- Web.
- Android.
- macOS.

### Paso 3 — Crear un preset para Windows

Seleccionar:
`Windows Desktop`. También se puede seleccionar Linux si se desea exportar para ese sistema.

Automáticamente aparecerá un nuevo preset en la lista izquierda.

### Paso 4 — Configurar el preset

Seleccionar el preset creado.

Desde el inspector de exportación se pueden modificar distintas configuraciones.
Por ejemplo:

- Export Path.
- Executable Name.
- Icon.
- Debug / Release.

### Paso 5 — Configurar el nombre del ejecutable y exportar

En:
`Export Path`

debemos elegir:

- Carpeta destino.
- Nombre del archivo.

Por ejemplo:
`Builds/MyGame.exe`

![Nombre del ejecutable](../images/img-claseBuildSettings/image5.png)

Dentro de las opciones del Export Preset también es posible configurar información adicional del ejecutable.
Por ejemplo:

- Nombre del producto.
- Descripción.
- Versión.
- Empresa desarrolladora.

Estos datos funcionan como metadata de la aplicación exportada y ayudan a identificar el proyecto una vez compilado.
Una vez que configuremos todo lo que creamos necesario, debemos seleccionar la opción `Exportar Proyecto`.

## Exportación para Linux

La exportación a Linux se realiza de manera muy similar a la exportación para Windows.

Desde:
`Project → Export` se debe crear un nuevo Export Preset seleccionando: `Linux/X11`

Luego, tal como se realizó anteriormente, se configura una ruta de exportación, en este ejemplo dentro de la carpeta `builds`.

Por ejemplo:
`builds/linux/PhantomCameraLinux.x86_64`

Finalmente, presionando:
`Export Project` Godot generará el ejecutable correspondiente para sistemas Linux.

La principal diferencia respecto a Windows es el formato del archivo exportado.

Windows utiliza archivos:
`.exe`

Mientras que Linux utiliza ejecutables:
`.x86_64`. Sin embargo, el proceso de configuración y exportación es prácticamente el mismo.
