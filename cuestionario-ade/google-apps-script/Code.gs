/**
 * ADE — Cuestionario Odoo → Google Sheets
 * Guarda TODAS las respuestas y agrega columnas nuevas automáticamente.
 */
var SHEET_NAME = "Respuestas";

function doGet() {
  return json_({ ok: true, message: "ADE cuestionario activo" });
}

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      throw new Error("Abre Apps Script desde la Google Sheet (Extensiones → Apps Script)");
    }

    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    var data = JSON.parse(e.postData.contents);
    var answers = data.answers || data;

    // Cabeceras actuales (si la hoja está vacía, empezar limpio)
    var headers = [];
    if (sheet.getLastRow() > 0 && sheet.getLastColumn() > 0) {
      headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      // Limpiar celdas vacías al final
      while (headers.length && headers[headers.length - 1] === "") {
        headers.pop();
      }
    }

    // Agregar TODAS las claves nuevas que vengan en este envío
    var keys = Object.keys(answers);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (headers.indexOf(key) === -1) {
        headers.push(key);
      }
    }

    // Escribir / actualizar fila de cabeceras
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");

    // Armar la fila con TODOS los valores
    var row = [];
    for (var j = 0; j < headers.length; j++) {
      var h = headers[j];
      var v = answers[h];
      if (v === undefined || v === null) {
        row.push("");
      } else {
        row.push(v);
      }
    }

    sheet.appendRow(row);

    // Ajustar un poco el ancho de las primeras columnas
    sheet.autoResizeColumns(1, Math.min(headers.length, 10));

    return json_({
      ok: true,
      columns: headers.length,
      rows: sheet.getLastRow(),
      spreadsheet: ss.getName(),
    });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
