import { IDENTITY_API_BASE, safeReturnTo } from "./config.js";

const form = document.getElementById("login-form");
const errorEl = document.getElementById("error");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    const res = await fetch(`${IDENTITY_API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(txt || "Erreur de connexion");
    }

    const data = await res.json();

    // IMPORTANT : ton API renvoie "token"
    const token = data.token;

    if (!token) {
      throw new Error("Token manquant dans la réponse API");
    }

    const returnTo = safeReturnTo();

    const callbackUrl = new URL("./callback.html", window.location.origin);
    callbackUrl.searchParams.set("token", token);
    callbackUrl.searchParams.set("returnTo", returnTo);

    window.location.href = callbackUrl.toString();
  } catch (err) {
    console.error(err);
    errorEl.textContent = err.message || "Erreur inconnue";
  }
});
