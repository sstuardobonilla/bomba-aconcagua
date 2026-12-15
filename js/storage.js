window.BombaApp = window.BombaApp || {};
window.App = window.BombaApp;

const SUPABASE_URL = "https://scxtdfirhqxlioauouvq.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjeHRkZmlyaHF4bGlvYXVvdXZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4NzA3MzEsImV4cCI6MjExMjQ0NjczMX0.vg7YOc3Tr_KKs37Bmzl0DyRTj1ur2aLHftC5rmJL2rI";
const sb = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

  BombaApp.sb = sb;
BombaApp.Storage = {
  KEY: "bomba_aconcagua_cache_v1",

  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        ...structuredClone(BombaApp.DEFAULT_DATA),
        ...(parsed.news ? { news: parsed.news } : {})
      };
    } catch {
      return structuredClone(BombaApp.DEFAULT_DATA);
    }
  },

  async loadFromCloud() {
    try {
      const { data, error } = await sb.from("web_data").select("payload").eq("id", 1).single();
      if (error || !data?.payload) return this.load();
      const cloudNews = data.payload.news ? { news: data.payload.news } : {};
      localStorage.setItem(this.KEY, JSON.stringify(cloudNews));
      return { ...structuredClone(BombaApp.DEFAULT_DATA), ...cloudNews };
    } catch {
      return this.load();
    }
  },

  async save(data) {
    const cloudOnly = { news: data.news };
    localStorage.setItem(this.KEY, JSON.stringify(cloudOnly));
    const { error } = await sb.rpc("save_web_data", { pass: "", new_payload: cloudOnly });
    if (error) {
      alert("Error al guardar en la nube: " + error.message);
      throw error;
    }
  },

  async uploadImage(file) {
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
    const { error } = await sb.storage.from("IMAGENES").upload(fileName, file);
    if (error) throw error;
    const { data } = sb.storage.from("IMAGENES").getPublicUrl(fileName);
    return data.publicUrl;
  },

  exportDataJs(data) {
    const content = `window.BombaApp = window.BombaApp || {};\n\nwindow.BombaApp.DEFAULT_DATA = ${JSON.stringify(data, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.js";
    a.click();
    URL.revokeObjectURL(url);
  },

  async reset() {
    const fresh = structuredClone(BombaApp.DEFAULT_DATA);
    await this.save(fresh);
    return fresh;
  }
};