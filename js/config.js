// À adapter à ton infra
export const IDENTITY_API_BASE = "http://localhost:5000"; // ton API .NET Identity
export const DEFAULT_RETURN_TO = "http://localhost:8082"; // POC web par défaut

export function getQueryParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

export function safeReturnTo() {
  return getQueryParam("returnTo") || DEFAULT_RETURN_TO;
}
