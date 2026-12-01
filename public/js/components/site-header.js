/* Componente <site-header> — barra de navegación principal. */

(function () {
  "use strict";

  var base =
    typeof window !== "undefined" &&
    window.location.pathname.indexOf("privacidad") !== -1
      ? "index.html"
      : typeof window !== "undefined" &&
          (window.location.pathname.indexOf("/blog/") !== -1 || window.location.pathname.indexOf("/como-trabajo/") !== -1)
        ? "/index.html"
        : "";

  /* Al abrir el archivo directamente (file://) las rutas que empiezan con "/" no existen: el logo usa una ruta relativa. */
  var assetBase = typeof window !== "undefined" && window.location.protocol === "file:" ? "" : "/";

  var isBlog = typeof window !== "undefined" && window.location.pathname.indexOf("/blog/") !== -1;
  var isCometrabajo = typeof window !== "undefined" && window.location.pathname.indexOf("/como-trabajo/") !== -1;

  var TEMPLATE = `
    <header class="site-header">
      <nav class="navbar" aria-label="Navegación principal">
        <a class="navbar__brand" href="${base}#inicio"><img class="navbar__logo navbar__logo--light" src="${assetBase}assets/img/logo-rodolfo-freelance.svg" alt="Rodolfo-Freelance" width="716" height="144"><img class="navbar__logo navbar__logo--dark" src="${assetBase}assets/img/logo-rodolfo-freelance-negativo.svg" alt="Rodolfo-Freelance" width="716" height="144"></a>

        <ul class="navbar__menu" id="menu">
          <li><a class="navbar__link${isBlog || isCometrabajo ? "" : " is-active"}" href="${base}#inicio">Inicio</a></li>
          <li><a class="navbar__link" href="${base}#acerca">Acerca de mí</a></li>
          <li class="navbar__item navbar__item--has-sub"><button class="navbar__sub-trigger" type="button" aria-expanded="false" aria-controls="servicios-sub">Servicios</button><ul class="navbar__sub" id="servicios-sub"><li><a class="navbar__sub-link" href="${base}#desarrollo">Desarrollo</a></li><li><a class="navbar__sub-link" href="${base}#marketing">Marketing</a></li></ul></li>
          <li><a class="navbar__link${isBlog ? " is-active" : ""}" href="/blog/">Blog</a></li>
          <li><a class="navbar__link navbar__link--cta" href="${base}#contacto">Contáctame</a></li>
        </ul>

        <div class="navbar__actions">
          <button class="theme-toggle" type="button" aria-label="Activar modo oscuro" aria-pressed="false">
            <svg class="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <svg class="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          </button>

          <button class="navbar__toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú">
            <span class="navbar__toggle-bar"></span>
            <span class="navbar__toggle-bar"></span>
            <span class="navbar__toggle-bar"></span>
          </button>
        </div>
      </nav>
    </header>
  `;

  window.RFKIT.define("site-header", function (host) {
    host.replaceChildren(window.RFKIT.fragment(TEMPLATE));
    /* «Servicios» solo despliega sus opciones: no navega. */
    host.addEventListener("click", function (event) {
      var trigger = event.target.closest ? event.target.closest(".navbar__sub-trigger") : null;
      var subLink = event.target.closest ? event.target.closest(".navbar__sub-link") : null;
      if (subLink) {
        var parent = subLink.closest(".navbar__item--has-sub");
        if (parent) {
          parent.classList.remove("is-open");
          var t = parent.querySelector(".navbar__sub-trigger");
          if (t) t.setAttribute("aria-expanded", "false");
        }
        return;
      }
      if (!trigger) return;
      var item = trigger.parentElement;
      var open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    });
  });
})();
