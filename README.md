# Sitio Web Institucional — Primera Compañía de Bomberos de San Felipe "Bomba Aconcagua"

Sitio web institucional responsivo desarrollado para la **Primera Compañía de Bomberos de San Felipe "Bomba Aconcagua"** (*"Abnegación y Constancia"*), fundada el **11 de marzo de 1883** y ubicada en **Merced 832, San Felipe**.

El proyecto está construido con **HTML5, CSS3 y JavaScript modular (Vanilla JS)**, sin dependencias de frameworks externos, e incluye un **Modo Edición** protegido por clave de acceso y contraseña para actualizar contenidos directamente desde el navegador.

---

## Características principales

- **Identidad Institucional:** Escudo heráldico en SVG, paleta cromática oficial (rojo carmesí, azul marino y dorado), tipografías *Cinzel* e *Inter*, y botón de acceso rápido a **Emergencias 132**.
- **Animaciones y Experiencia de Usuario:** Partículas de brasas en Canvas en el *Hero*, barra de progreso de lectura, contadores numéricos, animaciones *Scroll Reveal* y notificaciones tipo *Toast*.
- **Unidades y Material Mayor:** Pestañas para **Unidades Activas (B-1, R-1, C-1)** y **Carros Reliquias**, con fichas técnicas en modal.
- **Museo Histórico 1883:** Línea de tiempo institucional y catálogo de piezas patrimoniales con visor de detalle.
- **Noticias y Comunicados:** Filtrado dinámico por categorías (*Emergencias, Institucional, Comunidad*) y lectura completa en modal.
- **Oficialidad y Cuerpo de Bomberos:** Jinetas de mando en SVG para la Oficialidad y directorio de voluntarios con buscador en tiempo real y filtro por escalafón (*Honorario, Activo, Aspirante*).
- **Sección de Donaciones:** Simulador de aporte en pesos chilenos (CLP) con indicador de impacto estimado y tarjeta de transferencia bancaria con botón de copiado rápido.
- **Panel de Edición Integrado:** Permite agregar, editar y eliminar registros de todas las secciones, modificar datos institucionales/bancarios y exportar un archivo `data.js` actualizado.

---

## Estructura de carpetas

```text
bomba-aconcagua/
├── index.html          # Estructura principal y modales
├── README.md           # Documentación del proyecto
├── css/
│   ├── variables.css   # Paleta de colores, tipografías y tokens de diseño
│   ├── styles.css      # Estilos generales y diseño responsivo
│   └── animations.css  # Animaciones, barra admin y notificaciones Toast
├── js/
│   ├── data.js         # Datos iniciales del sitio (unidades, museo, noticias, etc.)
│   ├── storage.js      # Persistencia en localStorage y exportación de data.js
│   ├── auth.js         # Validación de clave de acceso, contraseña y sesión
│   ├── render.js       # Renderizado dinámico de secciones y tarjetas
│   └── app.js          # Controlador principal, eventos, modales y Canvas
└── assets/
    └── img/            # Carpeta destinada a fotografías reales (.jpg, .webp, .png)