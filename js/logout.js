import { IDENTITY_API_BASE, safeReturnTo } from "./config.js";

(async () => {
  const returnTo = safeReturnTo();

  try {
    await fetch(`${IDENTITY_API_BASE}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
  } catch (err) {
    console.warn("Erreur logout API (ignorée):", err);
  }

  window.location.href = returnTo;
})();
