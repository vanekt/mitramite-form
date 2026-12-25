(() => {
  const SITE_KEY = '6Ld2mMAbAAAAAM9grHC4aJ6pJT1TtvUz04q4Fvjs';
  const ACTION = 'submit_tramite';
  const STORE_KEY = 'mm-restore-nums';
  const LAST_KEY = 'mm-restore-last'; // case number -> last known status, shown in the suggestions
  const LANG_KEY = 'mm-restore-lang'; // interface language, saved only when picked with the switch
  const CHECKED_KEY = 'mm-restore-checked'; // case number -> time of the last successful check
  const CASES_EVENT = 'mm-restore:cases'; // tells bridge.js that the saved cases have changed
  // content scripts in the page world have no extension APIs, so the browser is told by its user agent
  const FIREFOX = navigator.userAgent.includes('Firefox/');
  const STORE_NAME = FIREFOX ? 'Firefox Add-ons' : 'Chrome Web Store';
  const STORE_URL = FIREFOX
    ? 'https://addons.mozilla.org/firefox/addon/mitramite-form'
    : 'https://chromewebstore.google.com/detail/unofficial-mitramite-stat/afjbckgljnnaimdckbgaigfjnnmlobai';
  const REVIEWS_URL = `${STORE_URL}/reviews`;
  const HOST_SELECTORS = ['body > main > div:nth-child(1) > div', 'main', 'body'];
  const REFRESH_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>';
  const CHEVRON_ICON = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
  const SHARE_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
  const CHECK_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
  // special states the original site shows as a plain message instead of the progress view
  const TT_CPI = 24;
  const TT_MIGRACIONES = 111;
  const TT_SUSPENDIDO = 534;

  // Correo Argentino tracking forms by document type; the case number has to be typed in there by hand
  const CORREO_TRACKING = {
    DNI: 'https://www.correoargentino.com.ar/formularios/ondng',
    PASAPORTE: 'https://www.correoargentino.com.ar/formularios/onpa',
  };

  if (document.getElementById('mm-restore')) return;

  // ---------- UI texts ----------
  // only the extension's own texts; data returned by the site is shown as received
  const TEXTS = {
    es: {
      title: 'Seguimiento de trámite', placeholder: 'Número de trámite', check: 'Consultar estado', language: 'Idioma',
      confirmDelete: n => `¿Quitar el trámite #${n} de la lista?`, removeTitle: 'Quitar de la lista',
      changed: was => `El estado cambió. Antes: ${was}`,
      refresh: 'Actualizar', loading: 'Cargando…', error: 'ERROR',
      status: 'Estado', previous: 'Anterior', delivery: 'Entrega', office: 'Oficina', address: 'Domicilio de entrega', type: 'Tipo', klass: 'Clase', filed: 'Iniciado',
      history: stage => `Historial ${stage.toLowerCase()}`.trim(),
      jsonLink: 'API JSON', trackCorreo: 'Seguir el envío en Correo Argentino',
      reviewAsk: '¿Te resultó útil la extensión?', reviewLink: `Dejá una reseña en ${STORE_NAME}`,
      or: 'o', share: 'compartí la extensión', copied: 'Copiado',
      cpi: 'Iniciaste un trámite para obtener el Certificado de Pre-identificación. Para saber el estado, escribí por WhatsApp al 11-5805-8813 con tu nombre y apellido o N° de ID trámite.',
      migraciones: 'Migraciones está analizando tu trámite.',
      suspendido: 'Tu trámite se encuentra suspendido porque tenés la radicación vencida o próxima a vencer. Acercate a Migraciones para regularizar la situación.',
    },
    en: {
      title: 'Application status tracking', placeholder: 'Application number', check: 'Check status', language: 'Language',
      confirmDelete: n => `Remove application #${n} from the list?`, removeTitle: 'Remove from the list',
      changed: was => `The status has changed. Previously: ${was}`,
      refresh: 'Refresh', loading: 'Loading…', error: 'ERROR',
      status: 'Status', previous: 'Previous', delivery: 'Delivery', office: 'Office', address: 'Delivery address', type: 'Type', klass: 'Class', filed: 'Filed',
      // the stage title comes from the site in Spanish, so it goes in brackets instead of into the phrase
      history: stage => (stage ? `History (${stage})` : 'History'),
      jsonLink: 'API JSON', trackCorreo: 'Track the parcel on Correo Argentino',
      reviewAsk: 'Did you find the extension useful?', reviewLink: `Leave a review on ${FIREFOX ? '' : 'the '}${STORE_NAME}`,
      or: 'or', share: 'share the extension', copied: 'Copied',
      cpi: 'You have applied for a Certificado de Pre-identificación. To find out the status, send a WhatsApp message to 11-5805-8813 with your first and last name or your application ID.',
      migraciones: 'Migraciones is reviewing your application.',
      suspendido: 'Your application is suspended because your residency has expired or is about to expire. Contact Migraciones to resolve the situation.',
    },
    ru: {
      title: 'Отслеживание статуса заявки', placeholder: 'Номер заявки', check: 'Проверить статус', language: 'Язык',
      confirmDelete: n => `Убрать заявку #${n} из списка?`, removeTitle: 'Убрать из списка',
      changed: was => `Статус изменился. Был: ${was}`,
      refresh: 'Обновить', loading: 'Загрузка…', error: 'ОШИБКА',
      status: 'Статус', previous: 'Предыдущий', delivery: 'Получение', office: 'Офис', address: 'Адрес доставки', type: 'Тип', klass: 'Класс', filed: 'Подана',
      // the stage title comes from the site in Spanish, so it goes in brackets instead of into the phrase
      history: stage => (stage ? `История (${stage})` : 'История'),
      jsonLink: 'API JSON', trackCorreo: 'Отследить посылку на Correo Argentino',
      reviewAsk: 'Расширение пригодилось?', reviewLink: `Оставьте отзыв в ${STORE_NAME}`,
      or: 'или', share: 'поделитесь расширением', copied: 'Скопировано',
      cpi: 'Вы подали заявку на получение Certificado de Pre-identificación. Чтобы узнать статус, напишите в WhatsApp на номер 11-5805-8813, указав имя и фамилию или ID заявки.',
      migraciones: 'Migraciones рассматривает вашу заявку.',
      suspendido: 'Ваша заявка приостановлена, потому что срок вашей резиденции истёк или скоро истечёт. Обратитесь в Migraciones, чтобы урегулировать ситуацию.',
    },
  };

  const getToken = () => new Promise((ok, no) =>
    grecaptcha.ready(() => grecaptcha.execute(SITE_KEY, { action: ACTION }).then(ok, no)));

  async function fetchTramite(num) {
    const token = await getToken();
    const fd = new FormData();
    fd.append('tramite', String(num).padStart(11, '0'));
    fd.append('token', token);
    fd.append('action', ACTION);
    const r = await fetch('busqueda.php', { method: 'POST', body: fd });
    return r.json();
  }

  // ---------- helpers ----------
  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids.filter(k => k != null));
    return n;
  };

  // texto_cuerpo arrives as HTML (the site puts it in via innerHTML); keep only safe markup
  const safeHtml = html => {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    doc.querySelectorAll('script,style,iframe,object,embed,link,meta,form').forEach(n => n.remove());
    doc.body.querySelectorAll('*').forEach(n => {
      for (const a of [...n.attributes]) {
        if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) n.removeAttribute(a.name);
      }
      if (n.tagName === 'A') { n.target = '_blank'; n.rel = 'noreferrer'; }
    });
    return doc.body.innerHTML.trim();
  };

  const readJson = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
  };
  const writeJson = (key, v) => {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* ignore */ }
  };

  let lang = readJson(LANG_KEY, null);
  if (!Object.keys(TEXTS).includes(lang)) {
    lang = ['ru', 'en'].find(code => new RegExp(`^${code}(-|$)`, 'i').test(navigator.language)) || 'es';
  }
  let t = TEXTS[lang];

  // ---------- UI ----------
  const css = `
  #mm-restore{font:14px/1.5 system-ui,sans-serif;max-width:860px;margin:24px auto;padding:0 16px;color:#1f2933}
  #mm-restore *{box-sizing:border-box}
  #mm-restore h2{margin:0;font-size:20px}
  #mm-restore .titlebar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px}
  #mm-restore .lang{display:flex;flex:none;gap:4px}
  #mm-restore .lang button{padding:3px 10px;background:#eef1f4;color:#1f2933;font-size:12px}
  #mm-restore .lang button[aria-pressed=true]{background:#0b7285;color:#fff}
  #mm-restore form{display:flex;gap:8px;flex-wrap:wrap}
  #mm-restore .combo{position:relative;flex:1 1 220px}
  #mm-restore input{width:100%;padding:10px;border:1px solid #b8c4ce;border-radius:8px;font:inherit}
  #mm-restore .sugg{position:absolute;left:0;right:0;top:100%;margin-top:4px;z-index:10;max-height:260px;overflow:auto;background:#fff;border:1px solid #d5dde3;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.12)}
  #mm-restore .sugg .item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;cursor:pointer}
  #mm-restore .sugg .item:hover{background:#eef6f8}
  #mm-restore .sugg .last{color:#6b7885;font-size:12px;flex:1;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #mm-restore .sugg .x{padding:0 6px;background:none;color:#9aa5b1;font-size:16px;line-height:1}
  #mm-restore .sugg .x:hover{color:#e03131}
  #mm-restore button.sec{margin:0 0 0 8px;padding:3px 10px;background:#eef1f4;color:#1f2933;font-size:12px}
  #mm-restore button.icon{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;margin:0;border-radius:50%}
  #mm-restore button.icon:hover:not(:disabled){background:#dde5ea}
  #mm-restore .card.loading button.icon svg{animation:mm-spin .8s linear infinite}
  @keyframes mm-spin{to{transform:rotate(360deg)}}
  #mm-restore button{padding:9px 18px;border:0;border-radius:8px;background:#0b7285;color:#fff;font:inherit;cursor:pointer}
  #mm-restore button:disabled{opacity:.6;cursor:wait}
  #mm-restore .card{margin-top:16px;padding:16px;border:1px solid #d5dde3;border-radius:12px;background:#fff;transition:opacity .2s}
  #mm-restore .card.err{border-color:#e03131;background:#fff5f5}
  #mm-restore .card.loading{pointer-events:none;animation:mm-pulse 1s ease-in-out infinite}
  @keyframes mm-pulse{0%,100%{opacity:.85}50%{opacity:.4}}
  #mm-restore .warn{margin-bottom:8px;padding:6px 10px;border-radius:6px;background:#fff5f5;color:#c92a2a;font-size:13px}
  #mm-restore .changed{margin-top:10px;padding:6px 10px;border-radius:6px;background:#fff3bf;font-weight:600;overflow-wrap:anywhere}
  #mm-restore .head{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}
  #mm-restore .head .meta{margin-right:auto}
  #mm-restore .card{position:relative}
  #mm-restore .head{padding-right:36px}
  #mm-restore .card > .head button.icon{position:absolute;top:12px;right:12px}
  #mm-restore .num{font-weight:700;font-size:16px}
  #mm-restore .meta{color:#6b7885;font-size:13px}
  #mm-restore dl.sum{display:grid;grid-template-columns:auto 1fr;gap:2px 14px;margin:10px 0 0;padding:10px 12px;border-radius:8px;background:#f3f6f8}
  #mm-restore dl.sum dt{color:#6b7885;font-weight:400}
  #mm-restore dl.sum dd{margin:0}
  #mm-restore dl.sum dd.cur{font-weight:700}
  #mm-restore .steps{display:block;width:100%;max-width:620px;height:auto;margin:12px 0}
  #mm-restore .sub{margin-top:14px;padding-top:6px;border-top:1px dashed #d5dde3}
  #mm-restore .stagebox{padding:14px 16px;border:1px solid #d5dde3;border-radius:12px;background:#fff}
  #mm-restore .state{display:flex;gap:12px;align-items:center;padding-bottom:12px;border-bottom:1px solid #e4e9ed;font-size:20px;font-weight:500}
  #mm-restore .state img{width:30px;height:30px}
  #mm-restore .info{margin-top:16px;padding:12px;border-radius:8px;background:#e3f2fa}
  #mm-restore .body,#mm-restore .histbox{margin-top:14px;padding:14px 16px;background:#d0eaf9}
  #mm-restore .gris{background:#eceff1}
  #mm-restore .verde{background:#d9f0dc}
  #mm-restore .body b{display:block}
  #mm-restore .body .texto_epigrafe_correo{font-style:italic;font-size:13px}
  #mm-restore a.track{display:table;margin-top:12px;color:#0b6bb0;font-size:14px;font-weight:600;text-decoration:underline}
  #mm-restore .histlink{display:block;margin:10px 0 0 auto;padding:0;border:0;background:none;color:#0b6bb0;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer}
  #mm-restore .histbox{margin-top:8px}
  #mm-restore ul.tl{margin:0;padding:0 0 0 18px;list-style:square;font-size:13px}
  #mm-restore ul.tl li{padding:2px 0}
  #mm-restore ul.tl time{font-style:italic;margin-right:8px}
  #mm-restore .tools{display:flex;justify-content:flex-end;gap:14px;margin-top:10px}
  #mm-restore .toollink{padding:0;border:0;background:none;color:#6b7885;font:inherit;font-size:12px;text-decoration:underline dotted;cursor:pointer}
  #mm-restore .toollink:hover,#mm-restore .toollink[aria-expanded=true]{color:#1f2933}
  #mm-restore .toolpanel{margin-top:8px}
  #mm-restore .toolpanel[hidden]{display:none}
  #mm-restore .json{max-height:420px;overflow:auto;padding:12px;border-radius:8px;background:#1f2933;color:#e4e9ed;font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-word}
  #mm-restore .json .jh{position:relative;padding-left:14px;cursor:pointer}
  #mm-restore .json .ja{position:absolute;left:0;top:50%;width:11px;height:11px;margin-top:-5.5px;color:#64748b}
  #mm-restore .json .ja svg{display:block;transition:transform .15s ease}
  #mm-restore .json .jw.open>.jh .ja svg{transform:rotate(90deg)}
  #mm-restore .json .jh:hover .ja{color:#e4e9ed}
  #mm-restore .json .jc{padding-left:18px}
  #mm-restore .json .jl{padding-left:14px}
  #mm-restore .json .jp{color:#94a3b8}
  #mm-restore .json .jw:not(.open)>.jc,#mm-restore .json .jw:not(.open)>.jl{display:none}
  #mm-restore .json .jw.open>.jh .jp{display:none}
  #mm-restore .jk{color:#7dd3fc}
  #mm-restore .js{color:#a7f3d0}
  #mm-restore .jn{color:#fcd34d}
  #mm-restore .jb{color:#f9a8d4}
  #mm-restore .review{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;margin-top:12px;color:#6b7885;font-size:13px}
  #mm-restore .review[hidden]{display:none}
  #mm-restore .review a,#mm-restore .review button{color:#0b6bb0;text-decoration:underline}
  #mm-restore .review button{display:inline-flex;align-items:center;gap:5px;padding:0;border:0;background:none;font:inherit;font-weight:500;cursor:pointer}
  #mm-restore .shareurl{flex-basis:100%;overflow-wrap:anywhere;user-select:all}
  #mm-restore .shareurl[hidden]{display:none}
  @media(max-width:600px){
    #mm-restore{margin:16px auto;padding:0 12px}
    #mm-restore form{flex-direction:column}
    #mm-restore .combo{flex:none;width:100%}
    #mm-restore form > button{width:100%}
    #mm-restore .card{padding:12px}
    #mm-restore dl.sum{grid-template-columns:1fr;gap:0}
    #mm-restore dl.sum dt{font-size:12px}
    #mm-restore dl.sum dd{margin-bottom:8px;overflow-wrap:anywhere}
    #mm-restore dl.sum dd:last-child{margin-bottom:0}
    #mm-restore .stagebox{padding:12px}
    #mm-restore .state{font-size:18px}
    #mm-restore .body,#mm-restore .histbox{padding:12px}
  }
  `;

  const input = el('input', { type: 'text', inputMode: 'numeric', autocomplete: 'off' });
  const sugg = el('div', { className: 'sugg', hidden: true });
  const combo = el('div', { className: 'combo' }, input, sugg);
  const btn = el('button', { type: 'submit' });
  const form = el('form', {}, combo, btn);
  const list = el('div');
  const title = el('h2');
  const langButtons = Object.keys(TEXTS).map(code => el('button', {
    type: 'button', textContent: code.toUpperCase(), lang: code, onclick: () => setLang(code),
  }));
  const langSwitch = el('div', { className: 'lang', role: 'group' }, ...langButtons);
  // review request: a permanent line under the card, outside the card list so that cards are rebuilt without it
  const reviewAsk = el('span');
  const reviewLink = el('a', { href: REVIEWS_URL, target: '_blank', rel: 'noreferrer' });
  // share link: copies the store address; if the clipboard is unavailable, shows it to be copied by hand
  const reviewOr = el('span');
  const shareLabel = el('span');
  const shareLink = el('button', { type: 'button', onclick: () => share() });
  const setShare = (icon, text) => {
    shareLabel.textContent = text;
    shareLink.innerHTML = icon; // after the text, like the external-link mark the site adds to the review link
    shareLink.prepend(shareLabel);
  };
  const shareUrl = el('span', { className: 'shareurl', hidden: true, textContent: STORE_URL });
  const review = el('div', { className: 'review', hidden: true }, el('span', {}, reviewAsk, ' ', reviewLink), reviewOr, shareLink, shareUrl);
  const root = el('section', { id: 'mm-restore' },
    el('style', { textContent: css }),
    el('div', { className: 'titlebar' }, title, langSwitch),
    form,
    list,
    review,
  );

  // texts of the parts that stay on the page; cards are rebuilt instead
  function applyTexts() {
    root.lang = lang;
    title.textContent = t.title;
    input.placeholder = t.placeholder;
    btn.textContent = t.check;
    langSwitch.setAttribute('aria-label', t.language);
    langButtons.forEach(b => b.setAttribute('aria-pressed', String(b.lang === lang)));
    reviewAsk.textContent = t.reviewAsk;
    reviewLink.textContent = t.reviewLink;
    reviewOr.textContent = t.or;
    setShare(SHARE_ICON, t.share);
  }
  applyTexts();

  let copiedTimer;
  async function share() {
    clearTimeout(copiedTimer);
    try {
      await navigator.clipboard.writeText(STORE_URL);
    } catch {
      shareUrl.hidden = false;
      return;
    }
    shareUrl.hidden = true;
    setShare(CHECK_ICON, t.copied);
    copiedTimer = setTimeout(() => setShare(SHARE_ICON, t.share), 2000);
  }

  let nums = readJson(STORE_KEY, []);
  let lastStatus = readJson(LAST_KEY, {});
  let checked = readJson(CHECKED_KEY, {});
  const cards = new Map();
  const busy = new Set();
  const changes = new Map(); // case number -> status before the last change seen since the page was loaded
  let current = null; // number of the case currently shown
  let shown = null; // { num, outcome, failed } behind the card on screen, to rebuild it in another language

  // ---------- saved cases ----------
  function remember(num, status) {
    if (!nums.includes(num)) nums.push(num);
    if (status) {
      if (lastStatus[num] && lastStatus[num] !== status) changes.set(num, lastStatus[num]);
      lastStatus[num] = status;
    }
    checked[num] = Date.now();
    writeJson(STORE_KEY, nums);
    writeJson(LAST_KEY, lastStatus);
    writeJson(CHECKED_KEY, checked);
    document.dispatchEvent(new Event(CASES_EVENT));
  }

  function forget(num) {
    if (!confirm(t.confirmDelete(num))) return false;
    nums = nums.filter(n => n !== num);
    delete lastStatus[num];
    delete checked[num];
    changes.delete(num);
    writeJson(STORE_KEY, nums);
    writeJson(LAST_KEY, lastStatus);
    writeJson(CHECKED_KEY, checked);
    document.dispatchEvent(new Event(CASES_EVENT));
    cards.get(num)?.remove();
    cards.delete(num);
    if (shown?.num === num) shown = null;
    if (current === num) review.hidden = true;
    return true;
  }

  function renderSugg() {
    const q = input.value.replace(/\D/g, '');
    const items = nums.filter(n => n.includes(q));
    sugg.replaceChildren(...items.map(n => el('div', {
      className: 'item',
      onmousedown: e => {
        e.preventDefault(); // keep input focus until the click is handled
        if (e.target.closest('.x')) return;
        pick(n);
      },
    },
      el('b', { textContent: `#${n}` }),
      el('span', { className: 'last', textContent: lastStatus[n] || '' }),
      el('button', {
        type: 'button', className: 'x', title: t.removeTitle, textContent: '×',
        onmousedown: e => e.preventDefault(),
        onclick: () => { if (forget(n)) renderSugg(); },
      }),
    )));
    sugg.hidden = !items.length;
  }

  function pick(num) {
    input.value = '';
    sugg.hidden = true;
    input.blur();
    refresh(num);
  }

  input.addEventListener('focus', renderSugg);
  input.addEventListener('input', renderSugg);
  input.addEventListener('keydown', e => { if (e.key === 'Escape') sugg.hidden = true; });
  document.addEventListener('mousedown', e => { if (!combo.contains(e.target)) sugg.hidden = true; });

  // ---------- card ----------
  function renderStage(ui, d, multi) {
    let tipo = ui.tipo_tramite || d.tipo_tramite || '';
    if (ui.tipo_dni === 'EXPRESS') tipo += ' Exprés';
    if (ui.tipo_dni === '24') tipo += ' 24hs';
    // the type is already in the card header; repeat it only to tell several stages apart or flag express/24h
    const showType = multi || ui.tipo_dni === 'EXPRESS' || ui.tipo_dni === '24';
    const color = ui.class_panel_color || '';

    const panel = el('div', { className: 'stagebox' },
      el('div', { className: 'state' },
        ui.icon && el('img', { src: `img/iconos/iconos-caja/${ui.icon}`, alt: '' }),
        ui.texto_front || ''),
    );

    const body = el('div', { className: `body ${color}`.trim() });
    body.innerHTML = safeHtml(ui.texto_cuerpo);
    if (body.textContent.trim()) panel.append(body);

    // only when the case is already with the courier and the courier is Correo Argentino. Either sign is enough:
    // the "Correo" panel title or the courier caption in the body. Not estado_label, it can still be "EMBALADO" then
    const withCourier = ui.texto_front === 'Correo' || /texto_epigrafe_correo/.test(ui.texto_cuerpo);
    const trackUrl = d.correo === 'CA' && withCourier && CORREO_TRACKING[ui.tipo_tramite || d.tipo_tramite];
    if (trackUrl) {
      panel.append(el('a', { className: 'track', href: trackUrl, target: '_blank', rel: 'noreferrer', textContent: t.trackCorreo }));
    }

    const hist = ui.historico || [];
    if (hist.length) {
      const ul = el('ul', { className: 'tl' });
      hist.forEach(h => {
        // events may contain markup, e.g. "INTENTO DE ENTREGA (<b>ENTREGADO</b>)"; the original site rendered them as HTML
        const event = el('span');
        event.innerHTML = safeHtml(String(h.EstadoMotivo || h.evento || '').replace('/Sin Motivo', ''));
        ul.append(el('li', {}, el('time', { textContent: h.FechaCambio || h.fecha || '' }), event));
      });
      const box = el('div', { className: `histbox ${color}`.trim() }, ul);
      const label = t.history(ui.texto_front || '');
      const link = el('button', { type: 'button', className: 'histlink' });
      const sync = () => { link.textContent = `${box.hidden ? '↓' : '↑'} ${label}`; };
      link.onclick = () => { box.hidden = !box.hidden; sync(); };
      sync();
      panel.append(link, box);
    }

    return el('div', { className: 'sub' },
      showType ? el('span', { className: 'meta', textContent: tipo }) : null,
      ui.svg && el('img', { className: 'steps', src: `img/svg/${ui.svg}`, alt: ui.texto_front || '' }),
      panel,
    );
  }

  // everything about the case state in one place: current and previous status, delivery, office, filing date
  function renderSummary(d) {
    // "embalado" -> "Embalado"; "(PAS) en ..." and "eDNI exportado" stay as is (first word is not purely lowercase)
    const cap = str => str.replace(/^(\p{Ll})(\p{Ll}*)(?=\s|$)/u, (_, a, b) => a.toUpperCase() + b);
    const withDate = (str, date) => (str ? `${cap(str)}${date ? ` (${date})` : ''}` : '');
    // the filled format of direccion is unknown: take a string or a flat object
    const address = [d.direccion].flatMap(a => (a && typeof a === 'object' ? Object.values(a) : [a]))
      .map(part => String(part ?? '').trim()).filter(Boolean).join(', ');
    const rows = [
      [t.status, withDate(d.descripcion_ultimo_estado, d.fecha_ultimo_estado), true],
      [t.previous, withDate(d.descripcion_anteultimo_estado, d.fecha_anteultimo_estado)],
      [t.delivery, d.tipo_retiro],
      [t.office, d.oficina_remitente && d.oficina_remitente.descripcion],
      [t.address, address],
      [t.type, d.tipo_dni == '24' ? '24hs' : d.tipo_dni],
      [t.klass, d.clase_tramite],
      [t.filed, d.fecha_toma],
    ].filter(r => r[1]);
    const dl = el('dl', { className: 'sum' });
    rows.forEach(([k, v, cur]) => dl.append(
      el('dt', { textContent: k }),
      el('dd', { className: cur ? 'cur' : '', textContent: v }),
    ));
    return dl;
  }

  const renderInfo = (num, text) => el('div', { className: 'card' },
    el('div', { className: 'head' }, el('span', { className: 'num', textContent: `#${num}` })),
    el('div', { className: 'info', textContent: text }));

  const renderErr = (num, msg) => el('div', { className: 'card err' },
    el('div', { className: 'head' }, el('span', { className: 'num', textContent: `#${num} ${t.error}: ` }), String(msg)));

  // collapsible JSON tree (like the browser console); built from text nodes only, so nothing from the response is parsed as HTML
  function jsonNode(key, value, depth) {
    const label = key === null ? [] : [
      typeof key === 'number' ? el('span', { className: 'jn', textContent: String(key) }) : el('span', { className: 'jk', textContent: JSON.stringify(key) }),
      ': ',
    ];
    if (value === null || typeof value !== 'object') {
      const cls = typeof value === 'string' ? 'js' : typeof value === 'number' ? 'jn' : 'jb';
      return el('div', { className: 'jl' }, ...label, el('span', { className: cls, textContent: JSON.stringify(value) }));
    }
    const isArray = Array.isArray(value);
    const entries = isArray ? value.map((v, i) => [i, v]) : Object.entries(value);
    const [open, close] = isArray ? ['[', ']'] : ['{', '}'];
    if (!entries.length) return el('div', { className: 'jl' }, ...label, open + close);
    const preview = el('span', { className: 'jp', textContent: isArray ? `${entries.length} items ${close}` : `${entries.map(e => e[0]).slice(0, 4).join(', ')}${entries.length > 4 ? ', …' : ''} ${close}` });
    const arrow = el('span', { className: 'ja' });
    arrow.innerHTML = CHEVRON_ICON;
    const head = el('div', { className: 'jh' }, arrow, ...label, open, ' ', preview);
    const node = el('div', { className: 'jw' }, head,
      el('div', { className: 'jc' }, ...entries.map(([k, v]) => jsonNode(k, v, depth + 1))),
      el('div', { className: 'jl' }, close));
    const setOpen = on => node.classList.toggle('open', on);
    head.onclick = () => setOpen(!node.classList.contains('open'));
    setOpen(depth < 2);
    return node;
  }

  function renderJson(value) {
    return el('div', { className: 'json' }, jsonNode(null, value, 0));
  }

  // small link under the card that expands the raw API response (pretty-printed JSON)
  function renderTools(resp) {
    const link = el('button', { type: 'button', className: 'toollink', textContent: t.jsonLink });
    link.setAttribute('aria-expanded', 'false');
    const panel = el('div', { className: 'toolpanel', hidden: true });
    link.onclick = () => {
      const open = panel.hidden;
      panel.hidden = !open;
      link.setAttribute('aria-expanded', String(open));
      if (open) panel.replaceChildren(renderJson(resp));
    };
    return [el('div', { className: 'tools' }, link), panel];
  }

  function renderOk(num, resp) {
    const result = renderCase(num, resp);
    result.card.append(...renderTools(resp));
    return result;
  }

  // returns { card, status }; status is set only when the trámite was found
  function renderCase(num, resp) {
    if (resp.errors) return { card: renderErr(num, resp.errors.title || JSON.stringify(resp.errors)) };
    const d = resp.data;
    if (!d) return { card: renderErr(num, resp.mensaje || JSON.stringify(resp)) };
    const status = d.descripcion_ultimo_estado || '';
    if (d.accion == TT_CPI) return { status, card: renderInfo(num, t.cpi) };
    if (d.id_ultimo_estado == TT_MIGRACIONES) return { status, card: renderInfo(num, t.migraciones) };
    if (d.id_ultimo_estado == TT_SUSPENDIDO) return { status, card: renderInfo(num, t.suspendido) };

    const card = el('div', { className: 'card' },
      el('div', { className: 'head' },
        el('span', { className: 'num', textContent: `#${num}` }),
        el('span', { className: 'meta', textContent: `${d.tipo_tramite || ''} · ${d.descripcion_tramite || ''}` }),
      ),
      renderSummary(d),
    );
    const stages = (d.tramitesUI || []).slice(0, 2);
    stages.forEach(ui => card.append(renderStage(ui, d, stages.length > 1)));
    return { card, status };
  }

  // parts that depend on the case rather than on the response: refresh button and "status changed" mark
  function withActions(num, card) {
    const head = card.querySelector('.head') || card;
    const btn = el('button', {
      type: 'button', className: 'sec icon', title: t.refresh, onclick: () => refresh(num),
    });
    btn.setAttribute('aria-label', t.refresh);
    btn.innerHTML = REFRESH_ICON;
    head.append(btn);
    if (changes.has(num) && !card.classList.contains('err')) {
      head.after(el('div', { className: 'changed', textContent: t.changed(changes.get(num)) }));
    }
    return card;
  }

  function setLoading(card, on) {
    if (!card) return;
    card.classList.toggle('loading', on);
    card.querySelectorAll('button').forEach(b => { b.disabled = on; });
  }

  const renderPlaceholder = num => el('div', { className: 'card placeholder' },
    el('div', { className: 'head' }, el('span', { className: 'num', textContent: `#${num}` })),
    el('div', { className: 'meta', style: 'margin-top:8px', textContent: t.loading }));

  // outcome of a request: { resp } with the API response, or { error } when there is none
  const renderOutcome = (num, outcome) => ('resp' in outcome
    ? renderOk(num, outcome.resp)
    : { card: renderErr(num, outcome.error) });

  // warning above the kept data when a later refresh has failed
  const renderWarn = (num, failed) =>
    el('div', { className: 'warn', textContent: renderOutcome(num, failed).card.textContent });

  function setLang(code) {
    if (code === lang) return;
    lang = code;
    t = TEXTS[lang];
    writeJson(LANG_KEY, lang);
    applyTexts();
    if (!sugg.hidden) renderSugg();

    // rebuild the card from what is already here: no new request to the site
    const old = cards.get(current);
    if (!old) return;
    let card;
    if (shown?.num === current) {
      card = withActions(current, renderOutcome(current, shown.outcome).card);
      if (shown.failed) card.prepend(renderWarn(current, shown.failed));
    } else {
      card = renderPlaceholder(current);
    }
    old.replaceWith(card);
    cards.set(current, card);
    setLoading(card, busy.has(current));
  }

  async function refresh(num) {
    if (busy.has(num)) return;
    busy.add(num);
    current = num;
    review.hidden = true;
    // different case: drop old cards right away and show a loading placeholder
    cards.forEach((c, n) => { if (n !== num) { c.remove(); cards.delete(n); } });
    if (shown?.num !== num) shown = null;
    if (!cards.has(num)) {
      const placeholder = renderPlaceholder(num);
      list.append(placeholder);
      cards.set(num, placeholder);
    }
    setLoading(cards.get(num), true);
    try {
      let outcome, result;
      try {
        outcome = { resp: await fetchTramite(num) };
        result = renderOutcome(num, outcome);
      } catch (e) {
        outcome = { error: (e && e.message) || e };
        result = renderOutcome(num, outcome);
      }
      const { card, status } = result;
      const returning = Boolean(lastStatus[num]); // found by an earlier check; read before remember() overwrites it
      if (status !== undefined) remember(num, status);
      if (current !== num) return; // another case was picked while this request was in flight

      // looked up only now: switching the language during the request replaces the card
      const old = cards.get(num);
      if (!old) return; // removed from the list during the request

      // if a refresh fails, keep the data already shown
      if (!old.classList.contains('placeholder') && !old.classList.contains('err') && card.classList.contains('err')) {
        shown.failed = outcome;
        old.querySelector('.warn')?.remove();
        old.prepend(renderWarn(num, outcome));
        return;
      }
      shown = { num, outcome };
      withActions(num, card);
      old.replaceWith(card);
      cards.set(num, card);
      review.hidden = !returning || status === undefined;
    } finally {
      busy.delete(num);
      setLoading(cards.get(num), false);
    }
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const m = input.value.match(/\d+/);
    if (!m) return;
    const num = String(Number(m[0]));
    input.value = '';
    sugg.hidden = true;
    btn.disabled = true;
    try { await refresh(num); } finally { btn.disabled = false; }
  });

  // ---------- mount ----------
  const mount = () => {
    for (const sel of HOST_SELECTORS) {
      const host = document.querySelector(sel);
      if (host) { host.prepend(root); return; }
    }
  };
  mount();

  // a case picked in the toolbar popup arrives as #mm=<number>; the hash is cleared so that a reload does not repeat the check
  const requested = location.hash.match(/^#mm=(\d{1,11})$/);
  if (requested) {
    history.replaceState(history.state, '', location.pathname + location.search);
    refresh(String(Number(requested[1])));
  }
})();
