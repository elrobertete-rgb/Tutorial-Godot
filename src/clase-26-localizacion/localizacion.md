# Localización con dos idiomas en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Implementar un sistema bilingüe (español/inglés) en Godot.
> - Usar textos traducibles y cambiar de idioma en runtime.
> - Aplicar autotranslate en nodos y persistir el idioma elegido.
>
> **Requisitos previos:** GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y manejo de [UI](../clase-17-ui-godot/introduccion.md).

## Introducción

La localización permite adaptar un videojuego a distintos idiomas y regiones sin duplicar escenas ni modificar manualmente cada texto. En este capítulo se implementa un sistema bilingüe (español e inglés) sobre un juego 2D simple, con carteles de instrucciones, un menú de idioma, textos traducibles, cambio de idioma en runtime y persistencia del idioma elegido por el jugador.

El objetivo no es solamente traducir textos, sino entender cómo Godot organiza las traducciones y cómo se pueden aplicar tanto en nodos visuales como en código.

## ¿Qué es la localización con dos idiomas?

La localización consiste en separar los textos visibles del juego de la lógica interna del proyecto. En lugar de escribir frases directamente en los nodos o scripts, se utilizan claves de traducción. Según el idioma seleccionado, Godot reemplaza esas claves por el texto correspondiente en español o inglés.

De esta forma, el mismo nodo Label puede mostrar distintos textos sin cambiar la escena. Esto facilita el mantenimiento del proyecto y permite agregar nuevos idiomas en el futuro sin rearmar toda la interfaz.

En vez de escribir directamente "Presiona ESPACIO para saltar", se escribe una clave como `JumpInstructionText`. Luego, Godot busca esa clave en los archivos de traducción y muestra el texto correspondiente al idioma activo. Por ejemplo, para la clave `JumpInstructionText`:

- Español: Presiona ESPACIO para saltar.
- Inglés: Press SPACE to jump.

## Proyecto base utilizado

Para el desarrollo de este capítulo se utilizó como base un mini proyecto 2D del capitulo [Panthom Camera](../clase-20-camara/phantom-camera.md). protagonizado por Scorpion, con movimiento, salto, recolección de monedas, cámaras con Phantom Camera y carteles de instrucciones.

A partir de este proyecto se fueron incorporando progresivamente las distintas funcionalidades relacionadas con la localización, permitiendo observar de forma práctica cómo adaptar un videojuego a múltiples idiomas.

Se recomienda utilizar este proyecto como punto de partida para reproducir los ejemplos presentados en el capítulo. Sin embargo, todas las técnicas explicadas pueden aplicarse también a proyectos propios, independientemente de su tamaño o temática.

