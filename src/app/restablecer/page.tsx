"use client";

import NewPasswordForm from "@/components/auth/NewPasswordForm";
import LogoIcon from "@/components/ui/LogoIcon";

// Landing page of the password-recovery email. /auth/callback has already
// exchanged the link for a session, so updateUser() can set the new password.
// Without a session the middleware sends the user back to /login.
export default function RestablecerPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-6">
      <div className="w-full max-w-sm">
        <div className="mb-10 flex flex-col items-center text-center">
          <LogoIcon size={72} className="text-primary" />
          <h1 className="mt-5 text-2xl font-black tracking-tight text-on-surface">
            Nueva contraseña
          </h1>
          <p className="mt-1.5 text-sm text-on-surface-variant">
            Elige la contraseña con la que entrarás a partir de ahora.
          </p>
        </div>

        <NewPasswordForm
          submitLabel="Guardar y entrar"
          // Full page load, as after login.
          onDone={() => window.location.replace("/panel")}
        />
      </div>
    </main>
  );
}
