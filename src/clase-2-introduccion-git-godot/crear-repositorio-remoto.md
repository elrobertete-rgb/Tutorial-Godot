# Crear repositorio remoto

Para trabajar con Git y Godot, primero se debe crear un repositorio remoto y luego clonarlo en una máquina local.

El repositorio remoto permite guardar los archivos del proyecto y la información del versionado.

## 1. Instalar GIT

Debemos instalar GIT con la última versión.

Sitio oficial:
[Git](https://git-scm.com/)

## 2. Crear una cuenta en GitLab

Posteriormente, crearemos una cuenta en GitLab para poder alojar el repositorio remoto del proyecto.

Sitio oficial:
[GitLab](https://about.gitlab.com/)

## 3. Crear un proyecto en GitLab

Una vez creada la cuenta en GitLab, se debe crear un proyecto. Ese proyecto será el repositorio remoto donde se guardarán los archivos del juego y la información del versionado.

## 4. Otorgar permisos de desarrollador

Otorgar permisos de desarrollador a los demás si trabajan en grupo. Esto permite que los integrantes del equipo puedan interactuar con el repositorio.

## 5. Desproteger la branch principal

Desproteger la branch principal a modo de prueba permite trabajar directamente sobre la rama principal.

## 6. Copiar la URL del repositorio

Hay que copiar la URL del repositorio para clonarlo con HTTPS.

## 7. Clonar el repositorio con GitHub Desktop

GitHub Desktop permite clonar el repositorio usando la URL obtenida desde GitLab. Les va a generar una carpeta para su repositorio local para que tengan y modifiquen los archivos de su juego. GitHub Desktop va a estar atento para mostrarles siempre los cambios que se pueden commitear.

## 8. Primer push con .gitignore

Si el repositorio fue creado por primera vez hay que poner los archivos del juego y pushearlos al remoto.

Acordarse de subir el `.gitignore` al repositorio para que ignore extensiones de archivos que no haya que subir.
Generalmente son archivos que se generan producto de la compilación del código fuente.

Normalmente en Godot, el `.gitignore` ya viene integrado: al crear el proyecto con la opción **Version Control Metadata: Git**, Godot genera uno básico.

Si no lo tienen, o quieren uno más completo, creen un archivo llamado `.gitignore` en la raíz del proyecto (junto a `project.godot`) y peguen el siguiente contenido, basado en la [plantilla oficial de GitHub para Godot](https://github.com/github/gitignore/blob/main/Godot.gitignore):

```text
# Godot 4.2+ specific ignores
~*.dll

# Godot 4+ specific ignores
.godot/
.nomedia

# Godot-specific ignores
.import/
export.cfg
export_credentials.cfg
*.tmp

# Imported translations (automatically generated from CSV files)
*.translation

# Mono-specific ignores
.mono/
data_*/
mono_crash.*.json

# Export outputs
*.exe
# Uncomment if your project does not version PCK files as runtime dependencies.
# *.pck
```
