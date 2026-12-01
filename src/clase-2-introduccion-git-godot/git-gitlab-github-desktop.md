# Las herramientas de Git

Para trabajar con proyectos de videojuegos de forma ordenada, utilizaremos tres herramientas relacionadas pero diferentes: Git, GitLab y GitHub Desktop.

## Git

Git es un sistema de control de versiones distribuido.

Permite registrar los cambios realizados sobre los archivos de un proyecto, volver a versiones anteriores, trabajar en ramas y coordinar el trabajo entre varias personas.

Fue creado por Linus Torvalds y actualmente es una de las herramientas más utilizadas por programadores.

Sitio oficial:
[Git](https://git-scm.com/)

## GitLab

GitLab es una plataforma web que permite alojar repositorios remotos.

Un repositorio remoto es un espacio en la nube donde se guardan los archivos del proyecto junto con su historial de versiones.

En esta materia se utilizará GitLab como plataforma principal para alojar los proyectos.

GitLab ofrece dos tipos de visibilidad para un repositorio:

- **Público**: cualquier persona puede verlo, aunque no tenga cuenta.
- **Privado**: solo pueden acceder las personas que el dueño invite explícitamente.

Además de alojar código, GitLab incluye herramientas integradas de CI/CD (integración y despliegue continuo), útiles para automatizar pruebas y builds del proyecto más adelante.

Sitio oficial:
[GitLab](https://about.gitlab.com)

### Cómo crear un repositorio en GitLab

1. **Crear una cuenta en GitLab.** Ingresá a [GitLab](https://gitlab.com) y registrate con tu email, o con tu cuenta de Google/GitHub para agilizar el proceso.
2. **Crear un nuevo proyecto.** Una vez logueado, hacé clic en **"New project"** (o "Crear proyecto nuevo") desde el dashboard principal.
3. **Elegir "Create blank project".** Seleccioná la opción de proyecto en blanco si empezás de cero, o "Import project" si ya tenés el código en otro lado.
4. **Completar los datos del proyecto.** Poné un nombre para el proyecto, elegí si va a ser público o privado, y opcionalmente marcá "Initialize repository with a README".
5. **Crear el proyecto.** Hacé clic en **"Create project"**. GitLab va a generar automáticamente la URL del repositorio remoto.

## GitHub Desktop

GitHub Desktop es una aplicación de escritorio que permite usar Git mediante una interfaz gráfica.

Aunque se llama GitHub Desktop, también puede utilizarse para trabajar con repositorios alojados en GitLab.

Su función es facilitar acciones como:

- clonar repositorios;
- ver cambios en archivos;
- hacer commits;
- realizar push;
- realizar pull;
- cambiar de rama.

Sitio oficial:
[GitHub Desktop](https://desktop.github.com/)

## No confundir

| Herramienta    | Función                                 |
| -------------- | --------------------------------------- |
| Git            | Sistema de control de versiones         |
| GitLab         | Plataforma web para alojar repositorios |
| GitHub Desktop | Aplicación visual para usar Git         |

Git se encarga del versionado.

GitLab guarda el repositorio en la nube.

GitHub Desktop permite trabajar con Git de manera más amigable desde Windows.
