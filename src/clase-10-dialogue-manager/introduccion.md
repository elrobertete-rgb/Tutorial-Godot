# Dialogue Manager: Diálogos con Decisiones y Branches en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Comprender los sistemas de diálogo con decisiones y branches.
> - Preparar la escena y el script del Dialogue Manager.
> - Importar diálogos desde un CSV.
>
> **Requisitos previos:** GDScript básico (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)) y manejo de escenas/UI (ver [Gestión de Escenas en Godot](../clase-16-gestion-escenas/introduccion-nodos.md) y [User Interface (UI) en Godot](../clase-17-ui-godot/introduccion.md)).

Antes de meternos con la implementación, conviene entender los conceptos detrás de un sistema de diálogos: qué problema resuelven, qué piezas lo componen y cómo se conectan entre sí. Vamos a usar el addon **Dialogue Manager**, que ya resuelve gran parte de esto de forma nativa (branching, variables, condiciones), pero entender la teoría general ayuda a usarlo con criterio en vez de "a ciegas".

## ¿Qué es un Dialogue Manager?

Un Dialogue Manager es el sistema que se encarga de presentar el texto de los diálogos y gestionar las interacciones entre el jugador y los personajes (NPCs) durante una conversación en el juego: qué línea mostrar, cuándo esperar una elección del jugador y qué pasa después de esa elección.

Es una pieza clave de la narrativa: de él depende que la historia se sienta fluida, que el jugador entienda sus opciones y que la interacción con los NPCs sea creíble.

![Dialogue Manager](../images/img-claseDialogue/15-dialogue-manager.png)

## Estructura de las Conversaciones

Un **árbol de diálogo** es la estructura que representa todas las conversaciones posibles entre personajes. Cada nodo del árbol es una línea de diálogo o una respuesta, y cada rama es un camino distinto que puede tomar la conversación según lo que elija el jugador.

En Godot, esto se puede representar con nodos como `Node2D` o `Control`, o directamente con scripts que definan la estructura de datos del árbol. Pensar el diálogo como un árbol permite armar conversaciones complejas y ramificadas sin perder el control de qué lleva a qué.
El **branching** es justamente lo que hace que ese árbol deje de ser una línea recta: según lo que elija el jugador (o según se cumpla una condición del juego), la conversación se ramifica hacia un camino distinto. En GDScript esto se resuelve con estructuras de control (`if`, `else`) o con señales que disparan la rama correspondiente. Es lo que permite tener historias no lineales, con distintos finales posibles.

## Personalización del Diálogo

No todo diálogo tiene que ser siempre igual. Hay dos formas de variarlo:

Con **variables**, el diálogo cambia según el estado del juego: si el jugador ya habló antes con ese personaje, si tiene un objeto determinado, si tomó cierta decisión, etc. Para esto se usan variables (globales o locales) que guardan esa información y que el diálogo puede consultar para decidir qué mostrar. Esto es lo que hace que un NPC pueda "recordar" al jugador o reaccionar distinto según el progreso de la partida, aumentando la inmersión y dándole más sentido a rejugar el juego.

Con **aleatoriedad**, en cambio, el diálogo varía por azar más que por lógica. Para líneas menores (saludos, comentarios de ambiente, reacciones genéricas), conviene variar el texto guardando varias frases posibles en un array o diccionario y eligiendo una al azar cada vez. Así los NPCs no repiten siempre la misma línea y se sienten mas vivos

## Presentación en Pantalla

Más allá de qué dice el diálogo, cómo se ve en pantalla también importa.

El **efecto typewriter** es el clásico texto que aparece letra por letra, como si alguien lo estuviera tipeando en el momento. En Godot se logra con la propiedad `visible_characters` (o `visible_ratio`) de un `Label`: se va incrementando de a poco (por ejemplo, con un `Timer`) hasta mostrar el texto completo. Es un detalle simple, pero suma mucho a la sensación de que el personaje "está hablando" en tiempo real.

Los **retratos de personajes** — mostrar la cara o el sprite de quien está hablando — ayudan a que el jugador identifique rápido quién dice cada línea, sin tener que leer un nombre cada vez. Para esto se puede usar un nodo `Sprite2D` (si el retrato es parte de la escena) o un `TextureRect` (si es parte de la UI del diálogo), actualizando la imagen según quién esté hablando.

## Sistema de Narrativa con Archivos CSV

Cuando un juego tiene mucha narrativa, escribir cada línea de diálogo a mano dentro de un script deja de ser práctico. Una alternativa es guardar los diálogos en un archivo externo, como un CSV, y que un script se encargue de leerlo y cargar las líneas correspondientes en el juego. Esto facilita mucho la edición: el diálogo puede escribirse y corregirse fuera de Godot, incluso por alguien que no sepa programar, sin tocar el código.
