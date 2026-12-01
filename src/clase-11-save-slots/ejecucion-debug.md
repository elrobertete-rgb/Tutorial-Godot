# Ejecución, Inspección de Archivos y Errores Comunes

## Escena Principal y Primera Ejecución

Antes de ejecutar el juego completo, hay que indicarle a Godot qué escena abrir al presionar Play:

1. Abrí **Project → Project Settings**.
2. En la pestaña **General**, buscá en el panel izquierdo **Application → Run**.
3. En **Main Scene**, hacé clic en el ícono de carpeta y elegí `res://Scenes/Menu.tscn`.
4. Cerrá la ventana con **Close**.

Ahora presioná `F5` o el botón **Play** (el triángulo de arriba a la derecha). Se abre la ventana de 800×600 con el menú: los tres slots en `Level 1` y el botón de controles en `WASD` (o `ARROWS`, si lo cambiaste cuando probaste el menú con `F6`).

## Experimento: la Persistencia en Acción

1. Ejecutá el juego y tocá el botón **Controls** dos veces (pasa a `ARROWS` y vuelve a `WASD`). Esto crea `config.json`, porque el archivo solo se escribe cuando cambiás la opción.
2. Elegí **Slot 2**. Se carga el Nivel 1.
3. Llegá a la meta verde. Se carga el Nivel 2.
4. Presioná **ESC** para volver al menú. El botón ahora dice `Slot 2  —  Level 2`.
5. Cerrá el juego por completo y volvé a ejecutarlo: el Slot 2 sigue en `Level 2`. El progreso quedó guardado en disco.

![Persistencia en acción](../images/img-claseSaveSlots/persistencia-slot2.gif)

Para ver los archivos, en el editor andá a **Project → Open User Data Folder**. En Windows también podés presionar `Win + R`, escribir `%appdata%\Godot\app_userdata\save-slots` y presionar Enter. Vas a encontrar:

- `config.json`: el esquema de controles.
- `save_2.dat`: el progreso del slot 2.

![User Data Folder](../images/img-claseSaveSlots/user-data-folder.png)

## Qué Hay Dentro de Cada Archivo

**`config.json`** es texto plano: lo podés abrir con el Bloc de notas y leerlo sin problema.

```json
{
  "controls": "WASD"
}
```

Si cambiás `"WASD"` por `"ARROWS"`, guardás y volvés a abrir el juego, los controles cambian.

**`save_2.dat`** es binario: con el Bloc de notas vas a ver caracteres raros. Con un visor hexadecimal (como **HxD**) se ven estos 12 bytes:

```text
08 00 00 00   02 00 00 00   02 00 00 00
  (largo)       (tipo: int)   (valor: 2)
```

Son los mismos bytes que vimos en la introducción: `store_var()` escribe primero cuántos bytes ocupa el dato, después el tipo (`02` = entero) y al final el valor, que es el nivel `2`.

## Errores Comunes y Cómo Solucionarlos

1. **Error `Identifier "SaveManager" not declared in the current scope`**
   - **Causa:** el Autoload no está registrado, o tiene otro nombre.
   - **Solución:** revisá **Project Settings → Globals → Autoload**. Tiene que figurar `SaveManager` con **Enable** marcado.

2. **Al elegir un slot o llegar a la meta, el nivel no carga**
   - **Causa:** el archivo del nivel no se llama exactamente como lo busca el código (`res://Scenes/Levels/Level_1.tscn`). Las mayúsculas, el guion bajo y las carpetas importan.
   - **Solución:** compará el nombre en el dock FileSystem con la ruta del error en el panel **Output**.

3. **El jugador atraviesa las paredes**
   - **Causa 1:** el `CollisionShape2D` del muro no tiene forma (**Shape** está en `<empty>`).
   - **Causa 2:** el `Polygon2D` y la colisión no coinciden, así que chocás contra zonas invisibles o atravesás partes que se ven.
   - **Solución:** revisá **Shape** y **Size** de cada muro, y que los vértices sean la mitad del tamaño. Con **Debug → Visible Collision Shapes** activado, las colisiones se ven al ejecutar.

4. **Al cambiar el tamaño de un muro, cambian otros también**
   - **Causa:** el muro se duplicó con `Ctrl+D` y comparte la misma `RectangleShape2D`.
   - **Solución:** en el Inspector, desplegá **Shape** y elegí **Make Unique** antes de modificarlo.

5. **La meta no reacciona al llegar**
   - **Causa:** `Player.gd` no tiene `add_to_group("player")` en `_ready()`, el script no está adjunto al nodo `Player`, o la meta no tiene `CollisionShape2D`.
   - **Solución:** revisá esos tres puntos.

6. **El juego da tirones al moverse**
   - **Causa:** se está llamando a `load_controls()` o `load_progress()` dentro de `_physics_process()`, que lee el disco 60 veces por segundo.
   - **Solución:** leelo una sola vez en `_ready()`, guardalo en una variable y usá esa variable en cada frame.
