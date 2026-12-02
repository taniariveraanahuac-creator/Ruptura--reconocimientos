/**
 * RUPTURA · Envío de reconocimientos por correo (Google Apps Script)
 * Mtra. Tania Rivera Lozano · Anáhuac Cancún
 *
 * 1) Cambia CLAVE por una palabra secreta tuya.
 * 2) Implementar → Nueva implementación → Aplicación web
 *    Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario
 * 3) Copia la URL que termina en /exec y pégala en la página, con la misma clave.
 */
const CLAVE = 'CAMBIA-ESTA-CLAVE';

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.clave !== CLAVE) return salida({ ok: false, error: 'La clave no coincide con la del script.' });

    if (d.prueba) {
      return salida({ ok: true, cuenta: Session.getEffectiveUser().getEmail(), cuota: MailApp.getRemainingDailyQuota() });
    }

    if (!d.para || !d.pdf) return salida({ ok: false, error: 'Faltan el correo o el PDF.' });

    const pdf = Utilities.newBlob(Utilities.base64Decode(d.pdf), 'application/pdf', d.archivo || 'Reconocimiento.pdf');
    const opciones = { attachments: [pdf], name: d.remitente || 'Mtra. Tania Rivera Lozano' };
    if (d.html) opciones.htmlBody = d.html;
    if (d.responderA) opciones.replyTo = d.responderA;
    if (d.cc) opciones.cc = d.cc;

    MailApp.sendEmail(d.para, d.asunto || 'Reconocimiento', d.cuerpo || '', opciones);
    return salida({ ok: true, cuota: MailApp.getRemainingDailyQuota() });
  } catch (err) {
    return salida({ ok: false, error: String(err && err.message || err) });
  }
}

function doGet() {
  return salida({ ok: true, app: 'ruptura-reconocimientos' });
}

function salida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Ejecuta esta función una vez desde el editor para dar permiso de enviar correos. */
function autorizar() {
  Logger.log('Cuota de correos de hoy: ' + MailApp.getRemainingDailyQuota());
}
