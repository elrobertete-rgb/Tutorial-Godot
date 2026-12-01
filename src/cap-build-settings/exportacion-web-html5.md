# Exportación a Web HTML5

La exportación Web permite ejecutar el juego directamente desde un navegador utilizando tecnologías como:

- HTML5.
- JavaScript.
- WebAssembly.

Esto facilita compartir el proyecto online o subirlo a plataformas como itch.io.
Antes de comenzar, es necesario tener instalados los Export Templates.

## Paso 1 — Crear el Export Preset Web

Ir a:
`Project → Export`

En la ventana de exportación, presionar:
`Add`

Luego seleccionar:
`Web`

Automáticamente se creará un nuevo preset llamado Web.

## Paso 2 — Configurar la ruta de exportación

En `Export Path`, crear una carpeta específica para la versión web del proyecto.

Tal como se hizo anteriormente con Windows Desktop, se recomienda mantener los builds organizados dentro de una carpeta `builds`.
Por ejemplo:

`builds/web/index.html`

Es importante que el archivo principal se llame:
`index.html`

Muchas plataformas web esperan ese nombre para detectar automáticamente la página principal del juego.

## Paso 3 — Configurar información básica del proyecto

Dentro del preset Web también se pueden configurar datos similares a los utilizados en Windows Desktop.
Por ejemplo:

- Nombre del producto.
- Descripción.
- Íconos.
- Orientación.
- Color de fondo.

Estos datos funcionan como metadata de la exportación web y ayudan a identificar correctamente el proyecto dentro del navegador.

## Paso 4 — Exportar el proyecto

Presionar:
`Export Project`

Luego guardar el archivo en la carpeta configurada anteriormente.
Al finalizar, Godot generará múltiples archivos necesarios para la versión web.

Por ejemplo:

- `index.html`.
- `index.js`.
- `index.pck`.
- `index.wasm`.

Todos estos archivos son necesarios para ejecutar correctamente el juego en navegador.

## Paso 5 — Ejecutar la exportación Web

A diferencia de Windows Desktop, la exportación HTML5 no debe abrirse directamente haciendo doble click sobre el archivo `.html`.

Esto ocurre porque los navegadores bloquean ciertos recursos locales por motivos de seguridad.

Si se intenta abrir directamente, puede aparecer un error similar a:
`Failed to fetch`

Por esta razón, las exportaciones Web normalmente se ejecutan utilizando:

- Servidores locales.
- Plataformas online.
- Servicios de hosting web.

## Paso 6 — Publicar el juego en itch.io

Para probar el juego fácilmente desde navegador, se puede utilizar itch.io.

Dentro de la carpeta del proyecto:
`builds/web` debemos seleccionar todos los archivos exportados y comprimirlos en un archivo `.zip`.
Por ejemplo, el `.zip` debe incluir:

- `index.html`.
- Archivos `.js`.
- Archivos `.pck`.
- Archivos `.wasm`.
- Otros recursos generados por Godot.

Importante: el `.zip` debe contener los archivos directamente, no una carpeta adicional dentro.

Luego, dentro de itch.io:

1. Crear un nuevo proyecto.
2. En la sección `Kind of Project`, elegir `HTML`.
3. Subir el archivo `.zip`.
4. Guardar el proyecto.

itch.io detectará automáticamente el archivo `index.html` y permitirá ejecutar el juego directamente desde el navegador.

## Explicación conceptual

La exportación Web transforma el proyecto de Godot en una aplicación compatible con navegadores modernos.

Gracias a HTML5 y WebAssembly, el juego puede ejecutarse online sin necesidad de instalar programas adicionales.
Esto facilita la distribución y accesibilidad del proyecto.

## Aclaración sobre la exportación Web

Las exportaciones Web de Godot pueden probarse o publicarse de distintas maneras.
Durante el desarrollo, una opción común es ejecutarlas mediante un servidor local.

Por ejemplo:

- Usando Live Server en Visual Studio Code.
- Levantando un servidor simple desde la terminal.

Esto es necesario porque los navegadores suelen bloquear ciertos recursos cuando el archivo `index.html` se abre directamente desde el sistema.

En este tutorial, por practicidad, se utilizó itch.io como plataforma de prueba y publicación.

Esta opción permite subir la exportación Web comprimida en un `.zip` y ejecutar el juego directamente desde el navegador, sin tener que configurar manualmente un servidor local.

Además, es importante recordar que la versión Web no depende solo del archivo `index.html`.
También necesita los archivos:

- `.js`.
- `.pck`.
- `.wasm`.
- Y otros recursos generados por Godot.
