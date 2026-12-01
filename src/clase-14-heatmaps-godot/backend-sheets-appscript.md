# Backend: Google Sheets y Apps Script

En esta parte se arma el servidor que guarda las muertes. No hace falta instalar nada: alcanza con una cuenta de Google.

## Crear la planilla

**1. Crear la planilla.** Entrar a [sheets.new](https://sheets.new) para crear una planilla nueva y ponerle un nombre, por ejemplo `HeatMap Godot`.

**2. Preparar la hoja.** Hacer doble clic en la pestaña de abajo (`Hoja 1`) y renombrarla a `Muertes`. En la fila 1, escribir los encabezados, uno por columna:

```text
fecha | causa | x | y
```

Cada muerte va a ser una fila nueva con la fecha, la causa (`enemigo` o `vacio`) y la posición donde murió el jugador.

## Programar Apps Script

**3. Abrir Apps Script.** En la planilla, ir a **Extensiones → Apps Script**. Se abre un editor con un archivo `Código.gs`. Borrar todo su contenido, pegar este código y guardar con **Ctrl + S**:

```javascript
// Clave compartida con Godot: tiene que ser igual a API_KEY en analitica.gd
const API_KEY = "heatmap-godot";
const HOJA = "Muertes";

// Godot manda todos los pedidos por POST con un JSON.
function doPost(e) {
  try {
    const datos = JSON.parse(e.postData.contents);
    if (datos.api_key !== API_KEY)
      return responder({ ok: false, error: "clave_invalida" });
    if (datos.action === "registrar_muerte")
      return responder(registrarMuerte(datos));
    if (datos.action === "pedir_muertes") return responder(pedirMuertes());
    return responder({ ok: false, error: "accion_desconocida" });
  } catch (error) {
    return responder({ ok: false, error: String(error) });
  }
}

// Agrega una fila nueva a la hoja: fecha | causa | x | y
function registrarMuerte(datos) {
  const x = Number(datos.x);
  const y = Number(datos.y);
  const causa = String(datos.causa || "desconocida");
  if (!isFinite(x) || !isFinite(y))
    return { ok: false, error: "posicion_invalida" };
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA);
  hoja.appendRow([new Date(), causa, x, y]);
  return { ok: true };
}

// Devuelve todas las muertes guardadas: [{ causa, x, y }, ...]
function pedirMuertes() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA);
  const filas = hoja.getDataRange().getValues();
  const muertes = [];
  for (let i = 1; i < filas.length; i++) {
    // La fila 0 son los encabezados
    const causa = String(filas[i][1]);
    const x = Number(filas[i][2]);
    const y = Number(filas[i][3]);
    if (isFinite(x) && isFinite(y)) muertes.push({ causa: causa, x: x, y: y });
  }
  return { ok: true, muertes: muertes };
}

// Convierte un objeto en una respuesta JSON.
function responder(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

// Para probar desde el editor de Apps Script: Ejecutar → probarBackend.
function probarBackend() {
  Logger.log(registrarMuerte({ causa: "prueba", x: 100, y: 50 }));
  Logger.log(pedirMuertes());
}
```

- **`doPost`:** es la puerta de entrada. Godot manda un JSON con una `action`, y `doPost` llama a la función que corresponde. Así, una sola URL sirve para varias operaciones.
- **`API_KEY`:** si el pedido no trae la clave correcta, se rechaza. Evita pedidos accidentales, pero no es seguridad real: la clave viaja dentro del juego y cualquiera podría leerla.
- **`registrarMuerte`:** comprueba que `x` e `y` sean números y agrega una fila con `appendRow`. Nunca modifica las filas anteriores: cada muerte queda guardada.
- **`pedirMuertes`:** recorre las filas (salteando la de los encabezados) y devuelve la lista de muertes.
- **`responder`:** todas las respuestas son JSON con un campo `ok`, para que Godot sepa si salió bien.

## Probar sin Godot

**4. Ejecutar la prueba.** En la barra del editor, elegir la función `probarBackend` en el selector y tocar **Ejecutar**. La primera vez, Google pide permiso para que el script use la planilla: **Revisar permisos** → elegir la cuenta → **Configuración avanzada** → **Ir a HeatMap Godot (no seguro)** → **Permitir**. El aviso aparece porque el script es propio y Google no lo revisó.

En el **Registro de ejecución** aparece `{ok=true}` y la lista de muertes, y en la planilla aparece una fila nueva con la causa `prueba`. Si funciona, borrar esa fila.

## Publicar como aplicación web

**5. Crear la implementación.** Para que Godot pueda llamar al script, hay que publicarlo. Tocar **Implementar → Nueva implementación**, hacer clic en el engranaje de **Seleccionar tipo** y elegir **Aplicación web**. Configurar:

![Nueva implementacion](../images/Imagenes-HeatMap/nueva-implementacion.png)

- **Ejecutar como:** `Yo`. El script escribe en la planilla con tu cuenta.
- **Quién tiene acceso:** `Cualquier usuario`. Es obligatorio: el juego no inicia sesión en Google, así que con otra opción los pedidos se rechazan.

![Publicar](../images/Imagenes-HeatMap/nueva-implementacion-detalles.png)

Tocar **Implementar** y copiar la **URL de la aplicación web**, que termina en `/exec`. Se usa en el próximo paso.

> **Importante:** si después se cambia el código de Apps Script, la URL sigue ejecutando la versión anterior. Para publicar los cambios, ir a **Implementar → Administrar implementaciones**, tocar el lápiz (**Editar**), elegir **Nueva versión** en **Versión** y tocar **Implementar**. La URL no cambia.
