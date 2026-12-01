# Android: simulación, debug y permisos

## Qué se puede probar en el editor

El editor sirve para buena parte del desarrollo, pero no reemplaza al celular:

| Se puede probar en la PC                                               | Hay que probarlo en el celular                  |
| ---------------------------------------------------------------------- | ----------------------------------------------- |
| La pantalla vertical (**Viewport Width/Height** y **Window Override**) | Los sensores: en la PC marcan `(0, 0, 0)`       |
| El tap y el joystick con el mouse (**Emulate Touch From Mouse**)       | El multitouch real, como el pinch con dos dedos |
| El zoom con la rueda del mouse                                         | El rendimiento del juego en el teléfono         |

## Preparar Godot para Android

Estos pasos se hacen una sola vez por computadora. Antes de empezar, conviene revisar la [documentación de exportación para Android](https://docs.godotengine.org/en/latest/tutorials/export/exporting_for_android.html), por si cambió algo en el proceso.

**1. Instalar las plantillas de export.** Son los archivos que usa Godot para armar el juego para cada plataforma. En **Editor → Manage Export Templates…**, en **Available Templates**, marcar **Android** (dentro de **Mobile**) y tocar **Install Selected Templates**. Al terminar, **Android** aparece en **Installed Templates**.

![Manage Export Templates](../images/Imagenes-Mobile/manage-export-templates.png)

**2. Instalar Java y el Android SDK.** Para exportar a Android hacen falta el SDK de Java y el de Android. Hay dos formas de instalarlos, según lo que muestre el menú **Project**:

- **Si aparece Project → Setup Android Build…** (Godot 4.8 estable): tocarlo y seguir los diálogos. Godot descarga e instala los dos SDK en una carpeta propia y carga sus rutas.
- **Si aparece Project → Install Android Build Template…** (versiones de prueba de 4.8, como la dev1, o versiones anteriores): ese menú **no** instala Java ni el SDK; solo prepara un build con Gradle, que este juego no usa. Hay que instalarlos a mano:
  1. Instalar el [JDK 17 de Adoptium](https://adoptium.net/temurin/releases/?variant=openjdk17&version=17&os=windows&arch=x64) con las opciones por defecto. Queda en una carpeta como `C:\Program Files\Eclipse Adoptium\jdk-17.0.x-hotspot`.
  2. Instalar [Android Studio](https://developer.android.com/studio/) y, al abrirlo por primera vez, elegir la configuración **Standard**. Descarga el Android SDK en `C:\Users\<usuario>\AppData\Local\Android\Sdk`.
  3. En la pantalla de inicio de Android Studio, ir a **More Actions → SDK Manager → SDK Tools**, activar **Show Package Details** (abajo a la derecha) y marcar **Android SDK Build-Tools** 36.1.0, **Android SDK Platform-Tools** y **Android SDK Command-line Tools (latest)**. Tocar **Apply**.
  4. Cargar las dos carpetas en Godot, como en el paso 3.

**3. Revisar las rutas y el keystore.** En **Editor → Editor Settings → Export → Android**, revisar que **Java SDK Path** (la carpeta del JDK) y **Android SDK Path** (la carpeta `Sdk`, que contiene `platform-tools`) tengan una ruta. Si falta alguna, el preset de Android de **Project → Export** lo avisa con errores en rojo, como «A valid Java SDK path is required in Editor Settings» o «Missing 'platform-tools' directory».

El **Debug Keystore** es la firma que Android exige para instalar una app de prueba. Normalmente Godot ya lo crea, y su contraseña es `android`. Si el campo está vacío, se puede crear uno: abrir CMD, ir a la carpeta `bin` del JDK (por ejemplo, `cd C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot\bin`; la carpeta cambia según la versión) y ejecutar:

```text
keytool -genkey -v -keystore debug.keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "C=US, O=Android, CN=Android Debug"
```

Después, en **Debug Keystore**, tocar el ícono de carpeta y elegir el archivo `debug.keystore` que se creó. En **Debug Keystore User** va `androiddebugkey` y en **Debug Keystore Pass**, `android`.

## Preparar el celular

**4. Activar la depuración por USB.** Los nombres cambian un poco según la marca del teléfono:

1. En **Ajustes → Acerca del teléfono**, tocar siete veces **Número de compilación**. Aparece el aviso de que se activaron las **Opciones de desarrollador**.
2. En **Ajustes → Sistema → Opciones de desarrollador**, activar **Depuración por USB**.
3. Conectar el celular a la computadora con un cable USB y aceptar el mensaje **¿Permitir depuración por USB?**.

## Ejecutar el juego en el celular

**5. Crear el preset de Android.** En **Project → Export**, tocar **Add…** y elegir **Android**. Revisar que esté activada la opción **Runnable**, que permite ejecutar este preset desde el editor. Si aparece un error sobre la compresión de texturas (ETC2/ASTC), tocar **Fix Import**.

**6. Ejecutar con Remote Deploy.** Con el celular conectado, en la barra de arriba del editor, a la derecha de los botones de ejecutar, aparece el botón **Remote Deploy**, con el ícono de Android. Al tocarlo y elegir el celular, Godot arma una versión de prueba, la instala y la abre en el teléfono.

Mientras el juego corre en el celular, los errores y los `print` aparecen en el panel **Output** del editor, igual que al probar en la PC.

**7. Probar.** En el celular:

- El juego arranca con sensores: inclinar el teléfono inclina la plataforma.
- `LabelDebug` muestra los valores del giroscopio y del acelerómetro. Con el teléfono quieto, el acelerómetro marca alrededor de 9.8.
- Una sacudida fuerte hace saltar la pelota.
- El zoom se hace con dos dedos, y con zoom, un dedo mueve la vista.
- En **Pausa**, desactivar **Usar sensores** muestra el joystick.

> **Si en el celular la plataforma se inclina al revés:** según el modelo, los ejes del giroscopio pueden venir con otro signo. Se corrige cambiando el signo en `leer_giroscopio`: `-gyro.x` en lugar de `gyro.x`, o `gyro.y` en lugar de `-gyro.y`.

**Instalar sin cable.** En **Project → Export**, **Export Project** genera un archivo `.apk`. Copiándolo al celular, se puede instalar sin la computadora. Android pide permiso para instalar apps de fuentes desconocidas.

## Permisos Android

No todos los recursos del teléfono muestran un aviso de permiso:

- **Sensores básicos:** el acelerómetro y el giroscopio no muestran ningún aviso al usuario. Por eso este juego no pide permisos.
- **Permisos peligrosos:** la cámara, el micrófono, la ubicación y los archivos sí requieren que el usuario los acepte mientras usa la app.
- **En Godot:** los permisos se marcan en el preset de Android, en **Project → Export**, sección **Permissions**. Para pedirlos mientras el juego corre, se usa `OS.request_permissions()`.

## Para seguir aprendiendo

- [Exporting for Android](https://docs.godotengine.org/en/latest/tutorials/export/exporting_for_android.html) y [One-click deploy](https://docs.godotengine.org/en/latest/tutorials/export/one-click_deploy.html): la documentación de Godot sobre exportar y ejecutar el juego en Android (en inglés).
- [`InputEventScreenTouch`](https://docs.godotengine.org/en/latest/classes/class_inputeventscreentouch.html), [`InputEventScreenDrag`](https://docs.godotengine.org/en/latest/classes/class_inputeventscreendrag.html) y [`VirtualJoystick`](https://docs.godotengine.org/en/latest/classes/class_virtualjoystick.html): la referencia de las clases de Godot para el input táctil (en inglés).
- [`Input`](https://docs.godotengine.org/en/latest/classes/class_input.html): la referencia de la clase, con `get_accelerometer()` y `get_gyroscope()` (en inglés).
- [Motion sensors](https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion): la guía de Android Developers sobre los sensores de movimiento (en inglés).

## Proyecto terminado

El proyecto con todos los pasos del capítulo hechos: [Proyecto terminado](https://drive.google.com/file/d/1i4kQUEsVTcbeq5hYym_RmgDitlcUOdij/view?usp=sharing).
