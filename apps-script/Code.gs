/**
 * GOOGLE APPS SCRIPT — Solicitud de acceso Siesa
 *
 * Columnas de la hoja (A–N). Las que no vienen del formulario quedan vacías:
 * A: Cliente | B: Compañia | C: PROJECT ID (vacío) | D: DATASET (vacío)
 * E: USUARIO | F: MAIL | G: Roles | H: Perfil Data sensible
 * I: Area interna | J: Convención nombre grupo (vacío) | K: Descripción
 * L: Grupo gcp (vacío) | M: Roles Proyecto (vacío) | N: Roles Dataset (vacío)
 */

function doPost(e) {
  try {
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getActiveSheet();

    var p = e.parameter;

    // Mapeo exacto a las 14 columnas A–N
    sheet.appendRow([
      (p.cliente               || "").toString(), // A  Cliente
      (p.compania              || "").toString(), // B  Compañia
      "",                                         // C  PROJECT ID
      "",                                         // D  DATASET
      (p.usuario               || "").toString(), // E  USUARIO
      (p.email                 || "").toString(), // F  MAIL
      (p.roles                 || "").toString(), // G  Roles
      (p.perfil_datos_sensibles|| "").toString(), // H  Perfil Data sensible
      (p.area_interna          || "").toString(), // I  Area interna
      "",                                         // J  Convención nombre grupo
      (p.descripcion           || "").toString(), // K  Descripción
      "",                                         // L  Grupo gcp
      "",                                         // M  Roles Proyecto
      "",                                         // N  Roles Dataset
    ]);

    lock.releaseLock();

    return HtmlService.createHtmlOutput(
      "<html><body style='font-family:sans-serif'>OK</body></html>"
    );
  } catch (err) {
    return HtmlService.createHtmlOutput(
      "<html><body>Error: " +
        String(err).replace(/</g, "&lt;") +
        "</body></html>"
    );
  }
}
