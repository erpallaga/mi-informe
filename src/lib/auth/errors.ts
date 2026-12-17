// Supabase auth errors come in English; translate the ones users actually hit.
export function translateAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "Correo o contraseña incorrectos.";
  if (m.includes("email not confirmed")) return "Confirma tu correo antes de iniciar sesión.";
  if (m.includes("already registered")) return "Ya existe una cuenta con este correo.";
  if (m.includes("password should be at least")) return "La contraseña es demasiado corta.";
  if (m.includes("should be different from the old password"))
    return "La nueva contraseña debe ser distinta de la anterior.";
  if (m.includes("reauthentication") || m.includes("reauthenticate"))
    return "Por seguridad, cierra sesión y vuelve a entrar antes de cambiar la contraseña.";
  if (m.includes("auth session missing"))
    return "La sesión ha caducado. Pide un nuevo enlace de recuperación.";
  if (m.includes("rate limit") || m.includes("too many") || m.includes("security purposes"))
    return "Demasiados intentos. Espera unos minutos.";
  return message;
}

/**
 * Same-origin path to continue to after /auth/callback, or the panel.
 * Rejects absolute and protocol-relative URLs ("//evil.com") so the
 * callback can't be used as an open redirect.
 */
export function safeNextPath(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
    return "/panel";
  }
  return next;
}

/** Path the password-recovery email lands on, after /auth/callback. */
export const RESET_PASSWORD_PATH = "/restablecer";
