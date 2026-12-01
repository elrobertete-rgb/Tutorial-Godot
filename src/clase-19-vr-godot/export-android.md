# Export a Android

Exportar a un casco Android independiente (standalone) en Godot significa empaquetar tu juego para que se ejecute directamente en dispositivos de Realidad Virtual que no requieren una PC para funcionar.

Esto genera un archivo instalable (APK) para visores como Meta Quest, Pico o HTC Vive, ya que la mayoría de headsets standalone usan Android como su sistema operativo.

## Antes de Empezar

Es recomendable que, por las dudas, verifiques la documentación antes para asegurarte de que no hay cambios en el proceso de exportación. Andá al siguiente link para ver la documentación de Godot 4.8 (la versión "latest" de la documentación, que incluye las novedades de 4.8):

[Documentación sobre exportación para Android](https://docs.godotengine.org/en/latest/tutorials/export/exporting_for_android.html)

## Instalar Java y el Android SDK

Para exportar a Android hacen falta el SDK de Java y el de Android. Hay dos formas de instalarlos, según lo que muestre el menú **Project**:

- **Si aparece Project → Setup Android Build…** (Godot 4.8 final): tocalo y seguí los diálogos. Godot descarga e instala los dos SDK en una carpeta propia y carga sus rutas.
- **Si aparece Project → Install Android Build Template…** (versiones de prueba de 4.8, como la dev1, o versiones anteriores): ese menú **no** instala Java ni el SDK; solo prepara el build con Gradle, que se usa más adelante en este capítulo. Los SDK los tenés que instalar a mano:
  1. Instalá el [JDK 17 de Adoptium](https://adoptium.net/temurin/releases/?variant=openjdk17&version=17&os=windows&arch=x64) con las opciones por defecto. Queda en una carpeta como `C:\Program Files\Eclipse Adoptium\jdk-17.0.x-hotspot`.
  2. Instalá [Android Studio](https://developer.android.com/studio/) y, al abrirlo por primera vez, elegí la configuración **Standard**. Descarga el Android SDK en `C:\Users\<usuario>\AppData\Local\Android\Sdk`.
  3. En la pantalla de inicio de Android Studio, andá a **More Actions → SDK Manager → SDK Tools**, activá **Show Package Details** (abajo a la derecha) y marcá **Android SDK Build-Tools** 36.1.0, **Android SDK Platform-Tools**, **Android SDK Command-line Tools (latest)**, **NDK** 29.0.14206865 y **CMake** 3.22.1. El NDK y CMake hacen falta porque este capítulo exporta con Gradle. Tocá **Apply**.
  4. Cargá las dos carpetas en Godot, como se ve más abajo en «Revisar las rutas y el Keystore».

## Instalar las plantillas de export

Volviendo a Godot, andá a **Editor → Manage Export Templates…**. En **Available Templates**, marcá **Android** (dentro de **Mobile**) y tocá **Install Selected Templates**. Al terminar, **Android** aparece en **Installed Templates**.

![Export Templates](../images/img-claseVR/export-templates.png)

## Revisar las rutas y el Keystore

Andá a **Editor → Editor Settings → Export → Android** y revisá que **Java SDK Path** (la carpeta del JDK) y **Android SDK Path** (la carpeta `Sdk`, que contiene `platform-tools`) tengan una ruta. Si falta alguna, el preset de Android de **Project → Export** lo avisa con errores en rojo, como «A valid Java SDK path is required in Editor Settings» o «Missing 'platform-tools' directory».

![Volver a Export y Android](../images/img-claseVR/135-volver-a-export-android.png)

El **Debug Keystore** normalmente ya viene creado por Godot (en la imagen se ve su ruta), y su contraseña es `android`.

Si ese campo está vacío, podés crear uno vos. Abrí CMD como administrador y andá a la carpeta `bin` de tu JDK, por ejemplo: **`cd C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot\bin`** (la carpeta cambia según la versión). Una vez ahí, ejecutá el siguiente código para crear el keystore:

```text
keytool -genkey -v -keystore debug.keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "C=US, O=Android, CN=Android Debug"
```

Y en Godot, hacé click en el ícono mostrado en la imagen, andá a esa carpeta y abrí el archivo `debug.keystore`. La pass es `android`.

![Ícono para elegir el Debug Keystore](../images/img-claseVR/136-icono-keystore-godot.png)

## Instalar el plugin de OpenXR Vendors

Godot nos ofrece un plugin adicional necesario para exportar a dispositivos VR con Android. Buscalo en la pestaña **Asset Store** como "Godot OpenXR Vendors Plugin", publicado por **Godot XR**, e instalalo.

![Godot OpenXR Vendors plugin v5](../images/img-claseVR/138-godot-openxr-vendors-plugin.png)

Si todavía no lo hiciste, andá a **Project → Setup Android Build…** (en versiones anteriores de Godot se llamaba **Install Android Build Template…**, como en la imagen).

![Install Android Build Template en el menú Project](../images/img-claseVR/139-instalar-vendors-plugin.png)

Después andá a **Project → Export**.

![Export Quest Bundle](../images/img-claseVR/140-export-quest-bundle.png)

Hacé clic en **Add…** y elegí **Android**. Ponele un nombre (por ejemplo, `Quest`, por Meta Quest) y activá **Use Gradle Build**.

![Activar Build Gradle y otras opciones](../images/img-claseVR/141-activar-build-gradle.png)

### Configurar las opciones de export

Activá también las siguientes opciones en el export:

- En **"XR Features"**, y **"XR Mode"**, seleccioná **"OpenXR"** en vez de Regular.
- En esa misma sección, activá **"Enable Meta Plugin"**, si es que estás usando un Meta Quest.
- Yendo casi abajo de todo, en **"Meta XR Features"**, poné **"Hand Tracking"** en **"Required"**, **"Frequency"** en **"High"** para mejor fluidez, y activá el soporte para los distintos Quests.
- Si te sale un error acerca de "ETC2/ASTC", apretá en **"Fix Import"**.

## Exportar el Juego

Ya por último, hacé click en el ícono marcado en azul, y con tu headset conectado a tu computadora, seleccionalo para comenzar la exportación.

También, si volvés al menú de Export, podés generar un `.apk` si hacés click en **"Export Project"**.

En ese caso, vas a tener que usar un software externo como SideQuest para instalar el `.apk` en tu casco.

Este último es un caso de **"side loading"**, que es el proceso de instalar una aplicación en un dispositivo móvil desde una fuente externa o no oficial.

Si no encontrás el juego en tu headset, filtrá las aplicaciones por fuentes desconocidas.

Con esto ya tenés tu primer videojuego de realidad virtual en Godot, y es solo el comienzo de todo lo que permite el desarrollo VR.

## Proyecto terminado

El autor de este capítulo armó, a partir de lo explicado, un conjunto de minijuegos (tiro al blanco, baseball y parkour): [Proyecto terminado](https://drive.google.com/file/d/1kOdIOaSWcPDD8DedUwOnasFNPGqWSOm_/view?usp=sharing).
