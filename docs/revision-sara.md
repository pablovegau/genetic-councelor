# Lo que Sara tiene que revisar

Lista viva: se añade lo que Sara debe confirmar, rellenar o aprobar antes de publicar. Al resolver algo, se marca y se anota la fecha. Lo que decide el equipo (no Sara) está en `docs/TODO.md`.

Última actualización: 2026-12-19 (cambios de las issues #32–#37).

## Para rellenar o confirmar (bloquean la publicación)

- [x] **Plazo de respuesta al correo** (resuelto 2026-12-19, issue #37): «Te respondemos en un máximo de 3 días hábiles.» y «Manda un correo electrónico con tu nombre completo y el motivo de consulta.» (va como línea aparte, tras el correo).
- [ ] **Prensa (propuesta en «Sobre mí»).** 13 enlaces agrupados: 11 sobre la Unidad de Telómeros del Adulto de Vall d'Hebron (la entrevista de RTVE primero y luego por fecha) y 2 en «Otras apariciones» (Gaceta Médica 2024 y El País 2023). Datos en `src/data/press.json`.
  - [ ] **Titulares por confirmar.** No pude leer RTVE, El Periódico, La Vanguardia (2), La Razón, El Confidencial ni El País, así que sus titulares salen de la URL y llevan `titleFromUrl` en el JSON. El de El Confidencial es solo una descripción. Hay que pegar el titular exacto de cada uno.
  - [ ] **Fecha de la entrevista de RTVE** («Digue-li ciència»): no la conozco y no se muestra. Confirmar también que es una entrevista a Sara.
  - [ ] **Enlace de Onda Cero (6 nov 2026)** sobre acoso escolar y perdón (Elena Juan): no habla de genética por lo que se ve en la URL. ¿Es el enlace correcto? No está en la web.
  - [ ] **Sin enlace, fuera de la web por ahora:** Telemadrid y el capítulo del Manual SEHH 2024 (el enlace que tenía estaba roto). Antes los nombraba la lista de prensa.
  - [ ] **Texto de la unidad:** «En septiembre de 2025 el Hospital Vall d'Hebron presentó la primera unidad de España dedicada a las alteraciones de la biología de los telómeros en adultos. Sara es asesora genética del equipo.» (según la nota de Vall d'Hebron).
- [ ] **Resúmenes de las publicaciones (26).** Redactados a partir de los abstracts de PubMed, en español, catalán e inglés (`src/data/publication-notes.json`). Que compruebe que no dicen nada que no sea cierto.
  - [ ] Cinco se basan solo en el título porque PubMed no tiene abstract: Blood Advances 2026 (la más importante), American Journal of Hematology 2026 (TERT), Blood Cancer Journal 2026 (bulbo del pelo y mucosa), Leukemia 2025 (sideroblastos en anillo) y JCO Precision Oncology 2024 (PALB2/RAD51C). Conviene que los reescriba ella.
- [ ] **Orden de las publicaciones destacadas.** Hoy: 1 Blood Advances, 2 JAMA Network Open 2024, 3 British Journal of Haematology 2024; después, por fecha. Los puestos 4 y 5 están libres. El orden entre 2 y 3 lo puse yo.
- [ ] **Datos de la titular:** NIF y domicilio profesional (variables `PUBLIC_LEGAL_NIF` y `PUBLIC_LEGAL_ADDRESS` en Vercel). Confirmar con el gestor si basta una dirección profesional.
- [ ] **IVA incluido en los precios.** Confirmarlo con su gestor.

## Textos que escribimos y debe aprobar

- [ ] **Home, «Así es la primera visita»**: paso 1 («nos cuentas, si quieres, el motivo de tu consulta»), «Qué necesitas» («tus informes médicos a mano») y paso 4 (informe escrito y estudio con el laboratorio).
- [ ] **Qué ocurre tras cada visita:** informe por escrito con lo tratado y la valoración de asesoramiento genético (también en las condiciones de reserva).
- [ ] **Estudio genético y laboratorio** (condiciones de reserva y privacidad): lo realiza un laboratorio independiente (principalmente Health in Code), que factura y cobra al paciente; ella no cobra, no gestiona el pago ni recibe comisión; el precio de la visita no lo incluye; el paciente firma el consentimiento informado con el laboratorio.
- [ ] **«Motivo de la consulta» al reservar:** campo de texto libre y opcional. Se le pide al paciente que no incluya informes ni resultados. Hay que configurarlo así en el formulario de Cal.com.
- [ ] **Página de contacto, blog en construcción y textos de las dos tarjetas de visita** de la home (mismos que `/reservar/`).
- [ ] **Datos estructurados y vista previa al compartir (Open Graph):** nombre, ocupación «Asesora genética», Barcelona, LinkedIn, precios de las dos visitas con IVA incluido; imagen de compartir: su foto principal recortada a 1200×630. Ver que le gusta la foto elegida.

- [ ] **«Sobre mí»: trayectoria y formación.** Nuevos datos, sacados de la ficha de SEAGen, de las notas de prensa y del titular de su LinkedIn (LinkedIn no se puede leer desde aquí):
  - Formación: Grado en Genética (UAB), Máster en Genética Asistencial (UAB), Máster en Comunicación Científica (UPF).
  - Sin especialidades a propósito: puede hacer cualquier tipo de asesoramiento genético.
  - «Forma parte del equipo de la Unidad de Telómeros del Adulto, la primera de España, que arrancó en diciembre de 2024» (nota de Vall d'Hebron).
  - Idiomas de atención: español, catalán e inglés (del brief).
  - Que confirme las fechas («desde 2021», «desde 2025») y si quiere añadir más: puestos anteriores (por ejemplo, el grupo de Genética del Cáncer Hereditario del VHIO, que algunas fuentes sitúan entre 2016 y 2023: **no está en la web hasta que lo confirme**), líneas de investigación, sociedades.

- [ ] **Cambios pedidos en las issues #32–#36 (2026-12-19), con lo que asumí:**
  - **Árbol de la home (#32):** el abuelo (generación 1) va tachado con una diagonal ascendente `/` (la convención del pedigrí) y su texto dice «Hombre fallecido». Confirmar la orientación.
  - **Trayectoria (#34):** el grupo «Práctica asistencial» pasa a «Trayectoria científica» (ca «Trajectòria científica», en «Scientific career»). Confirmar el nombre.
  - **Investigadora traslacional (#33):** «Desde 2015, Investigadora traslacional en cáncer hereditario», sin centro y en el grupo «Trayectoria científica», el último por ser el más antiguo. Confirmar si lleva institución.
  - **ClinGen (#35):** «Miembro del panel de expertos» en «ClinGen Myeloid Malignancy Variant Curation Expert Panel», con «Actualmente» (no sé desde cuándo). Escribí «ClinGen», que es la grafía oficial; la issue decía «Clingen». Confirmar periodo y grafía.
  - **Publicaciones (#36):** el título de la sección pasa a «Publicaciones científicas» (ca «Publicacions científiques», en «Scientific publications»). El menú no tiene enlace a esa sección, así que no cambia nada más.

## Legal (con su gestor o abogado)

Los puntos jurídicos están marcados en el código con `REVISAR por gestor/DPO` (`src/components/legal/PrivacyPolicy.astro`) y detallados en `docs/TODO.md`, sección «Páginas legales». Resumen:

- [ ] Base jurídica de los datos de salud que el paciente escriba en «Motivo de la consulta».
- [ ] Comunicación de datos al laboratorio: base jurídica y si el laboratorio es responsable independiente o encargado.
- [ ] Transferencias a EE. UU. (Cal.com, Stripe, Google, Vercel, Resend, Cloudflare).
- [ ] Si el calendario de Cal.com obliga a un aviso de cookies con consentimiento.
- [ ] Desistimiento de 14 días frente a «menos de 48 h, no hay reembolso».
- [ ] Obligaciones de la actividad sanitaria que deban constar en el aviso legal (colegiación, etc.).
- [ ] Traducir al catalán y al inglés el aviso legal, la privacidad y las cookies cuando el texto en castellano esté revisado.

## Traducciones al catalán y al inglés

Las hizo el equipo; Sara las revisa (acordado). Incluyen: toda la web, las condiciones de reserva, los resúmenes de publicaciones y la página del blog.

## Ya hecho (referencia)

- Colores (aprobados el 2026-11-05) y árbol genealógico (pedigrí con sus indicaciones).
- Política de cancelación: cambio o cancelación gratis hasta 48 h antes, reembolso del 100 %.
