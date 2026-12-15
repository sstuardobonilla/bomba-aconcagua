window.BombaApp = window.BombaApp || {};

(function (App) {
  const SESSION_KEY = "bomba_aconcagua_admin_session";

  App.Auth = {
    async init() {
      if (!App.sb) return false;
      const { data } = await App.sb.auth.getSession();
      if (data?.session) {
        sessionStorage.setItem(SESSION_KEY, "active");
        return true;
      }
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    },

    isAuthenticated() {
      return sessionStorage.getItem(SESSION_KEY) === "active";
    },

    async login(email, password) {
      if (!App.sb) return false;
      const { data, error } = await App.sb.auth.signInWithPassword({
        email: email.trim(),
        password
      });
      if (error || !data?.session) {
        sessionStorage.removeItem(SESSION_KEY);
        return false;
      }
      sessionStorage.setItem(SESSION_KEY, "active");
      return true;
    },

    async logout() {
      sessionStorage.removeItem(SESSION_KEY);
      if (App.sb) {
        await App.sb.auth.signOut();
      }
    }
  };
})(window.BombaApp);