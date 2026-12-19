"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getWhatsAppUrl, type Locale } from "@/lib/site-config";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const typeKeys = ["store", "lounge", "bot", "app", "academy", "other"] as const;

type FormState = { name: string; business: string; type: string; message: string };

export default function StartProjectSection() {
  const t = useTranslations("form");
  const locale = useLocale() as Locale;

  const [form, setForm] = useState<FormState>({ name: "", business: "", type: "", message: "" });
  const [error, setError] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    setError(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError(true);
      return;
    }

    const lines = [
      t("greeting"),
      `${t("lineName")}: ${form.name.trim()}`,
      form.business.trim() && `${t("lineBusiness")}: ${form.business.trim()}`,
      form.type && `${t("lineType")}: ${t(`types.${form.type}`)}`,
      `${t("lineMessage")}: ${form.message.trim()}`,
    ].filter(Boolean);

    const url = getWhatsAppUrl(locale, lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  const labelClass = "mb-2 block font-bold";

  return (
    <section id="start" className="on-paper section">
      <div className="wrap grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h2">{t("title")}</h2>
          <p className="lead mt-6">{t("description")}</p>
        </div>

        <div className="lg:col-span-7">
          {sentUrl ? (
            <div role="status" className="border border-rule bg-raised p-6 sm:p-8">
              <h3 className="h3">{t("sentTitle")}</h3>
              <p className="body mt-3">{t("sentBody")}</p>
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-6">
                <WhatsAppIcon className="h-5 w-5" />
                {t("openAgain")}
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="f-name" className={labelClass}>
                  {t("name")}
                </label>
                <input
                  id="f-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t("namePlaceholder")}
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="f-business" className={labelClass}>
                  {t("business")}
                </label>
                <input
                  id="f-business"
                  name="business"
                  type="text"
                  autoComplete="organization"
                  value={form.business}
                  onChange={handleChange}
                  placeholder={t("businessPlaceholder")}
                  className="field"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="f-type" className={labelClass}>
                  {t("type")}
                </label>
                <select
                  id="f-type"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="field"
                >
                  <option value="">{t("typePlaceholder")}</option>
                  {typeKeys.map((key) => (
                    <option key={key} value={key}>
                      {t(`types.${key}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="f-message" className={labelClass}>
                  {t("message")}
                </label>
                <textarea
                  id="f-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t("messagePlaceholder")}
                  className="field resize-y"
                />
              </div>

              <div className="sm:col-span-2">
                {error && (
                  <p role="alert" className="mb-4 font-bold text-accent">
                    {t("required")}
                  </p>
                )}
                <button type="submit" className="btn btn-solid w-full sm:w-auto">
                  <WhatsAppIcon className="h-5 w-5" />
                  {t("submit")}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
