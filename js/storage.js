window.BombaApp = window.BombaApp || {};

(function (App) {
  const STORAGE_KEY = "bomba_aconcagua_cms_v1";

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  App.Storage = {
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return clone(App.DEFAULT_DATA);
        return { ...clone(App.DEFAULT_DATA), ...JSON.parse(raw) };
      } catch (e) {
        console.warn("No se pudo leer localStorage, usando datos por defecto.", e);
        return clone(App.DEFAULT_DATA);
      }
    },

    save(data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    },

    reset() {
      localStorage.removeItem(STORAGE_KEY);
      return clone(App.DEFAULT_DATA);
    },

    exportDataJs(data) {
      const content =
        `window.BombaApp = window.BombaApp || {};\n\n` +
        `window.BombaApp.DEFAULT_DATA = ${JSON.stringify(data, null, 2)};\n`;
      const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "data.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }
  };
})(window.BombaApp);