"use client";

import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId } from "react";

const FIELD =
  "w-full rounded-lg border border-zinc-500 bg-zinc-900 px-4 py-3 text-zinc-100 transition-colors placeholder:text-zinc-400 hover:border-zinc-400";

/** Composes a mailto: link; a static site has no backend to deliver the message itself. */
export default function ContactForm({ email }: { readonly email: string }) {
  const t = useTranslations("contact.form");
  const id = useId();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const body = t("body", { name: field("name"), email: field("email"), message: field("message") });
    const params = new URLSearchParams({ subject: field("subject"), body });
    // URLSearchParams encodes spaces as "+", which mail clients show literally.
    window.location.href = `mailto:${email}?${params.toString().replace(/\+/g, "%20")}`;
  };

  const label = "mb-1.5 block text-sm font-medium text-zinc-300";

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-lg space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            {t("name")}
          </label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" required className={FIELD} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            {t("email")}
          </label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required className={FIELD} />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-subject`} className={label}>
          {t("subject")}
        </label>
        <input id={`${id}-subject`} name="subject" type="text" required className={FIELD} />
      </div>
      <div>
        <label htmlFor={`${id}-message`} className={label}>
          {t("message")}
        </label>
        <textarea id={`${id}-message`} name="message" rows={5} required className={`${FIELD} resize-y`} />
      </div>
      <div className="flex flex-col items-center gap-3 pt-2">
        <button
          type="submit"
          aria-describedby={`${id}-hint`}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-teal-400 px-6 font-semibold text-zinc-950 transition-colors hover:bg-teal-300"
        >
          <Send aria-hidden="true" size={18} />
          {t("send")}
        </button>
        <p id={`${id}-hint`} className="text-sm text-zinc-400">
          {t("hint")}
        </p>
      </div>
    </form>
  );
}
