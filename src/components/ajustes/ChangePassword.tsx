"use client";

import { useState } from "react";
import NewPasswordForm from "@/components/auth/NewPasswordForm";

export default function ChangePassword() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">
        Cuenta
      </p>

      {open ? (
        <div className="flex flex-col gap-3">
          <NewPasswordForm
            submitLabel="Guardar contraseña"
            onDone={() => {
              setOpen(false);
              setDone(true);
            }}
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-full py-3 text-xs font-semibold uppercase tracking-widest bg-surface-container-low text-on-surface-variant"
          >
            Cancelar
          </button>
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={() => {
              setOpen(true);
              setDone(false);
            }}
            className="w-full py-4 text-sm font-medium bg-surface-container-low text-on-surface transition-colors ease-out active:bg-surface-container-lowest"
          >
            Cambiar contraseña
          </button>
          {done && (
            <p className="text-xs text-on-surface-variant">Contraseña actualizada.</p>
          )}
        </>
      )}
    </div>
  );
}
