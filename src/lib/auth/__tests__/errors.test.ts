import { safeNextPath, translateAuthError } from "../errors";

describe("safeNextPath", () => {
  it("keeps same-origin paths", () => {
    expect(safeNextPath("/restablecer")).toBe("/restablecer");
    expect(safeNextPath("/historial?y=2026")).toBe("/historial?y=2026");
  });

  it("falls back to /panel for missing or foreign targets", () => {
    expect(safeNextPath(null)).toBe("/panel");
    expect(safeNextPath(undefined)).toBe("/panel");
    expect(safeNextPath("")).toBe("/panel");
    expect(safeNextPath("https://evil.com")).toBe("/panel");
    expect(safeNextPath("//evil.com")).toBe("/panel");
    expect(safeNextPath("/\\evil.com")).toBe("/panel");
    expect(safeNextPath("restablecer")).toBe("/panel");
  });
});

describe("translateAuthError", () => {
  it("translates known Supabase messages", () => {
    expect(translateAuthError("Invalid login credentials")).toBe("Correo o contraseña incorrectos.");
    expect(
      translateAuthError("New password should be different from the old password.")
    ).toBe("La nueva contraseña debe ser distinta de la anterior.");
    expect(translateAuthError("Auth session missing!")).toMatch(/sesión ha caducado/);
    expect(
      translateAuthError("For security purposes, you can only request this after 37 seconds.")
    ).toBe("Demasiados intentos. Espera unos minutos.");
  });

  it("passes unknown messages through", () => {
    expect(translateAuthError("Something else")).toBe("Something else");
  });
});
