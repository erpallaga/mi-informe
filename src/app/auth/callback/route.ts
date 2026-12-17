import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { EmailOtpType } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";
import { cookies } from "next/headers";
import { RESET_PASSWORD_PATH, safeNextPath } from "@/lib/auth/errors";

// Landing route of every auth email (signup confirmation, password recovery).
// Two link formats are accepted:
// - ?code=…              PKCE (default templates). Needs the code verifier cookie
//                        set by the browser that asked for the email.
// - ?token_hash=…&type=… Templates customised to use {{ .TokenHash }}. Works in any
//                        browser (e.g. a link opened in Safari after asking from the
//                        home-screen app, which has its own cookie jar).
// ?next=/path picks where to continue (same-origin only).
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = type === "recovery" ? RESET_PASSWORD_PATH : safeNextPath(searchParams.get("next"));

  if (code || (tokenHash && type)) {
    const cookieStore = await cookies();
    const supabase = createServerClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          },
        },
      }
    );

    const { error } = code
      ? await supabase.auth.exchangeCodeForSession(code)
      : await supabase.auth.verifyOtp({ type: type!, token_hash: tokenHash! });
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  const reason = next === RESET_PASSWORD_PATH ? "reset" : "auth";
  return NextResponse.redirect(`${origin}/login?error=${reason}`);
}
