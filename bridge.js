// Isolated world: copies the recent cases from the site's localStorage to extension storage for the toolbar popup.
(() => {
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
  };

  function sync() {
    const status = read('mm-restore-last', {});
    const checked = read('mm-restore-checked', {});
    // cases saved before check times were stored have none; they go last, the latest added first
    const cases = read('mm-restore-nums', [])
      .map(num => ({ num, status: status[num] || '', checked: checked[num] || 0 }))
      .reverse()
      .sort((a, b) => b.checked - a.checked)
      .slice(0, 5);
    chrome.storage.local.set({ cases });
  }

  document.addEventListener('mm-restore:cases', sync);
  sync();
})();
