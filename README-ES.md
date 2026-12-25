# Unofficial Mitramite Status Form

[EN](README.md) | **ES** | [RU](README-RU.md)

**Instalá la extensión, abrí https://mitramite.renaper.gob.ar/ y el formulario de consulta vuelve a aparecer.**

Extensión para Chrome y Firefox que restaura el formulario de consulta de trámites en https://mitramite.renaper.gob.ar/. El formulario original de la página ya no se muestra, pero el servicio de consulta sigue funcionando; esta extensión vuelve a agregarlo y muestra las etapas del proceso, el estado actual y el historial de seguimiento.

**No está afiliada, respaldada ni conectada con el RENAPER ni con el Gobierno argentino.**

![Captura de pantalla](docs/screenshot.jpg)

## Funciones

- Formulario de consulta en la página: ingresá el número de trámite y mirá su estado.
- Etapas del proceso (Inicio, Verificación, Producción, Embalaje, Correo), estado actual y anterior, forma de entrega, oficina, tipo de servicio (regular, exprés, 24 h), clase de trámite y fecha de inicio, además del domicilio de entrega cuando el sitio lo envía.
- Historial completo de seguimiento, incluidos los movimientos del correo.
- Enlace al seguimiento de Correo Argentino cuando el documento ya está en el correo.
- Recuerda los números que consultaste y te los sugiere al hacer foco en el campo; no se consulta nada hasta que elijas uno.
- Marca el trámite cuyo estado cambió desde tu consulta anterior y muestra el estado que tenía (solo al consultarlo; no hay consultas en segundo plano).
- La ventana del ícono de la extensión muestra tus cinco últimos trámites consultados, con el último estado conocido y la fecha de consulta; hacé clic en uno para volver a consultarlo.
- Actualización con un clic y diseño adaptable a ventanas chicas.
- Interfaz en español, inglés o ruso, que se cambia con los botones ES / EN / RU (por defecto en inglés si el navegador está en inglés, en ruso si está en ruso y en español en los demás casos). Los estados y otros textos que vienen del sitio quedan en español.

## Instalación

[**Instalar desde Chrome Web Store**](https://chromewebstore.google.com/detail/unofficial-mitramite-stat/afjbckgljnnaimdckbgaigfjnnmlobai), o instalala manualmente desde un ZIP, como se explica abajo.

### Desde un ZIP

1. Descargá `mitramite-form-<versión>.zip` desde el [último release](https://github.com/vanekt/mitramite-form/releases/latest) y descomprimilo en una carpeta que vayas a conservar (no la borres ni la muevas después).
2. Abrí `chrome://extensions` y activá el **Modo desarrollador**.
3. Hacé clic en **Cargar descomprimida** y elegí la carpeta descomprimida.

Funciona en Chrome 111+ y en otros navegadores basados en Chromium. Chrome puede mostrar un aviso sobre extensiones en modo desarrollador al iniciar, y las extensiones instaladas de esta forma no se actualizan solas.

### Firefox

Funciona en Firefox 140+ para computadora. La extensión todavía no está en Firefox Add-ons, así que hay que cargarla de forma temporal:

1. Descargá el mismo ZIP desde el [último release](https://github.com/vanekt/mitramite-form/releases/latest); tiene que ser un release posterior a la 0.3.0.
2. Abrí `about:debugging#/runtime/this-firefox`.
3. Hacé clic en **Cargar complemento temporal** y elegí el ZIP.

Firefox quita los complementos temporales al cerrarse.

## Uso

Instalá la extensión y luego abrí https://mitramite.renaper.gob.ar/, ingresá un número de trámite y presioná el botón.

## Privacidad

La extensión envía el número que ingresás al servicio de consulta del propio sitio, igual que lo hacía el formulario original, y no recopila nada más. Los números guardados quedan en el almacenamiento local de tu navegador para ese sitio y podés eliminarlos desde la lista de sugerencias. Los cinco más recientes también se copian al almacenamiento propio de la extensión en tu navegador, para la ventana del ícono. Ver [PRIVACY.md](PRIVACY.md) (en inglés).
