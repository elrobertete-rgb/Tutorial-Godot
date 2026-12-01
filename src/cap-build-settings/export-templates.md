# Export Templates

## ¿Qué son los Export Templates?

Los `Export Templates` son archivos que Godot utiliza para convertir un proyecto en una aplicación ejecutable para distintas plataformas.

Por ejemplo:

- Windows.
- Linux.
- Web/HTML5.

Sin estos templates, Godot no puede generar builds exportables del juego.

## Cómo crear un Export Template

### Paso 1 — Abrir el administrador de templates

Con el proyecto abierto, ir a:
`Editor → Manage Export Templates (Administrar Plantillas de Exportación)`

Se abrirá una ventana llamada:
`Export Template Manager (Gestor de Plantillas de Exportación)`

![Export Template Manager](../images/img-claseBuildSettings/image2.png)

### Paso 2 — Verificar el estado de los templates

Dentro de la ventana aparecerá información indicando si los templates están instalados o no.

Si no están instalados, Godot mostrará un mensaje similar a:
`No templates installed`

![Templates no instalados](../images/img-claseBuildSettings/image12.png)

### Paso 3 — Descargar los templates

Presionar:
`Download and Install`

Godot descargará automáticamente los templates correspondientes a la versión actual del motor.

Importante: la versión de los templates debe coincidir con la versión de Godot utilizada en el proyecto.
Por ejemplo:

- Godot 4.8
- Export Templates 4.8

### Paso 4 — Esperar la instalación

Una vez finalizada la descarga:

- Godot instalará automáticamente los templates.
- Aparecerá un mensaje indicando que fueron instalados correctamente.
- El proyecto ya podrá exportarse a distintas plataformas.

### Paso 5 — Verificar que funcionan

Ir a:
`Project → Export`

Si los templates fueron instalados correctamente:

- Ya será posible crear presets de exportación.
- Las plataformas aparecerán disponibles al tocar la opción Añadir.
  ![Verificación de templates](../images/img-claseBuildSettings/image3.png)
  ![Plataformas disponibles](../images/img-claseBuildSettings/image4.png)

##
