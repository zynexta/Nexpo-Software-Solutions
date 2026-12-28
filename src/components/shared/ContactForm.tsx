"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getSortedServices } from "@/data/services";
import { buildWhatsAppUrl, formatEnquiryWhatsAppMessage } from "@/lib/whatsapp";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface ContactFormProps {
  locale: Locale;
  defaultServiceSlug?: string;
  compact?: boolean;
}

export function ContactForm({
  locale,
  defaultServiceSlug,
  compact = false,
}: ContactFormProps) {
  const t = getDictionary(locale);
  const services = getSortedServices();

  const defaultServiceTitle = defaultServiceSlug
    ? services.find((s) => s.slug === defaultServiceSlug)?.title[locale] || ""
    : "";

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(defaultServiceTitle);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = t.contactForm.errors.fullNameRequired;
    }
    if (!phone.trim()) {
      nextErrors.phone = t.contactForm.errors.phoneRequired;
    }
    if (!service.trim()) {
      nextErrors.service = t.contactForm.errors.serviceRequired;
    }
    if (!message.trim()) {
      nextErrors.message = t.contactForm.errors.messageRequired;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    const preparedMessage = formatEnquiryWhatsAppMessage(
      {
        fullName: fullName.trim(),
        companyName: companyName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        service,
        message: message.trim(),
      },
      locale
    );

    const whatsappUrl = buildWhatsAppUrl(preparedMessage);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Reset form fields after opening WhatsApp
    setFullName("");
    setCompanyName("");
    setPhone("");
    setEmail("");
    setService(defaultServiceTitle);
    setMessage("");
    setErrors({});
  }

  const inputBase =
    "w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-slate-400 transition-colors focus:border-[#112E4B] focus:outline-none focus:ring-2 focus:ring-[#112E4B]/10";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border border-[#E5E7EB] bg-white shadow-sm ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? "gap-4" : "gap-5"}`}>
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-semibold text-[#112E4B]"
          >
            {t.contactForm.fullName} <span className="text-[#DB192E]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={t.contactForm.fullNamePlaceholder}
            className={inputBase}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-[#DB192E]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="mb-1.5 block text-sm font-semibold text-[#112E4B]"
          >
            {t.contactForm.companyName}{" "}
            <span className="text-xs font-normal text-[#64748B]">
              {t.contactForm.companyNameOptional}
            </span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder={t.contactForm.companyNamePlaceholder}
            className={inputBase}
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-sm font-semibold text-[#112E4B]"
          >
            {t.contactForm.phone} <span className="text-[#DB192E]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            dir="ltr"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.contactForm.phonePlaceholder}
            className={`${inputBase} text-start`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-[#DB192E]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-semibold text-[#112E4B]"
          >
            {t.contactForm.email}{" "}
            <span className="text-xs font-normal text-[#64748B]">
              {t.contactForm.emailOptional}
            </span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.contactForm.emailPlaceholder}
            className={`${inputBase} text-start`}
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="service"
          className="mb-1.5 block text-sm font-semibold text-[#112E4B]"
        >
          {t.contactForm.service} <span className="text-[#DB192E]">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={inputBase}
        >
          <option value="">{t.contactForm.selectService}</option>
          {services.map((item) => (
            <option key={item.id} value={item.title[locale]}>
              {item.title[locale]}
            </option>
          ))}
          <option value={t.contactForm.generalEnquiry}>
            {t.contactForm.generalEnquiry}
          </option>
        </select>
        {errors.service && (
          <p className="mt-1.5 text-xs font-medium text-[#DB192E]">
            {errors.service}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-semibold text-[#112E4B]"
        >
          {t.contactForm.message} <span className="text-[#DB192E]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.contactForm.messagePlaceholder}
          className={inputBase}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-[#DB192E]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <Button type="submit" variant="primary" size="lg" className="w-full">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>{t.contactForm.submit}</span>
          <Send className="h-4 w-4 opacity-80" aria-hidden="true" />
        </Button>
        <p className="text-center text-xs text-[#64748B]">
          {t.contactForm.helperNote}
        </p>
      </div>
    </form>
  );
}
