/**
 * RUPTURA · Envío de reconocimientos por correo (Google Apps Script)
 * Mtra. Tania Rivera Lozano · Anáhuac Cancún
 *
 * 1) Cambia CLAVE por una palabra secreta tuya.
 * 2) Implementar → Nueva implementación → Aplicación web
 *    Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario
 * 3) Copia la URL que termina en /exec y pégala en la página, con la misma clave.
 *
 * Los correos salen desde la cuenta que pongas en «Enviar desde» (coordadmin.uac@anahuac.mx).
 * Esa cuenta debe ser la misma con la que creas el script, o estar agregada en
 * Gmail → Configuración → Cuentas → «Enviar como». Si no, el script no envía y avisa.
 */
const CLAVE = 'CAMBIA-ESTA-CLAVE';

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.clave !== CLAVE) return salida({ ok: false, error: 'La clave no coincide con la del script.' });

    const cuenta = Session.getEffectiveUser().getEmail();
    const desde = String(d.desde || cuenta).trim().toLowerCase();
    const esCuenta = desde === cuenta.toLowerCase();
    const esAlias = !esCuenta && GmailApp.getAliases().map(a => a.toLowerCase()).indexOf(desde) >= 0;
    if (!esCuenta && !esAlias) {
      return salida({ ok: false, error: 'No se puede enviar desde ' + desde + ': el script está en ' + cuenta +
        '. Crea el script con ' + desde + ' o agrégala en Gmail → Configuración → Cuentas → «Enviar como».' });
    }

    if (d.prueba) {
      return salida({ ok: true, cuenta: desde, cuota: MailApp.getRemainingDailyQuota() });
    }

    if (!d.para || !d.pdf) return salida({ ok: false, error: 'Faltan el correo o el PDF.' });

    const pdf = Utilities.newBlob(Utilities.base64Decode(d.pdf), 'application/pdf', d.archivo || 'Reconocimiento.pdf');
    const opciones = { attachments: [pdf], name: d.remitente || 'Coordinación ADE · Anáhuac Cancún' };
    if (d.html) opciones.htmlBody = d.html;
    if (d.firmaImg) opciones.inlineImages = { firma: Utilities.newBlob(Utilities.base64Decode(d.firmaImg), 'image/png', 'firma.png') };
    if (d.responderA) opciones.replyTo = d.responderA;
    if (d.cc) opciones.cc = d.cc;

    if (esAlias) {
      opciones.from = desde;
      GmailApp.sendEmail(d.para, d.asunto || 'Reconocimiento', d.cuerpo || '', opciones);
    } else {
      MailApp.sendEmail(d.para, d.asunto || 'Reconocimiento', d.cuerpo || '', opciones);
    }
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
  Logger.log('Cuenta: ' + Session.getEffectiveUser().getEmail());
  Logger.log('«Enviar como» disponibles: ' + GmailApp.getAliases().join(', '));
  Logger.log('Cuota de correos de hoy: ' + MailApp.getRemainingDailyQuota());
}
