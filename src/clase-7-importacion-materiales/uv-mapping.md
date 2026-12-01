# Mapeo UV

## ¿Qué es un UV Map?

Para aplicar una imagen bidimensional (una textura plana) sobre un cuerpo tridimensional, el sistema requiere una guía que le indique cómo envolver el objeto con esa imagen plana, asegurando que cada pixel de la textura se estire, doble y encaje perfectamente en la superficie 3D correspondiente. A esta guía de coordenadas se le conoce técnicamente como **UV Map** (Mapa UV).

El concepto equivale a desarmar una caja de cartón para dejarla completamente plana sobre una mesa. Las letras U y V representan los ejes de este espacio plano, diferenciándose de las coordenadas X, Y y Z que pertenecen al espacio del entorno tridimensional.

El mapa le dice al motor de videojuegos en qué parte del objeto 3D se debe pegar cada píxel de la textura.

![Desarrollo de un UV Map sobre un cubo](../images/img-claseBlender/image11.png)

## El Mapeo en Objetos Básicos vs. Complejos

La buena noticia es que no siempre debes crear este mapa desde cero. Al usar las figuras geométricas que ya vienen listas en Blender, el programa calcula y crea de forma automática un mapa de coordenadas perfectamente ordenado.

- **Objetos iniciales:** Nuestro cubo (que transformamos en suelo y muro) ya cuenta internamente con un mapa listo para recibir texturas sin que nosotros tengamos que configurar nada en Blender.
- **Modelos complejos:** En elementos avanzados, como personajes o criaturas orgánicas, el mapa automático no alcanza y se requiere un proceso manual de corte. Pero para nuestro escenario, el sistema automático de Blender es más que suficiente.

## La Dependencia Técnica de Godot

Los motores de ejecución como Godot carecen de herramientas internas para construir, editar o modificar mapas de coordenadas tridimensionales.

Por esta razón, el motor depende por completo de la información generada previamente en el software de modelado. El archivo final debe exportarse desde Blender con el mapa de coordenadas ya estructurado y guardado en su geometría. Al realizar la importación, Godot leerá esa guía técnica interna para posicionar los materiales y los colores correctamente sobre la superficie del objeto.