[Link del Proyecto base utilizado](https://drive.google.com/file/d/1BMF95Wa3SVftAv25ye0-tDdXRJ0FD82T/view?usp=sharing)

## Archivos de traducción: CSV, PO y POT

Godot permite trabajar con distintos formatos de traducción. Los más comunes son CSV, PO y POT.

El formato CSV es una tabla simple donde cada fila representa una clave de traducción y cada columna representa un idioma. Es el formato más fácil de usar para proyectos chicos, prototipos o tutoriales, porque se puede editar con un editor de texto, Excel o Google Sheets.

Los archivos PO son más utilizados en proyectos grandes o profesionales, ya que permiten manejar traducciones con más información, comentarios, contexto y control sobre el estado de cada traducción. Los archivos POT, por otro lado, funcionan como plantillas base: contienen los textos o claves originales y luego se usan para generar archivos .po por cada idioma.

En este capítulo se utilizará CSV, porque es el formato más directo para demostrar el funcionamiento de la localización en Godot.

## Creación del archivo CSV

**1. Crear la carpeta.** Con el explorador de archivos, entrá a la carpeta del proyecto y creá una carpeta llamada `translations` (en Godot se verá como `res://translations/`).

![Carpeta translations dentro del proyecto](../images/Imagenes-localizacion/image15.png)

**2. Crear el archivo.** Dentro de esa carpeta, creá un archivo de texto llamado `translations.csv`.

![Archivo translations.csv](../images/Imagenes-localizacion/image17.png)

**3. Escribir las traducciones.** La primera fila indica los idiomas: la primera columna se llama `keys`, y luego vienen las columnas `es` y `en`, correspondientes a español e inglés. Cada fila siguiente es una clave con su texto en cada idioma. Copiá este contenido:

```csv
keys,es,en
MovementInstructionText,Usa ← → para moverte,Use ← → to move
JumpInstructionText,Presiona ESPACIO para saltar,Press SPACE to jump
CoinCollectInstructionText,Recoge la moneda,Collect the coin
AtackInstructionText,Presiona F para atacar,Press F to attack
ButtonES,Español,Spanish
ButtonEN,Inglés,English
ButtonExitGame,Salir,Exit
DeathZoneText,Zona de la Muerte,Death Zone
```

Las cuatro primeras claves son los carteles de instrucciones, `ButtonES`, `ButtonEN` y `ButtonExitGame` son los botones del menú de idioma, y `DeathZoneText` es el cartel de la zona de muerte.

Todas las filas tienen que usar el mismo separador (acá, comas) y el archivo tiene que guardarse en **UTF-8**, para que se vean bien los acentos y las flechas. Conviene escribirlo con el Bloc de notas o VS Code: si se abre y se guarda con Excel, los caracteres especiales pueden romperse (por ejemplo, las flechas aparecen como "â†").

## Importar el CSV en Godot

**1. Reimportar.** Volvé a Godot y buscá `translations.csv` en el panel **Sistema de Archivos**. Godot lo importa solo; si no lo detecta, hacé clic derecho sobre el archivo y elegí **Reimportar**.

![Importar CSV](../images/Imagenes-localizacion/image18.png)

**2. Verificar los archivos generados.** Al importarlo correctamente, Godot genera un archivo `.translation` por idioma: `translations.es.translation` y `translations.en.translation`. Estos archivos son los recursos reales que Godot utilizará para mostrar cada idioma.

![Importar CSV](../images/Imagenes-localizacion/image20.png)

## Agregar traducciones al proyecto

**1. Abrir la configuración.** Andá a **Proyecto → Configuración del Proyecto → Localización → Traducciones**.

![Importar CSV](../images/Imagenes-localizacion/image19.png)

**2. Agregar los archivos.** Tocá **Añadir…** y seleccioná `translations.es.translation` y `translations.en.translation`.

![Importar CSV](../images/Imagenes-localizacion/image26.png)

**3. Comprobar.** Los dos archivos tienen que aparecer en la lista. A partir de este momento, cualquier texto que use una clave registrada en el CSV podrá traducirse al idioma activo.

![Importar CSV](../images/Imagenes-localizacion/image21.png)

## ¿Qué cambia si se usa PO/POT en lugar de CSV?

En este capítulo se utilizó CSV porque es el formato más simple para una demostración práctica: en un solo archivo se concentran las claves y los textos de cada idioma. Al importar ese CSV, Godot genera automáticamente los archivos `.translation` de cada idioma.

Con PO/POT el flujo se organiza de otra manera. Los archivos `.po` y `.pot` también son archivos de texto plano, por lo que se pueden abrir con Bloc de notas, VS Code, Notepad++ o herramientas especializadas como Poedit. La diferencia es que no funcionan como una tabla con todos los idiomas juntos, sino como archivos separados.

El archivo `.pot` funciona como plantilla base. Contiene las claves o textos originales del juego, pero no las traducciones finales:

```text
msgid "JumpInstructionText"
msgstr ""

msgid "CoinCollectInstructionText"
msgstr ""
```

A partir de esa plantilla se crea un archivo `.po` por idioma, con las traducciones completas en `msgstr`. En español:

```text
msgid "JumpInstructionText"
msgstr "Presiona ESPACIO para saltar"

msgid "CoinCollectInstructionText"
msgstr "Recoge la moneda"
```

Y en inglés:

```text
msgid "JumpInstructionText"
msgstr "Press SPACE to jump"

msgid "CoinCollectInstructionText"
msgstr "Collect the coin"
```

En resumen, con CSV se trabaja con una tabla única (`translations.csv`), mientras que con PO/POT se trabaja con una plantilla y un archivo por idioma (`translations.pot`, `translations.es.po` y `translations.en.po`). Los `.po` se importan en Godot y se agregan en **Proyecto → Configuración del Proyecto → Localización → Traducciones**, igual que los `.translation` generados desde el CSV.

A partir de ese punto, el uso dentro del juego no cambia: los Label, Button, AutoTranslate, `tr()` y `TranslationServer.set_locale()` siguen funcionando con las mismas claves. Lo que cambia es la forma de organizar, editar e importar las traducciones. Por eso, para este capítulo se eligió CSV: es más directo, más fácil de visualizar y suficiente para un sistema bilingüe simple.
