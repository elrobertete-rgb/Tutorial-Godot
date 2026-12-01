# Skeleton 3D

A diferencia de 2D donde construimos el esqueleto nodo por nodo, en 3D el rol de Godot no es crear el rig, sino interpretar el trabajo que ya se hizo en herramientas externas como Blender o Mixamo. Dado que el motor no ofrece herramientas para crear rigs 3D desde cero, estos ya vienen integrados en el modelo al momento de la importación.

- **El archivo contenedor:** Formatos como `.glb`, `.gltf` o `.fbx` transportan en su interior tanto la malla (Mesh) como la jerarquía de huesos (Skeleton).
- **El nodo `Skeleton3D`:** Al importar el modelo, Godot genera automáticamente un nodo `Skeleton3D` interno con todos los huesos listos para ser usados.

## Descarga de Assets (Mixamo)

Antes de empezar, necesitamos obtener el modelo 3D riggeado que usaremos.

1. Entrá a la página oficial de [Mixamo.com](https://www.mixamo.com/) (iniciá sesión o registrate de forma gratuita).
2. Andá a la pestaña **Characters**, en la esquina superior izquierda.
3. Buscá y seleccioná el modelo llamado "X Bot" (el maniquí gris de pruebas).
4. Hacé clic en el botón **Download** en el panel derecho.
5. En la ventana de configuración, asegurate de seleccionar:
   - **Format**: **FBX for Unity** (esta opción optimiza la escala y compatibilidad con Godot).
   - **Pose**: **T-Pose**.
6. Hacé clic en **Download** para guardar el archivo en tu computadora.

## Importación e Instanciación en Godot

1. **Crear la escena:** en tu proyecto de Godot, creá una escena nueva eligiendo **3D Scene** (esto genera un nodo raíz `Node3D`), renombrala `Model` y guardala en una carpeta `scenes` como `model.tscn`.
2. **Importar el asset:** creá una carpeta llamada `model` en el panel **FileSystem** y arrastrá dentro el archivo `.fbx` que descargaste de Mixamo.
3. **Instanciar en la escena:** arrastrá el archivo del personaje desde el **FileSystem** al **Viewport** 3D (la ventana de trabajo central) o dentro del `Node3D` que creaste antes; las dos formas hacen lo mismo.
4. **Inspeccionar los huesos:** en el panel **Scene**, hacé clic derecho sobre el nodo del personaje instanciado (`X Bot`) y elegí **Editable Children**. Vas a ver que el nodo se despliega mostrando sus componentes internos. Seleccioná el nodo `Skeleton3D`.
   - En el **Inspector** podés desplegar la sección **Bones** para ver la lista completa de los huesos importados automáticamente (como `mixamorig_Hips`, etc.).

![Paso 4](../images/Imagenes-rigging/rigging10.png)

## Créditos de Assets

- **X Bot**, de [Mixamo](https://www.mixamo.com/) (Adobe). Uso gratuito con una cuenta de Adobe.
