# Configuración de las Partículas

Con el sistema de nodos de partículas ya entendido en teoría, en este capítulo vamos a configurar un `GPUParticles2D` para que simule el humo saliendo del caldero.

## Agregar el Nodo GPUParticles2D

1. Oprimimos el nodo `Cauldron` y agregamos el nodo `GPUParticles2D`, de modo que la jerarquía quede así:

   ![Jerarquía de partículas](../images/img-claseParticulasGodot/jerarquia-particula.png)

2. Lo reposicionamos en pantalla para que quede centrado sobre la boca del caldero.

   ![Reposición de la partícula](../images/img-claseParticulasGodot/reposicion-particula.png)

## Configurar el ProcessMaterial

1. En el Inspector, buscamos la propiedad `Process Material` y seleccionamos `New ParticleProcessMaterial`.
2. Abrimos el `ParticleProcessMaterial` recién creado y, dentro de `Spawn` → `Position`, cambiamos la forma de emisión (`Emission Shape`) a `Ring`.

   ![Process Material](../images/img-claseParticulasGodot/config-processMaterial.png)

## Configuración del Efecto de Humo

Ahora configuramos las partículas para que parezcan humo saliendo del caldero:

**Paso 1:** Configuramos la forma del anillo de emisión (`Emission Ring Axis Z = 1.0`, `Radius = 1.0`, `Inner Radius = 1.0`, `Height = 1000.0`, `Cone Angle = 90°`) y activamos `Lifetime Randomness = 0.5`, para que no todas las partículas duren exactamente lo mismo y el humo se vea más natural.

![Paso 1](../images/img-claseParticulasGodot/paso1.png)

**Paso 2:** En `Velocity`, apuntamos la `Direction` hacia arriba (`Y = -1.0`) con un `Spread` de 45°, y configuramos `Initial Velocity` entre `20` y `50`, para que las partículas no salgan todas a la misma velocidad.

![Paso 2](../images/img-claseParticulasGodot/paso2.png)

**Paso 3:** Probamos `Gravity Y = 90`, pero esto hace que las partículas caigan hacia abajo, al revés de lo que buscamos para el humo.

![Paso 3](../images/img-claseParticulasGodot/paso4.png)

**Paso 4:** Corregimos a `Gravity Y = -90`, para que las partículas floten hacia arriba, como corresponde al humo.

![Paso 4](../images/img-claseParticulasGodot/paso3.png)

> **¡Ahora las partículas van hacia arriba!**

**Paso 5:** Ajustamos la posición (`Position X = 4`, `Y = -144`) para centrar el efecto sobre la boca del caldero, y reducimos la escala a `Scale X = 0.039`, `Y = 0.039`, ya que el tamaño por defecto es mucho más grande de lo necesario. La escala más pequeña nos permite centrar mejor las partículas y lograr un efecto más consistente.

![Paso 5](../images/img-claseParticulasGodot/paso5.png)

## Modificar el Formato de Aparición

Volvemos a los valores del anillo de emisión (`Emission Ring`) y los ajustamos hasta que el efecto espiral del humo se note más, como se ve en el siguiente GIF.

![Configuración completa del sistema de partículas](../images/img-claseParticulasGodot/configuracion-particulas.gif)
