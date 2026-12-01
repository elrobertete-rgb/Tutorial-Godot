# Texturas y Mapeo Triplanar

## Descarga y Preparación de Texturas

Para comenzar el proceso de texturizado, utilizaremos imágenes bidimensionales de alta calidad.

**Pasos:**

1. **Descarga el material:** Ingresa a la plataforma de texturas libres [Poly Haven](https://polyhaven.com/).
2. **Selecciona tus texturas:** Busca y elige uno o dos materiales de tu preferencia: uno de ladrillos, de tierra o de piedra.
3. **Configura la descarga:** Elige el formato ZIP, con una resolución de 1K o 2K (suficiente para este ejercicio) y descárgalo.
4. **Descomprimir el ZIP:** Abre el archivo ZIP en tu computadora y extrae todo su contenido en una carpeta cualquiera.
5. **Importa a Godot:** Crea una carpeta llamada `Texturas` en el `FileSystem` de Godot y arrastra allí únicamente la imagen que contenga la palabra "diff" o "col" en su nombre. Ignora y no importes las demás.

## Asignación de Textura en Albedo

Cada objeto requiere un material que interprete las imágenes que acabamos de descargar.

1. **Selecciona tu objeto:** En la vista 3D o en el árbol de nodos, haz clic sobre el nodo `MeshInstance3D` del Suelo.
2. **Localiza el material:** Mira el panel `Inspector` (a la derecha). Verás una sección llamada `Surface 0` con una esfera de color gris. Haz clic sobre esa esfera para abrir las propiedades del material.
3. **Asigna la textura al Albedo:** Busca y despliega la pestaña llamada `Albedo`. Verás un parámetro llamado `Texture` que actualmente dice `[Empty]`. Arrastra la imagen de ladrillos desde tu panel `FileSystem` y suéltala directamente en esa casilla.

## Resultado por defecto: El problema del estiramiento

Al observar el suelo en la vista 3D, notarás que la textura no se ve del todo bien: se muestra un poco estirada o ensanchada, perdiendo su proporción natural.

**¿Por qué ocurre esto?**

Esto pasa porque la geometría del objeto fue alterada en Blender para cubrir un área más grande, pero sus coordenadas de mapeo original se estiraron junto con el cubo. Godot intenta adaptar la imagen plana a la fuerza a lo largo de toda esa nueva superficie. Para solucionar esto y recuperar la proporción correcta de la textura, aplicaremos una técnica llamada mapeo Triplanar.

![Textura estirada por el mapeo UV original](../images/img-claseBlender/image4.png)

## ¿Qué es el Mapeo Triplanar?

En el desarrollo de videojuegos, el mapeo tradicional (UV) funciona como un "papel de regalo": envuelve al objeto 3D adaptándose estrictamente a la forma en que fue cortado y exportado desde programas como Blender. El Mapeo Triplanar, en cambio, es una técnica alternativa inteligente que cambia por completo las reglas del juego.

En lugar de pegar la imagen sobre la geometría, el motor matemático de Godot proyecta la textura simultáneamente desde tres direcciones o ejes simétricos (X, Y y Z), tal como si colocaras tres proyectores de cine apuntando al objeto desde arriba, desde el frente y desde un lado. Donde las proyecciones se cruzan, el motor las difumina de forma suave para que no se noten los cortes.

## Preparación para Opciones Avanzadas

Antes de aplicar configuraciones avanzadas para corregir el estiramiento de la textura, Godot bloquea la edición directa de los componentes internos del archivo `.glb` por seguridad. Debemos liberar el objeto dentro de nuestra escena:

**Paso obligatorio para desbloquear las opciones:**

1. Ve al árbol de nodos de tu escena actual.
2. Haz clic derecho sobre el nodo raíz del objeto 3D que importaste desde Blender.
3. En el menú desplegable, selecciona la opción `Make Local` (Hacer Local).

> **Nota de ayuda:** Si tras hacer este paso notas que el Inspector no se actualiza o no te deja editar el material, guarda la escena, ciérrala y vuélvela a abrir para que Godot refresque los cambios por completo.

Al activar esta opción, el objeto deja de ser una simple lectura del archivo externo y se convierte en un elemento editable nativo dentro de tu escena actual, permitiéndote modificar sus propiedades de mapeo libremente.

## Mapeo Triplanar (aplicación práctica)

Con la escena configurada como local, ya tenemos el acceso técnico necesario para solucionar el problema del estiramiento visual utilizando las herramientas internas del motor.

**Paso a paso para la corrección:**

1. Con tu objeto seleccionado, haz clic sobre la esfera de su material en el panel `Inspector` para desplegar sus propiedades.
2. Busca y despliega la pestaña denominada `UV1`.
3. Localiza la propiedad llamada `Triplanar` y activa su casilla de verificación.

En lugar de estirar o deformar la imagen según el tamaño que tenga el objeto, Godot estampa la textura desde tres lados distintos. Esto hace que el patrón se repita de forma limpia y automática por toda la superficie.

## Ajuste de Escala Crítico

Al activar el Triplanar, notarás que la textura cambia de tamaño de forma drástica. Dependiendo de la resolución, es muy común que la imagen se vuelva demasiado pequeña y se repita tantas veces que cree un efecto de "patrón de tablero" poco realista.

**Cómo ajustar la imagen para que se vea mejor:**

1. **Modifica la escala:** Dentro de la misma pestaña `UV1`, localiza el parámetro llamado `Scale` (Escala).
2. **Reduce los valores:** Por defecto estará en `1, 1, 1`. Cambia los tres valores a números más bajos, como `0.1` o `0.2`, según tu gusto.

**El resultado:** Al achicar la escala en el UV1, le estás diciendo a Godot que extienda más la imagen a lo largo de la superficie. Esto hará que el patrón de los ladrillos o las piedras se agrande, se reduzca la repetición exagerada y el material adopte un tamaño mucho más natural, estético y realista en tu escenario.

![Scale Triplanar](../images/img-claseBlender/ScaleTriplanar.gif)
_Se puede apreciar que al aumentar la scala el patron sea mas repetitivo a lo largo de la superfie, y en cambio al reducir la scala este tiende a ser menos repetivivo y por ende a verse mas grande_
