import "server-only";
import { Resend } from "resend";
import { buildEmailHtml } from "./buildEmailHtml.js";
import { buildEmailText } from "./buildEmailText.js";

function sanitizeProviderMessage(value) {
  return String(value || "provider error")
    .replace(/re_[A-Za-z0-9_-]+/g, "[redacted-key]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted-email]")
    .slice(0, 300);
}

function safeFieldName(error) {
  const field = error?.field || error?.parameter || error?.param || error?.errors?.[0]?.field;
  return typeof field === "string" && /^[A-Za-z0-9_.[\]-]+$/.test(field) ? field : null;
}

function logProviderRejection(error, data) {
  console.error("Resend rejected roadmap email:", {
    type: error?.name || "provider_error",
    status: error?.statusCode ?? error?.status ?? null,
    message: sanitizeProviderMessage(error?.message),
    field: safeFieldName(error),
    emailIdReturned: Boolean(data?.id),
  });
}

export async function sendRoadmapEmail(payload) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) return { ok: false, code: "email_not_configured" };

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: payload.to,
      subject: payload.subject,
      html: buildEmailHtml(payload),
      text: buildEmailText(payload),
    });
    if (error) {
      logProviderRejection(error, data);
      return { ok: false, code: "email_rejected" };
    }
    return { ok: true, id: data?.id ?? null };
  } catch (error) {
    console.error("Roadmap email delivery failed:", error?.name || "provider_exception");
    return { ok: false, code: "email_failed" };
  }
}
