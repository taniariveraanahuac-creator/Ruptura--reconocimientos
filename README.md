# RUPTURA · Reconocimientos de participación

Página para crear y enviar los reconocimientos de participación del **jurado invitado** de RUPTURA (Presentación de Ideas de Negocio), Universidad Anáhuac Cancún · Escuela Internacional de Negocios.

## Qué hace
- Tres diseños de reconocimiento: **Ruptura**, **Luz** e **Impacto** (hoja carta horizontal).
- Datos del evento editables para cualquier año: nombre, año, fecha, lugar, materia, textos, lema, imagen del evento y firmas.
- Jurado editable (grado, nombre, cargo, empresa, correo, trato) y marca **Enviado / Pendiente**.
- Descarga en PDF (uno o todos) y correo de agradecimiento personalizado.
- Apartado **Correos de los invitados**: ver, copiar y enviar los correos; salen desde la cuenta de coordinación (coordadmin.uac@anahuac.mx).
- **Envío directo con el PDF adjunto** (uno por uno o «Enviar a pendientes») mediante un script de Google Apps Script (`apps-script/Codigo.gs`). Los pasos para activarlo están en la página, en la tarjeta «Envío directo con PDF adjunto».
- Guardar, respaldo (.json) por año, cargar respaldo y restablecer.

## Archivos
| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página completa |
| `favicon.png` | Ícono de la Anáhuac en la pestaña |
| `og.png` | Imagen de vista previa al compartir la liga |
| `apps-script/Codigo.gs` | Código para script.google.com que envía los correos con el PDF |
| `.nojekyll` | Publica los archivos tal cual |

## Publicar
1. Sube todos los archivos a la raíz del repositorio.
2. **Settings → Pages → Deploy from a branch → main / (root) → Save**.
3. Liga: https://taniariveraanahuac-creator.github.io/Ruptura--reconocimientos/

Coordinación: Mtra. Tania Rivera Lozano.
