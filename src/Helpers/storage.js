class storage {
  set(key, value) {
    // O service worker do menu de contexto nao enxerga o localStorage,
    // que e por origem. Espelhar aqui mantem as duas pontas com a mesma
    // preferencia sem precisar tornar as leituras do popup assincronas.
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.set({ [key]: String(value) });
    }

    return localStorage.setItem(key, value);
  }
  get(key) {
    return localStorage.getItem(key) || '';
  }
}

export default new storage();
