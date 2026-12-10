window.BombaApp = window.BombaApp || {};

(function (App) {
  let state = {
    data: App.Storage.load(),
    unitsTab: "activas",
    newsCategory: "Todas",
    rankFilter: "Todos",
    searchQuery: ""
  };

  // --- Notificaciones Toast ---
  function toast(message) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  // --- Render completo ---
  function renderAll() {
    App.Render.siteInfo(state.data);
    App.Render.units(state.data, state.unitsTab);
    App.Render.museum(state.data);
    App.Render.news(state.data, state.newsCategory);
    App.Render.officers(state.data);
    App.Render.firefighters(state.data, state.searchQuery, state.rankFilter);
    syncAdminUI();
  }

  function syncAdminUI() {
    const isAdmin = App.Auth.isAuthenticated();
    document.body.classList.toggle("is-admin", isAdmin);
    document.getElementById("adminBar").classList.toggle("hidden", !isAdmin);
    document.getElementById("lockIcon").textContent = isAdmin ? "🔓" : "🔒";
    document.querySelectorAll(".admin-only").forEach(el => {
      el.classList.toggle("hidden", !isAdmin);
    });
  }

  // --- Modales ---
  function openModal(id) {
    document.getElementById(id).classList.remove("hidden");
  }
  function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
  }

  function showDetail(section, id) {
    const item = state.data[section].find(x => x.id === id);
    if (!item) return;
    const body = document.getElementById("detailModalBody");
    if (section === "units") {
      body.innerHTML = `
        <span class="eyebrow">${item.code} • ${item.year}</span>
        <h2 style="font-family:var(--font-display);margin:8px 0;">${item.name}</h2>
        <p style="margin-bottom:12px;"><strong>Especialidad:</strong> ${item.role}</p>
        <p style="margin-bottom:12px;">${item.description}</p>
        <div class="impact-box"><span class="impact-box__tag">Especificaciones Técnicas</span><p>${item.specs}</p></div>
      `;
    } else if (section === "museum") {
      body.innerHTML = `
        <span class="eyebrow">${item.category} • Año ${item.year}</span>
        <h2 style="font-family:var(--font-display);margin:8px 0;">${item.title}</h2>
        <p>${item.description}</p>
        <p class="muted" style="margin-top:14px;">Exhibición permanente en Cuartel Bomba Aconcagua, ${state.data.siteInfo.address}.</p>
      `;
    } else if (section === "news") {
      body.innerHTML = `
        <span class="eyebrow">${item.category} • ${item.date}</span>
        <h2 style="font-family:var(--font-display);margin:8px 0;">${item.title}</h2>
        <p style="font-weight:600;margin-bottom:12px;">${item.summary}</p>
        <p>${item.content}</p>
      `;
    }
    openModal("detailModal");
  }

  // --- Esquemas de formularios del Modo Edición ---
  const SCHEMAS = {
    siteInfo: [
      { key: "companyName", label: "Nombre Compañía" },
      { key: "motto", label: "Lema" },
      { key: "foundedDate", label: "Fecha de Fundación" },
      { key: "address", label: "Dirección Cuartel" },
      { key: "heroDescription", label: "Descripción Principal", type: "textarea" },
      { key: "bankHolder", label: "Titular Cuenta Bancaria" },
      { key: "bankRut", label: "RUT Cuenta" },
      { key: "bankName", label: "Banco" },
      { key: "bankAccount", label: "Tipo y N° de Cuenta" },
      { key: "bankEmail", label: "Correo Tesorería" }
    ],
    units: [
      { key: "code", label: "Sigla (ej. B-1, R-1, C-1, REL-1954)" },
      { key: "type", label: "Categoría", type: "select", options: ["activas", "reliquias"] },
      { key: "name", label: "Nombre de la Unidad" },
      { key: "role", label: "Especialidad / Rol" },
      { key: "year", label: "Año" },
      { key: "description", label: "Descripción", type: "textarea" },
      { key: "specs", label: "Especificaciones Técnicas", type: "textarea" },
      { key: "image", label: "Ruta de imagen (opcional, ej: assets/img/b1.jpg)" }
    ],
    museum: [
      { key: "year", label: "Año" },
      { key: "category", label: "Categoría (Documentos, Equipamiento, Patrimonio)" },
      { key: "title", label: "Título de la pieza" },
      { key: "description", label: "Historia / Descripción", type: "textarea" },
      { key: "image", label: "Ruta de imagen (opcional)" }
    ],
    news: [
      { key: "title", label: "Titular" },
      { key: "category", label: "Categoría", type: "select", options: ["Emergencias", "Institucional", "Comunidad"] },
      { key: "date", label: "Fecha (AAAA-MM-DD)" },
      { key: "summary", label: "Bajada / Resumen", type: "textarea" },
      { key: "content", label: "Cuerpo completo de la noticia", type: "textarea" },
      { key: "image", label: "Ruta de imagen (opcional)" }
    ],
    officers: [
      { key: "role", label: "Cargo (Director, Capitán, Teniente...)" },
      { key: "name", label: "Nombre completo" },
      { key: "area", label: "Área", type: "select", options: ["Operativa", "Administrativa"] },
      { key: "since", label: "Período (ej. Período 2026)" },
      { key: "image", label: "Ruta de foto (ej: assets/img/capitan.jpg)" }
    ],
    firefighters: [
      { key: "name", label: "Nombre del Voluntario" },
      { key: "rank", label: "Escalafón", type: "select", options: ["Honorario", "Activo", "Aspirante"] },
      { key: "specialty", label: "Especialidad / Cargo" },
      { key: "regNumber", label: "N° de Registro" }
    ]
  };

  function openEditor(section, id = null) {
    const schema = SCHEMAS[section];
    const form = document.getElementById("editorForm");
    const isSite = section === "siteInfo";
    const existing = isSite
      ? state.data.siteInfo
      : (id ? state.data[section].find(item => item.id === id) : {});

    document.getElementById("editorModalTitle").textContent =
      isSite ? "Editar Información General y Banco" : (id ? "Editar Registro" : "Crear Nuevo Registro");

form.innerHTML = schema.map(f => {
    const val = existing?.[f.key] ?? "";
    if (f.type === "textarea") {
      return `<div><label class="field-label">${f.label}</label><textarea name="${f.key}" rows="3" class="input-field">${val}</textarea></div>`;
    }
    if (f.type === "select") {
      const opts = f.options.map(o => `<option value="${o}" ${val === o ? "selected" : ""}>${o}</option>`).join("");
      return `<div><label class="field-label">${f.label}</label><select name="${f.key}" class="input-field">${opts}</select></div>`;
    }
    if (f.key === "image") {
      return `<div><label class="field-label">${f.label}</label><input type="file" accept="image/*" class="input-field" data-upload-for="image" /><input type="text" name="image" value="${String(val).replace(/"/g, "&quot;")}" placeholder="O pega una ruta / URL" class="input-field" style="margin-top:6px;" /></div>`;
    }
    return `<div><label class="field-label">${f.label}</label><input type="text" name="${f.key}" value="${String(val).replace(/"/g, "&quot;")}" class="input-field" /></div>`;
  }).join("") + `<button type="submit" class="btn btn--gold btn--full">Guardar Cambios</button>`;

  form.onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(form);

    const fileInput = form.querySelector('input[data-upload-for="image"]');
    if (fileInput && fileInput.files[0]) {
      toast("Subiendo imagen...");
      const publicUrl = await App.Storage.uploadImage(fileInput.files[0]);
      fd.set("image", publicUrl);
    }

    const record = {};
    schema.forEach(f => { record[f.key] = fd.get(f.key) || ""; });

      if (isSite) {
        state.data.siteInfo = { ...state.data.siteInfo, ...record };
      } else if (id) {
        state.data[section] = state.data[section].map(item => item.id === id ? { ...item, ...record } : item);
      } else {
        record.id = `${section[0]}-${Date.now()}`;
        state.data[section].unshift(record);
      }

      await App.Storage.save(state.data);
      renderAll();
      closeModal("editorModal");
      toast("Cambios guardados correctamente.");
    };

    openModal("editorModal");
  }

  async function deleteItem(section, id) {
    if (!confirm("¿Seguro que deseas eliminar este elemento?")) return;
    state.data[section] = state.data[section].filter(item => item.id !== id);
    await App.Storage.save(state.data);
    renderAll();
    toast("Elemento eliminado.");
  }

  // --- Animación de brasas en el Hero ---
  function initEmbers() {
    const canvas = document.getElementById("embersCanvas");
    const ctx = canvas.getContext("2d");
    let particles = [];

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.2 + 0.8,
        vy: Math.random() * 0.7 + 0.25,
        vx: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.7 + 0.2
      });
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 199, 94, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(loop);
    }
    loop();
  }

  // --- Scroll Reveal y Contadores ---
  function initScrollEffects() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

    // Contadores Hero
    document.querySelectorAll("[data-counter]").forEach(el => {
      const target = Number(el.dataset.counter);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 35));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = target; clearInterval(timer); }
        else el.textContent = current;
      }, 30);
    });

    window.addEventListener("scroll", () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      document.getElementById("scrollProgress").style.width = `${pct}%`;
      document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 40);
    });
  }

  // --- Eventos generales ---
  function bindEvents() {
    document.getElementById("currentYear").textContent = new Date().getFullYear();

    // Menú móvil
    document.getElementById("hamburger").addEventListener("click", () => {
      document.getElementById("navLinks").classList.toggle("open");
    });

    // Cerrar modales
    document.querySelectorAll("[data-close]").forEach(btn => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    // Tabs Unidades
    document.getElementById("unitsTabs").addEventListener("click", e => {
      if (!e.target.matches(".tab")) return;
      document.querySelectorAll("#unitsTabs .tab").forEach(t => t.classList.remove("active"));
      e.target.classList.add("active");
      state.unitsTab = e.target.dataset.tab;
      App.Render.units(state.data, state.unitsTab);
    });

    // Filtros Noticias
    document.getElementById("newsFilters").addEventListener("click", e => {
      if (!e.target.matches(".pill")) return;
      document.querySelectorAll("#newsFilters .pill").forEach(p => p.classList.remove("active"));
      e.target.classList.add("active");
      state.newsCategory = e.target.dataset.cat;
      App.Render.news(state.data, state.newsCategory);
    });

    // Filtros y buscador Bomberos
    document.getElementById("searchFirefighter").addEventListener("input", e => {
      state.searchQuery = e.target.value;
      App.Render.firefighters(state.data, state.searchQuery, state.rankFilter);
    });

    document.getElementById("rankFilters").addEventListener("click", e => {
      if (!e.target.matches(".pill")) return;
      document.querySelectorAll("#rankFilters .pill").forEach(p => p.classList.remove("active"));
      e.target.classList.add("active");
      state.rankFilter = e.target.dataset.rank;
      App.Render.firefighters(state.data, state.searchQuery, state.rankFilter);
    });

    // Delegación de clics (Detalles + Admin Editar/Eliminar)
    document.body.addEventListener("click", e => {
      const detailBtn = e.target.closest("[data-detail]");
      if (detailBtn) showDetail(detailBtn.dataset.detail, detailBtn.dataset.id);

      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        const { action, section, id } = actionBtn.dataset;
        if (action === "edit") openEditor(section, id);
        if (action === "delete") deleteItem(section, id);
      }

      const addBtn = e.target.closest(".btn-add-item");
      if (addBtn) openEditor(addBtn.dataset.section);
    });

    // Login / Logout / Exportar
    const openLoginAction = () => {
      if (App.Auth.isAuthenticated()) {
        toast("El Modo Edición ya está activo.");
      } else {
        document.getElementById("loginError").classList.add("hidden");
        openModal("loginModal");
      }
    };
    document.getElementById("btnOpenLogin").addEventListener("click", openLoginAction);
    document.getElementById("btnFooterLogin").addEventListener("click", openLoginAction);

    document.getElementById("loginForm").addEventListener("submit", e => {
      e.preventDefault();
      const key = document.getElementById("accessKeyInput").value;
      const pass = document.getElementById("passwordInput").value;
      if (App.Auth.login(key, pass)) {
        sessionStorage.setItem("bomba_admin_pass", pass);
        closeModal("loginModal");
        e.target.reset();
        renderAll();
        toast("Sesión iniciada. Modo Edición activado.");
      } else {
        document.getElementById("loginError").classList.remove("hidden");
      }
    });

    document.getElementById("btnEditSiteInfo").addEventListener("click", () => openEditor("siteInfo"));
    document.getElementById("btnExportData").addEventListener("click", () => {
      App.Storage.exportDataJs(state.data);
      toast("Archivo data.js descargado. Reemplázalo en tu carpeta js/.");
    });
    document.getElementById("btnResetData").addEventListener("click", async () => {
      if (!confirm("¿Restaurar todos los datos originales de fábrica?")) return;
      state.data = await App.Storage.reset();
      renderAll();
      toast("Datos restaurados.");
    }); 
    document.getElementById("btnLogout").addEventListener("click", () => {
      App.Auth.logout();
      renderAll();
      toast("Sesión de edición cerrada.");
    });

    // Donaciones
    const customInput = document.getElementById("customAmount");
    const submitBtn = document.getElementById("btnDonateSubmit");
    const impactText = document.getElementById("impactText");

    function updateDonationUI(amount) {
      const val = Math.max(1000, Number(amount) || 0);
      submitBtn.textContent = `Confirmar Aporte de $${val.toLocaleString("es-CL")}`;
      if (val < 10000) impactText.textContent = "Colabora con insumos básicos de primeros auxilios y guardia nocturna.";
      else if (val < 30000) impactText.textContent = "Aporta al mantenimiento preventivo de equipos de respiración autónoma (ERA).";
      else impactText.textContent = "Financia equipamiento técnico de rescate vehicular y combustible para B-1 y R-1.";
    }

    document.getElementById("amountGrid").addEventListener("click", e => {
      if (!e.target.matches(".amount-btn")) return;
      document.querySelectorAll(".amount-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      customInput.value = e.target.dataset.amount;
      updateDonationUI(e.target.dataset.amount);
    });

    customInput.addEventListener("input", e => updateDonationUI(e.target.value));

    document.getElementById("btnDonateSubmit").addEventListener("click", () => {
      const name = document.getElementById("donorName").value.trim() || "Amigo de Bomba Aconcagua";
      const val = Number(customInput.value) || 0;
      toast(`¡Gracias, ${name}! Registro simulado por $${val.toLocaleString("es-CL")}.`);
    });

    document.getElementById("btnCopyBank").addEventListener("click", async () => {
      const s = state.data.siteInfo;
      const text = `${s.bankHolder}\nRUT: ${s.bankRut}\n${s.bankName}\n${s.bankAccount}\nCorreo: ${s.bankEmail}`;
      try {
        await navigator.clipboard.writeText(text);
        toast("Datos bancarios copiados al portapapeles.");
      } catch {
        toast("Copia los datos directamente desde la tarjeta bancaria.");
      }
    });
  }

  
  // -- Inicialización --
  document.addEventListener("DOMContentLoaded", async () => {
    state.data = App.Storage.load();
    renderAll();
    bindEvents();
    if (typeof initScrollReveal === "function") {
      initScrollReveal();
    } else {
      document.querySelectorAll(".reveal").forEach(el => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    }
    initEmbers();

    state.data = await App.Storage.loadFromCloud();
    renderAll();
  });
})(window.BombaApp);