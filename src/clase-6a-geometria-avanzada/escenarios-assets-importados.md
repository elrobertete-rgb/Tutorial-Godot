# Escenarios y assets importados

Para armar un escenario básico, seguimos estos pasos:

1. Creamos un `CSGBox3D` (o un `MeshInstance3D` con un `PlaneMesh`) y lo renombramos a `piso`.
2. Le asignamos un material: en el Inspector, buscamos la propiedad **Material** y creamos un `StandardMaterial3D` nuevo.
3. Hacemos click en el material para editarlo y le cambiamos **Albedo > Color** (por ejemplo, a verde, para representar el pasto).

![Escenarios Godot](../images/img-clase6/image8.png)

Además de crear formas dentro de Godot, podemos importar modelos externos en formatos como `.glb`, `.fbx` u `.obj`. La forma más sencilla es arrastrar el archivo desde el explorador de archivos del sistema operativo hacia el panel **FileSystem** del proyecto.

![Importar assets](../images/img-clase6/image9.png)

Una vez importado, lo arrastramos desde el panel FileSystem hacia la escena para agregarlo como nodo. Si el tamaño no coincide con el resto del escenario, se puede ajustar su escala desde el Inspector (propiedad **Scale** del nodo), sin tener que modificar el modelo original desde Blender u otro programa externo.

![Ajuste de escala del asset importado](../images/img-clase6/image10.png)

## Problemas comunes al importar assets

Al trabajar con modelos y materiales importados, es común encontrarse con estos problemas:

- **Modelo sin textura o sin material aplicado:** el objeto aparece **gris plano**, sin detalles. Puede deberse a que el material no se asignó, la textura no se vinculó al material, o el material está mal importado o corrompido.
- **Errores al importar `.glb`, `.obj` o `.fbx`:** a veces el modelo 3D se importa sin materiales ni texturas. Godot espera que las texturas estén en la misma carpeta que el modelo, o correctamente enlazadas dentro del archivo exportado.
- **Shaders con errores o sin soporte:** si se usan materiales con shaders personalizados, como los de Blender o Unity, pueden no funcionar en Godot. En ese caso, el objeto puede aparecer negro, transparente o con artefactos visuales.
