# Cómo crear Partículas Básicas en Godot

> **Objetivos de aprendizaje.** Al finalizar este capítulo vas a poder:
>
> - Diferenciar partículas por CPU y por GPU.
> - Configurar las propiedades de un sistema de partículas.
> - Controlar partículas desde GDScript y con botones de UI.
>
> **Requisitos previos:** Nociones básicas del editor de Godot (ver [Introducción a Git y Godot](../clase-2-introduccion-git-godot/introduccion.md)) y GDScript (ver [Introducción a GDScript](../clase-3-introduccion-gdscript/introduccion.md)).

## Marco Teórico

Antes de comenzar con el tutorial práctico, es importante comprender algunos conceptos clave que explican cómo funciona el sistema de partículas en Godot y por qué existen dos tipos distintos de nodos para manejarlas.

## ¿Qué es la CPU?

La CPU (Unidad Central de Procesamiento) es el "cerebro" de la computadora: resuelve las tareas una por una, en orden, siguiendo instrucciones complejas paso a paso. Es muy buena para tareas que requieren lógica y decisiones, pero no está pensada para hacer miles de cálculos idénticos al mismo tiempo.

## ¿Qué es la GPU?

La GPU (Unidad de Procesamiento Gráfico, o "placa de video") es como una fábrica con miles de trabajadores haciendo la misma tarea sencilla al mismo tiempo. No es tan buena resolviendo problemas complejos de forma individual, pero es excelente para repetir un cálculo simple una enorme cantidad de veces en simultáneo, como mover miles de partículas a la vez.

## GPUParticles vs. CPUParticles: ¿Cuál elegir?

Godot ofrece dos nodos distintos para crear partículas, según quién hace el cálculo: la GPU o la CPU.

![CPU-GPU Particulas](../images/img-claseParticulasGodot/godot-gpu-cpu-particulas.png)

**GPUParticles**

- Cada partícula se calcula en la placa de video, todas al mismo tiempo. Esto permite manejar cientos de miles de partículas sin afectar el rendimiento del juego.
- Requiere que la placa de video soporte tecnologías gráficas modernas (Vulkan o Direct3D 12); en dispositivos muy viejos o en algunos navegadores puede no funcionar.

**CPUParticles**

- Cada partícula se calcula una por una en el procesador, así que es más lenta con grandes cantidades de partículas.
- Funciona en cualquier dispositivo, incluso los más antiguos o en la web, y permite que tu código en GDScript lea y modifique los datos de cada partícula en tiempo real.
- Se recomienda para efectos con pocas partículas (menos de 5000) o proyectos que necesiten correr en hardware limitado.

> **Nota:** Un _Compute Shader_ es un programa que se ejecuta en la GPU y que, en vez de dibujar píxeles en la pantalla, se usa para hacer cálculos matemáticos a gran velocidad. Es lo que usan las GPUParticles para simular miles de partículas al mismo tiempo.
>
> Una _API_ (Interfaz de Programación de Aplicaciones) es un conjunto de reglas que permite que dos programas se comuniquen entre sí. En este caso, le permite a Godot darle instrucciones directas a la placa de video para tareas como renderizar partículas, sin tener que reprogramar el funcionamiento del componente desde cero.

En [este video](https://youtu.be/MvXCc-B614M) se muestra una comparativa de GPUParticles vs CPUParticles, tdonde estas ultimas terminan rindiendo mejor, algo contraintuitivo pero que puede pasar según cómo esté configurada la escena.

## Propiedades del Nodo GPUParticles

- **Amount (Cantidad):** la cantidad máxima de partículas que puede haber a la vez. Godot reserva esa memoria en la placa de video una sola vez al crear el nodo; si cambiás este valor mientras el juego está corriendo, Godot tiene que recrear todo el sistema desde cero.
- **Explosiveness (Explosividad):** un valor entre 0 y 1 que controla qué tan de golpe salen las partículas. En 0, salen de a poco. En 1, todas aparecen juntas en un único instante, como una explosión.
- **Pre-process (Pre-procesamiento):** hace que Godot simule algunos segundos del sistema de partículas antes de que arranque la escena, para que el efecto no se vea "vacío" al principio.
- **Fixed Storage (Memoria Aislada):** los datos de las partículas viven en la placa de video y no en la memoria RAM normal, por lo que leerlos desde un script (por ejemplo, para saber la posición exacta de una partícula) es lento y no conviene hacerlo seguido.

## Propiedades del Nodo CPUParticles

- **Asignación Dinámica:** usa la memoria RAM normal de la computadora en vez de la memoria de la placa de video, así que es más flexible.
- **Interoperabilidad Directa:** como cada partícula se calcula en la CPU, tu script en GDScript puede leer y modificar sus datos en tiempo real sin restricciones.
- **Escenario de Uso Ideal:** efectos con pocas partículas (menos de 5000 instancias simultáneas) o proyectos con hardware limitado que no soporta las APIs que piden las GPUParticles.

## Propiedades de ParticleProcessMaterial

Es la "hoja de instrucciones" que le dice a la GPU cómo deben moverse y cambiar las partículas.

**Propiedades clave que configuramos:**

- **Direction & Gravity (Fuerzas):** Establecemos la gravedad en negativo (eje Y hacia arriba) para simular que el humo es liviano y flota.
- **Initial Velocity (Impulso):** La fuerza con la que las burbujas salen despedidas de la boca del caldero.
- **Scale Curve (Curva de Tamaño):** Modifica el tamaño según la "edad" de la partícula. Hace que nazcan chicas, se expandan en el aire y se achiquen antes de desaparecer.
- **Color Ramp (Gradiente):** La rampa de color que permite que el humo cambie cromáticamente en tiempo real según la poción activa.

## Control mediante GDScript

¿Cómo interactúa el script con los efectos? Usamos líneas de código en GDScript para alterar las propiedades del nodo en tiempo real según las acciones del jugador.

**Acciones programadas en nuestro proyecto:**

- **Prender y Apagar (`emitting`):** Modificamos esta propiedad booleana (`true`/`false`) para activar o detener el humo por completo.
- **Disparos Únicos (`one_shot`):** Configura el sistema para que emita una sola ráfaga de partículas y se detenga solo (ideal para el impacto de un hechizo).
- **Efecto Ráfaga (Modulación de `Amount`):** Creamos una función asíncrona (`await`) que duplica temporalmente la cantidad de partículas al presionar un botón para dar un "impacto visual" y luego vuelve al flujo normal.
