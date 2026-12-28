import { COMPANY_INFO } from "@/data/company";
import type { Locale } from "@/types/service";

export function buildWhatsAppUrl(message: string): string {
  return `${COMPANY_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface EnquiryPayload {
  fullName: string;
  companyName?: string;
  phone: string;
  email?: string;
  service: string;
  message: string;
}

export function formatEnquiryWhatsAppMessage(
  payload: EnquiryPayload,
  locale: Locale
): string {
  if (locale === "ar") {
    return [
      "مرحباً نيكسبرو،",
      "",
      "أود الاستفسار عن خدماتكم.",
      "",
      `الاسم: ${payload.fullName}`,
      `الشركة: ${payload.companyName?.trim() || "غير محدد"}`,
      `رقم الهاتف: ${payload.phone}`,
      `البريد الإلكتروني: ${payload.email?.trim() || "غير محدد"}`,
      `الخدمة المطلوبة: ${payload.service}`,
      `الرسالة: ${payload.message}`,
    ].join("\n");
  }

  return [
    "Hello NEXPRO,",
    "",
    "I would like to enquire about your services.",
    "",
    `Name: ${payload.fullName}`,
    `Company: ${payload.companyName?.trim() || "Not specified"}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email?.trim() || "Not specified"}`,
    `Service: ${payload.service}`,
    `Message: ${payload.message}`,
  ].join("\n");
}
