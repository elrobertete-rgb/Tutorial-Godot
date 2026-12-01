# Configuración de los Pinned Points y Attachments

Ahora que la tela (`SoftBody3D`) está armada entre las dos barras de soporte, hay que anclarla para que no caiga por la gravedad. Esto se hace en dos pasos: primero se fijan los vértices de las esquinas con **Pinned Points**, y después se le indica a cada uno a qué nodo debe quedar unido con **Attachments**.

## Creación de los Pinned Points

1. Abrir la sección `Pinned Points` en el Inspector del `SoftBody3D`.
2. Seleccionar los cuatro vértices ubicados en las esquinas del plano.
3. Guardar la escena, cerrarla y volver a abrirla. Este paso es necesario porque el Inspector no muestra la sección `Attachments` hasta que la escena se recarga.

![Proceso de creación de los Pinned Points](../images/img-claseSoftBodies/creacion-pinned-points.gif)

## Configuración de los Attachments

1. Al reabrir la escena, va a aparecer una nueva sección `Attachments` en el Inspector, con una entrada por cada vértice anclado.
2. Asignar a cada punto anclado el nodo al que debe seguir: los dos vértices del lado izquierdo del plano se asignan a la barra izquierda, y los dos del lado derecho a la barra derecha.

![Proceso de configuración de los Attachments](../images/img-claseSoftBodies/configuracion-attachments.gif)
