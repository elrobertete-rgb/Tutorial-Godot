# Introducción a Build Settings

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Instalar y gestionar los Export Templates de Godot.
> - Configurar Export Presets para exportar a Windows, Linux y Web/HTML5.
> - Ajustar configuraciones de proyecto para una build de producción.
> - Comprender el Stretch Mode para el escalado de la ventana.
>
> **Requisitos previos:** tener un proyecto de Godot funcional que quieras exportar.

En este tutorial se explicará cómo preparar un proyecto de Godot para ser exportado y ejecutado fuera del editor.
El objetivo es comprender las configuraciones necesarias para generar una versión jugable del proyecto en distintas plataformas, como:

- Windows.
- Linux.
- Web/HTML5.

Para ello, se trabajará con:

- Export Templates.
- Export Presets.
- Configuraciones de producción.
- Ajustes de escalado de pantalla.

**Aclaración:** al ser un tutorial sin necesidad de un juego propio, las fotos y ejemplos fueron aplicados sobre el tutorial de Phantom Camera.

Link de descarga: [Proyecto](https://drive.google.com/file/d/1XeYQ_kEOH5PQjrTZ_hB0aKCekRH681qQ/view?usp=sharing)

Capítulo sobre **Phantom Camera**: [Phantom Camera](../clase-20-camara/phantom-camera.md)

## ¿Qué son los Build Settings?

Los Build Settings son el conjunto de configuraciones que permiten preparar un proyecto para su distribución final.

En Godot, esto incluye:

- Instalar las plantillas de exportación.
- Crear presets para cada plataforma.
- Definir opciones de exportación.
- Ajustar configuraciones de producción.
- Configurar cómo se adapta la ventana del juego a diferentes resoluciones.

En resumen, son los pasos necesarios para transformar un proyecto desarrollado dentro del editor en una versión ejecutable o publicable.
