// Extension pages get no __MSG_ substitution in HTML, so texts are filled in here.
const SITE = 'https://mitramite.renaper.gob.ar/';
const FIREFOX = navigator.userAgent.includes('Firefox/');
const STORE_URL = FIREFOX
  ? 'https://addons.mozilla.org/firefox/addon/mitramite-form'
  : 'https://chromewebstore.google.com/detail/unofficial-mitramite-stat/afjbckgljnnaimdckbgaigfjnnmlobai';
const locale = chrome.i18n.getMessage('@@ui_locale').replace('_', '-');
document.documentElement.lang = locale;
document.getElementById('name').textContent = chrome.i18n.getMessage('popupTitle');
document.getElementById('open').textContent = chrome.i18n.getMessage('popupOpen');

const span = (className, textContent) => Object.assign(document.createElement('span'), { className, textContent });

// filled by bridge.js on the site; selecting a case opens the site, which checks it
chrome.storage.local.get({ cases: [] }, ({ cases }) => {
  const list = document.getElementById('cases');
  list.append(...cases.map(({ num, status, checked }) => {
    const link = Object.assign(document.createElement('a'), { href: `${SITE}#mm=${num}`, target: '_blank', rel: 'noopener' });
    link.append(
      span('num', `#${num}`),
      span('date', checked ? new Date(checked).toLocaleDateString(locale) : ''),
      span('status', status),
    );
    const item = document.createElement('li');
    item.append(link);
    return item;
  }));
  const heading = document.getElementById('recent');
  heading.textContent = chrome.i18n.getMessage('popupRecent');
  list.hidden = heading.hidden = !cases.length;
});

// review request and share link, the same as under the card on the site
const byId = id => document.getElementById(id);
for (const id of ['reviewAsk', 'reviewLink', 'reviewOr']) byId(id).textContent = chrome.i18n.getMessage(id);
if (FIREFOX) byId('reviewLink').textContent = chrome.i18n.getMessage('reviewLinkFirefox');
byId('reviewLink').href = `${STORE_URL}/reviews`;
byId('shareUrl').textContent = STORE_URL;

const setCopied = on => {
  byId('shareLabel').textContent = chrome.i18n.getMessage(on ? 'copied' : 'share');
  byId('share').querySelector('.icon-share').toggleAttribute('hidden', on);
  byId('share').querySelector('.icon-check').toggleAttribute('hidden', !on);
};
setCopied(false);

let copiedTimer;
byId('share').onclick = async () => {
  clearTimeout(copiedTimer);
  try {
    await navigator.clipboard.writeText(STORE_URL);
  } catch {
    byId('shareUrl').hidden = false; // no clipboard: show the address to be copied by hand
    return;
  }
  byId('shareUrl').hidden = true;
  setCopied(true);
  copiedTimer = setTimeout(() => setCopied(false), 2000);
};
