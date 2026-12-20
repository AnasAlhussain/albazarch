export const WHATSAPP_NUMBER = "966568881984";
export const WHATSAPP_DISPLAY_NUMBER = "+966 56 888 1984";

export interface InquiryFields {
  name: string;
  email: string;
  type: string;
  message: string;
}

interface InquiryLabels {
  contactModalTitle: string;
  nameLabel: string;
  emailLabel: string;
  projectLabel: string;
  messageLabel: string;
}

export function buildWhatsAppMessage(
  fields: InquiryFields,
  labels: InquiryLabels,
): string {
  return [
    "الباز العربي | Albaz Alarabi",
    labels.contactModalTitle,
    "",
    `${labels.nameLabel}: ${fields.name.trim()}`,
    `${labels.emailLabel}: ${fields.email.trim()}`,
    `${labels.projectLabel}: ${fields.type.trim()}`,
    "",
    `${labels.messageLabel}:`,
    fields.message.trim(),
  ].join("\n");
}

export function buildWhatsAppUrl(message = ""): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
