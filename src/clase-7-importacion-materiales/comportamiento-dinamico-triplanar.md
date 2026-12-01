# Comportamiento Dinámico del Triplanar

## El comportamiento dinámico del Triplanar

Como habrás notado, el Triplanar se adapta muy bien a nuestros objetos importados, pero tiene una regla de oro en Godot que debes conocer para evitar errores en el futuro:

- **Si modificas la Escala (`Scale`) del objeto:** Si usas las flechas de escala en el visor 3D para estirar tu objeto importado, la imagen se va a estirar y a ver fea igual. El Triplanar no funciona cuando se deforma la escala.
- **Si modificas el Tamaño Real (`Size`):** El Triplanar solo es dinámico cuando cambias el tamaño geométrico del objeto. El problema es que Godot no te permite modificar el `Size` directamente en un objeto importado de Blender; para cambiar su tamaño real, tendrías que volver a Blender, editar el modelo, consolidar transformaciones y volver a exportarlo.

## Prueba con geometría nativa

Para ver la verdadera magia del Triplanar sin tener que regresar a Blender, puedes hacer esta prueba rápida directamente en Godot:

1. **Crea la geometría:** Añade un nodo nativo en tu escena, como un `CSGBox3D` (una caja geométrica).
2. **Coloca el material en el lugar correcto:**
   - Selecciona la caja y ve al `Inspector`.
   - Baja hasta la sección `Geometry` (dentro de `GeometryInstance3D`).
   - Busca la propiedad `Material Override`, haz clic en el despliegue y selecciona `New StandardMaterial3D`.
3. **Configura el Triplanar:**
   - Haz clic sobre el nuevo material para abrirlo.
   - En `Albedo`, arrastra tu textura al campo `Texture`.
   - Baja hasta la pestaña `Uv1` y activa la casilla `Triplanar`.

Ahora regresa a la parte superior del Inspector del `CSGBox3D`, busca su propiedad `Size` (Tamaño) y empieza a cambiar sus valores. Verás que la textura se ajusta y se multiplica sola en tiempo real a medida que agrandas la caja, manteniendo siempre su forma perfecta y sin estirarse jamás.

![Size Triplanar](../images/img-claseBlender/SizeTriplanar.gif)

## Cierre

Con esto completamos el flujo de trabajo entre Blender y Godot: desde la preparación de la geometría y el control de transformaciones, pasando por la exportación en `.glb`, la automatización de colisiones y LODs, hasta la corrección de texturas mediante el Mapeo Triplanar. Con estas herramientas ya podés armar escenarios prolijos, optimizados y con materiales bien integrados.
