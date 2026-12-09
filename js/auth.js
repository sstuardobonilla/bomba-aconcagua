window.BombaApp = window.BombaApp || {};

(function (App) {
  const SESSION_KEY = "bomba_aconcagua_admin_session";

  // =======================================================================
  // CONFIGURACIÓN DE CREDENCIALES (Cámbialas antes de publicar tu sitio)
  // Clave de acceso por defecto: BOMBA-1883
  // Contraseña por defecto:      Aconcagua#1883
  // =======================================================================
  const CREDENTIALS = {
    accessKey: "BOMBA-1883",
    password: "Aconcagua#1883"
  };

  App.Auth = {
    isAuthenticated() {
      return sessionStorage.getItem(SESSION_KEY) === "active";
    },

    login(accessKey, password) {
      const validKey = accessKey.trim().toUpperCase() === CREDENTIALS.accessKey.toUpperCase();
      const validPass = password === CREDENTIALS.password;
      if (validKey && validPass) {
        sessionStorage.setItem(SESSION_KEY, "active");
        return true;
      }
      return false;
    },

    logout() {
      sessionStorage.removeItem(SESSION_KEY);
    }
  };
})(window.BombaApp);