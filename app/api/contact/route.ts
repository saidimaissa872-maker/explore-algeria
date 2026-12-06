import { NextResponse } from "next/server";
import { isEmailValid } from "@/lib/utils";

const ALLOWED_SUBJECTS = new Set([
  "general",
  "suggestion",
  "content",
  "partnership"
]);

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête invalide." },
      { status: 400 }
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json(
      { ok: false, message: "Requête invalide." },
      { status: 400 }
    );
  }

  const data = payload as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const subject = typeof data.subject === "string" ? data.subject : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 80) {
    errors.name = "Le nom doit contenir entre 2 et 80 caractères.";
  }
  if (!isEmailValid(email) || email.length > 160) {
    errors.email = "Adresse e-mail invalide.";
  }
  if (!ALLOWED_SUBJECTS.has(subject)) {
    errors.subject = "Sujet invalide.";
  }
  if (message.length < 20 || message.length > 2000) {
    errors.message = "Le message doit contenir entre 20 et 2000 caractères.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Certains champs sont invalides.", errors },
      { status: 422 }
    );
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Trop de requêtes. Veuillez patienter une minute avant de réessayer."
      },
      { status: 429 }
    );
  }

  // Intentionally no email delivery here. This is a demo form.
  // To enable real delivery, integrate a provider (Resend, SMTP, etc.)
  // and never expose credentials to the client.
  return NextResponse.json({
    ok: true,
    delivery: "not-configured",
    receivedAt: new Date().toISOString(),
    message:
      "Votre message a été validé et enregistré localement. Aucun service d'envoi d'e-mails n'est configuré : aucun e-mail réel n'a été envoyé."
  });
}
