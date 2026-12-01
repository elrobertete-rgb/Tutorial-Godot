# Third Person Camera (3D)

Phantom Camera también incluye un modo Third Person, diseñado específicamente para juegos 3D. Funciona como un brazo de resorte (spring arm): la cámara mantiene una distancia con el personaje y se acerca sola si hay una pared en el medio. Eso se ajusta desde las propiedades de la `PhantomCamera3D` (por ejemplo, Spring Length), sin agregar un `SpringArm3D` aparte. Permite crear cámaras en tercera persona similares a las de juegos de aventura, acción o exploración.

A diferencia de las cámaras 2D vistas anteriormente, Third Person permite:

- Seguimiento espacial del personaje
- Rotación orbital de cámara
- Control de distancia
- Suavizado de movimiento
- Cámaras tipo shoulder camera

Su configuración básica consiste en:

1. Crear una escena 3D con el personaje (`CharacterBody3D`).
2. Agregar una `Camera3D` y, como hija, un `PhantomCameraHost` (igual que en 2D).
3. Agregar una `PhantomCamera3D`.
4. En la `PhantomCamera3D`, poner **Follow Mode** en **Third Person** y asignar el personaje en **Follow Target**.

En este capítulo no se implementó una demo completa en 3D para mantener el enfoque en las cámaras 2D, pero el plugin también soporta sistemas cinematográficos avanzados para entornos tridimensionales.

Para ver el concepto más a fondo, este video (en inglés) arma paso a paso una cámara en tercera persona con Phantom Camera:

<iframe
    width="560"
    height="315"
    src="https://www.youtube.com/embed/ggF--csA0_I"
    title="How to Make Camera Follow Player in Godot 4.3 using Phantom Camera"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
</iframe>
