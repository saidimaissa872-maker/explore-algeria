"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { useLanguage } from "@/components/providers/AppProviders";
import { isEmailValid } from "@/lib/utils";

type Fields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const initialFields: Fields = {
  name: "",
  email: "",
  subject: "general",
  message: ""
};

export default function ContactContent() {
  const { t, lang } = useLanguage();
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");

  const update = (key: keyof Fields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status === "success" || status === "error") setStatus("idle");
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (fields.name.trim().length < 2) next.name = t.contact.requiredField;
    if (!isEmailValid(fields.email)) next.email = t.contact.invalidEmail;
    if (!fields.subject) next.subject = t.contact.requiredField;
    if (fields.message.trim().length < 20) next.message = t.contact.tooShort;
    return next;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setServerMessage(t.contact.error);
      return;
    }

    setStatus("sending");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields)
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerMessage(data.message ?? t.contact.error);
        return;
      }

      setStatus("success");
      setServerMessage(data.message ?? t.contact.success);
      setFields(initialFields);
    } catch {
      setStatus("error");
      setServerMessage(t.contact.error);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="card p-6 sm:p-9">
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="label">
                {t.contact.name}{" "}
                <span className="text-gold-600">*</span>
              </label>
              <input
                id="contact-name"
                value={fields.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="input"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "error-name" : undefined}
                autoComplete="name"
              />
              {errors.name ? (
                <p id="error-name" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-email" className="label">
                {t.contact.email} <span className="text-gold-600">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                value={fields.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder={t.contact.emailPlaceholder}
                className="input"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "error-email" : undefined}
                autoComplete="email"
              />
              {errors.email ? (
                <p id="error-email" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="label">
              {t.contact.subject} <span className="text-gold-600">*</span>
            </label>
            <div className="relative">
              <select
                id="contact-subject"
                value={fields.subject}
                onChange={(event) => update("subject", event.target.value)}
                className="select"
                aria-invalid={Boolean(errors.subject)}
              >
                <option value="general">{t.contact.subjectOptions.general}</option>
                <option value="suggestion">
                  {t.contact.subjectOptions.suggestion}
                </option>
                <option value="content">{t.contact.subjectOptions.content}</option>
                <option value="partnership">
                  {t.contact.subjectOptions.partnership}
                </option>
              </select>
              <Icon
                name="chevron-down"
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest/50"
              />
            </div>
            {errors.subject ? (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.subject}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-message" className="label">
              {t.contact.message} <span className="text-gold-600">*</span>
            </label>
            <textarea
              id="contact-message"
              value={fields.message}
              onChange={(event) => update("message", event.target.value)}
              placeholder={t.contact.messagePlaceholder}
              rows={6}
              className="input resize-y"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "error-message" : undefined}
            />
            <div className="mt-1.5 flex items-center justify-between gap-3">
              {errors.message ? (
                <p id="error-message" className="text-xs font-medium text-red-600">
                  {errors.message}
                </p>
              ) : (
                <span />
              )}
              <span className="text-xs text-muted">
                {fields.message.trim().length}/2000
              </span>
            </div>
          </div>

          {status === "success" ? (
            <div
              role="status"
              className="flex items-start gap-3 rounded-2xl border border-forest/20 bg-forest/5 p-4 text-sm text-forest"
            >
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-beige-light">
                <Icon name="check" size={14} />
              </span>
              <p>{serverMessage || t.contact.success}</p>
            </div>
          ) : null}

          {status === "error" && serverMessage ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-500 text-white">
                <Icon name="info" size={14} />
              </span>
              <p>{serverMessage}</p>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary"
            >
              <Icon name="send" size={17} />
              {status === "sending" ? t.contact.sending : t.contact.send}
            </button>
            <p className="text-xs text-muted">{t.contact.formNote}</p>
          </div>
        </form>
      </div>

      <aside className="space-y-6">
        <div className="card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-forest">
            <Icon name="mail" size={20} className="text-gold-600" />
            {t.contact.infoTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t.contact.infoNote}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-forest/85">
            <li className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-beige text-forest">
                <Icon name="globe" size={17} />
              </span>
              {lang === "fr" ? "Français · English" : "English · Français"}
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-beige text-forest">
                <Icon name="shield" size={17} />
              </span>
              {lang === "fr" ? "Données validées côté serveur" : "Server-side validated data"}
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-beige text-forest">
                <Icon name="info" size={17} />
              </span>
              {lang === "fr" ? "Aucun e-mail réellement envoyé" : "No email is actually sent"}
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-forest p-6 text-beige-light">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-200">
            {lang === "fr" ? "Configuration requise" : "Configuration required"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-beige/80">
            {lang === "fr"
              ? "Pour un envoi réel, configurez un fournisseur d'e-mail (ex. Resend, SMTP) dans app/api/contact/route.ts et renseignez les variables d'environnement. Tant que ce n'est pas fait, aucun message n'est envoyé."
              : "For real delivery, configure an email provider (e.g. Resend, SMTP) in app/api/contact/route.ts and set the environment variables. Until then, no message is sent."}
          </p>
        </div>
      </aside>
    </div>
  );
}
