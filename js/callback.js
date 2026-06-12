import { safeReturnTo } from "./config.js";

const url = new URL(window.location.href);
const token = url.searchParams.get("token");

const returnTo = safeReturnTo();

if (!token) {
  document.body.innerHTML = `
    <div class="card center">
      <h1>Erreur</h1>
      <p>Token manquant dans l'URL.</p>
    </div>
  `;
} else {
  // Web : on renvoie le token dans l'URL (ou fragment)
  const target = new URL(returnTo);

  // Variante 1 : query string
  target.searchParams.set("token", token);

  // Variante 2 (souvent mieux) : fragment
  // target.hash = `token=${encodeURIComponent(token)}`;

  window.location.href = target.toString();
}
