# Mi Informe

App de seguimiento de actividad de predicación para Testigos de Jehová. Registra horas, cursos bíblicos y progreso hacia objetivos mensuales y anuales.

## Stack

- **Next.js 14** App Router + TypeScript
- **Tailwind CSS** (design system propio, 0px border-radius, glassmorphism)
- **Supabase** — auth (email + contraseña) + PostgreSQL
- **Vercel** — deploy

## Funcionalidades

- Panel de progreso con objetivo mensual y anual (año de servicio sept–ago)
- Registro de actividad: predicación, cursos bíblicos, categorías personalizadas
- Historial mensual con detalle por día
- Calendario visual mensual
- Sección de eventos y planificador
- Importación de backups desde Ministry Assistant (`.mhbackup`)
- Ajustes: objetivo de horas, gestión de categorías, importar datos, cambiar contraseña
- Recuperación de contraseña por correo (login → «¿Olvidaste tu contraseña?» → `/restablecer`)

## Desarrollo local

```bash
npm install
npm run dev
```

Requiere variables de entorno en `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Tests

```bash
npm test          # modo watch
npm run test:run  # una sola pasada
npm run test:coverage
```

Cubren la lógica de negocio crítica en `src/lib/utils/`:

- **`calculations`** — `fmtHours`, `parseHHMM`, `sumOtrosHours`, `monthlyAnnualContribution`, `aggregateAnnualCapped` y helpers de objetivo
- **`dates`** — `getServiceYear` (año de servicio sept–ago), `formatMonthShort`, `getMonthName`

## CI

GitHub Actions (`.github/workflows/ci.yml`) ejecuta en cada PR y push a `master`:
lint, typecheck, tests (con `TZ=Europe/Madrid`) y build.

## Autenticación (Supabase)

Todos los correos de auth (confirmación de alta, recuperación de contraseña) aterrizan en
`/auth/callback`, que acepta `?code=` (PKCE, plantillas por defecto) o `?token_hash=&type=`.

En **Authentication → URL Configuration**:

- **Site URL**: el dominio de producción.
- **Redirect URLs**: añadir `https://<dominio>/**` (y `http://localhost:3000/**` para desarrollo).
  Sin esto, Supabase ignora el `redirectTo` (lleva `?next=…`) y el enlace acaba en la Site URL
  sin canjear el código.

Opcional, para que el enlace de recuperación funcione aunque se abra en otro navegador
(p. ej. pedido desde la app de pantalla de inicio de iOS y abierto en Safari):
en **Authentication → Emails → Reset Password**, cambiar el enlace por
`{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=recovery`.

## Base de datos

Migraciones en `supabase/migrations/`; cómo aplicarlas en `supabase/README.md`.

## Build

```bash
npm run build
```

El build es estricto: falla con variables no usadas o errores de tipos TypeScript.
