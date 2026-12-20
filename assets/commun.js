/* Outils partagés : échappement, thème, navigation et pied de page. */
(() => {
  const P = window.PROFIL;
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  window.esc = esc;

  const racine = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) racine.dataset.theme = t; } catch {}

  const pages = [["index.html", "Accueil"], ["normal.html", "Portfolio"], ["dashboard.html", "Dashboard"], ["book.html", "Livre"], ["terminal.html", "Terminal"]];
  const ici = location.pathname.split("/").pop() || "index.html";

  const barre = document.querySelector(".barre");
  if (barre) {
    barre.innerHTML = `<div class="large"><a class="marque" href="index.html" aria-label="Accueil">Aristide <span>TCHETCHE</span></a>
      <nav aria-label="Pages">${pages.slice(1).map(([u, n]) => `<a href="${u}"${u === ici ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
      <button class="theme" aria-label="Changer entre thème clair et thème sombre"></button></div>`;
    barre.querySelector(".theme").onclick = () => {
      const sombre = racine.dataset.theme ? racine.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
      racine.dataset.theme = sombre ? "light" : "dark";
      try { localStorage.setItem("theme", racine.dataset.theme); } catch {}
    };
  }
  const pied = document.querySelector(".pied");
  if (pied) pied.innerHTML = `<div class="large"><span>© 2026 ${esc(P.nom)}, ${esc(P.ville)}</span><span><a href="${P.linkedin}">LinkedIn</a><a href="${P.github}">GitHub</a><a href="mailto:${P.email}">E-mail</a></span></div>`;
})();
