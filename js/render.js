window.BombaApp = window.BombaApp || {};

(function (App) {
  function esc(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function adminButtons(section, id) {
    if (!App.Auth.isAuthenticated()) return "";
    return `
      <div class="card-admin-actions">
        <button class="icon-action icon-action--edit" data-action="edit" data-section="${section}" data-id="${id}" title="Editar">✏️</button>
        <button class="icon-action icon-action--delete" data-action="delete" data-section="${section}" data-id="${id}" title="Eliminar">🗑️</button>
      </div>
    `;
  }

  function truckSvg(code) {
    return `
      <svg width="160" height="86" viewBox="0 0 180 95" fill="none" aria-hidden="true">
        <rect x="16" y="28" width="98" height="40" rx="6" fill="#C1121F" stroke="#D4AF37" stroke-width="2.5"/>
        <path d="M114 34 H148 L162 50 V68 H114 V34 Z" fill="#8B0000" stroke="#D4AF37" stroke-width="2.5"/>
        <rect x="122" y="40" width="22" height="12" rx="2" fill="#9BD1FF"/>
        <rect x="26" y="38" width="26" height="18" rx="2" fill="#E8C75E" opacity="0.25"/>
        <rect x="58" y="38" width="26" height="18" rx="2" fill="#E8C75E" opacity="0.25"/>
        <rect x="34" y="20" width="70" height="6" rx="3" fill="#D4AF37"/>
        <circle cx="48" cy="70" r="12" fill="#0B192C" stroke="#D4AF37" stroke-width="3"/>
        <circle cx="136" cy="70" r="12" fill="#0B192C" stroke="#D4AF37" stroke-width="3"/>
        <text x="64" y="54" text-anchor="middle" fill="#FFFFFF" font-family="Cinzel, serif" font-weight="700" font-size="14">${esc(code)}</text>
      </svg>
    `;
  }

  function barsSvg(count = 2) {
    const rects = Array.from({ length: Math.min(Math.max(Number(count) || 1, 1), 4) }, (_, i) =>
      `<rect x="${12 + i * 16}" y="8" width="10" height="24" rx="2" fill="#D4AF37"/>`
    ).join("");
    return `<svg width="86" height="40" viewBox="0 0 86 40" aria-hidden="true"><rect width="86" height="40" rx="6" fill="#060F1C" stroke="#D4AF37" stroke-opacity="0.4"/>${rects}</svg>`;
  }

  App.Render = {
    siteInfo(data) {
      document.querySelectorAll("[data-bind]").forEach(el => {
        const key = el.getAttribute("data-bind");
        if (data.siteInfo[key] !== undefined) {
          el.textContent = data.siteInfo[key];
        }
      });
      const statF = document.getElementById("statFirefighters");
      if (statF) statF.textContent = data.firefighters.length;
    },

    units(data, activeTab) {
      const grid = document.getElementById("unitsGrid");
      const list = data.units.filter(u => u.type === activeTab);
      grid.innerHTML = list.map(u => `
        <article class="card">
          ${adminButtons("units", u.id)}
          <div class="card__visual">
            <span class="card__code">${esc(u.code)}</span>
            ${u.image ? `<img src="${esc(u.image)}" alt="${esc(u.name)}">` : truckSvg(u.code)}
          </div>
          <div class="card__body">
            <span class="card__meta">${esc(u.role)} • ${esc(u.year)}</span>
            <h3 class="card__title">${esc(u.name)}</h3>
            <p class="card__text">${esc(u.description)}</p>
            <div class="card__footer">
              <span class="muted">Ficha técnica</span>
              <button class="link-btn" data-detail="units" data-id="${u.id}">Ver detalles →</button>
            </div>
          </div>
        </article>
      `).join("") || `<p class="muted">No hay unidades registradas en esta categoría.</p>`;
    },

    museum(data) {
      document.getElementById("museumTimeline").innerHTML = data.timeline.map(t => `
        <div class="timeline__item">
          <div class="timeline__year">${esc(t.year)}</div>
          <p class="card__text">${esc(t.text)}</p>
        </div>
      `).join("");

      document.getElementById("museumGrid").innerHTML = data.museum.map(m => `
        <article class="card">
          ${adminButtons("museum", m.id)}
          <div class="card__visual">
            <span class="card__code">${esc(m.year)}</span>
            ${m.image ? `<img src="${esc(m.image)}" alt="${esc(m.title)}">` : `<span style="font-size:3rem">🏛️</span>`}
          </div>
          <div class="card__body">
            <span class="card__meta">${esc(m.category)}</span>
            <h3 class="card__title">${esc(m.title)}</h3>
            <p class="card__text">${esc(m.description)}</p>
            <div class="card__footer">
              <span class="muted">Colección Merced 832</span>
              <button class="link-btn" data-detail="museum" data-id="${m.id}">Explorar →</button>
            </div>
          </div>
        </article>
      `).join("");
    },

    news(data, category) {
      const list = category === "Todas" ? data.news : data.news.filter(n => n.category === category);
      document.getElementById("newsGrid").innerHTML = list.map(n => `
        <article class="card">
          ${adminButtons("news", n.id)}
          <div class="card__visual">
            <span class="card__code">${esc(n.category)}</span>
            ${n.image ? `<img src="${esc(n.image)}" alt="${esc(n.title)}">` : `<span style="font-size:2.8rem">📰</span>`}
          </div>
          <div class="card__body">
            <span class="card__meta">${esc(n.date)}</span>
            <h3 class="card__title">${esc(n.title)}</h3>
            <p class="card__text">${esc(n.summary)}</p>
            <div class="card__footer">
              <span class="muted">Comunicado</span>
              <button class="link-btn" data-detail="news" data-id="${n.id}">Leer nota →</button>
            </div>
          </div>
        </article>
      `).join("") || `<p class="muted">No hay noticias en esta categoría.</p>`;
    },
    officers(data) {
      document.getElementById("officersGrid").innerHTML = data.officers.map(o => {
        const initials = o.name.split(" ").slice(0, 2).map(w => w[0] || "").join("").toUpperCase();
        return `
          <article class="card officer-card">
            ${adminButtons("officers", o.id)}
            <div class="officer-card__photo">
              ${o.image
                ? `<img src="${esc(o.image)}" alt="${esc(o.role)} - ${esc(o.name)}">`
                : `<div class="officer-card__fallback">${esc(initials || "BA")}</div>`
              }
              <span class="card__code">${esc(o.area)}</span>
            </div>
            <div class="card__body">
              <span class="card__meta">${esc(o.since)}</span>
              <h3 class="card__title">${esc(o.role)}</h3>
              <p class="card__text"><strong>${esc(o.name)}</strong></p>
            </div>
          </article>
        `;
      }).join("");
    },



    firefighters(data, query, rank) {
      const q = query.trim().toLowerCase();
      const list = data.firefighters.filter(f => {
        const matchRank = rank === "Todos" || f.rank === rank;
        const matchText = !q || `${f.name} ${f.specialty} ${f.regNumber}`.toLowerCase().includes(q);
        return matchRank && matchText;
      });

      document.getElementById("firefightersGrid").innerHTML = list.map(f => {
        const initials = f.name.split(" ").slice(0, 2).map(w => w[0] || "").join("").toUpperCase();
        return `
          <article class="card firefighter-card">
            ${adminButtons("firefighters", f.id)}
            <div class="avatar-badge">${esc(initials || "BA")}</div>
            <span class="card__meta">${esc(f.rank)}</span>
            <h3 class="card__title">${esc(f.name)}</h3>
            <p class="card__text">${esc(f.specialty)}</p>
            <span class="muted">${esc(f.regNumber)}</span>
          </article>
        `;
      }).join("") || `<p class="muted">No se encontraron voluntarios con ese filtro.</p>`;
    }
  };
})(window.BombaApp);