// Extension pages get no __MSG_ substitution in HTML, so texts are filled in here.
document.documentElement.lang = chrome.i18n.getMessage('@@ui_locale').replace('_', '-');
document.getElementById('open').textContent = chrome.i18n.getMessage('popupOpen');
