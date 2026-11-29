import type { ContactSubmission } from "@/lib/contact-schema";

/**
 * WhatsApp number enquiries are sent to, in international format without
 * punctuation (wa.me requires digits only).
 */
export const ENQUIRY_WHATSAPP_NUMBER = "919989120202";

export function buildWhatsAppEnquiryMessage(details: ContactSubmission): string {
  const lines = [
    "New PRIMEBIZPRO enquiry",
    "",
    `Name: ${details.fullName}`,
    `Company: ${details.companyName || "Not provided"}`,
    `Email: ${details.emailAddress}`,
    `Mobile: ${details.mobileNumber || "Not provided"}`,
    `Industry: ${details.industry || "Not provided"}`,
    `Interested solution: ${details.interestedSolution || "Not provided"}`,
    "",
    "Message:",
    details.message,
  ];

  return lines.join("\n");
}

export function buildWhatsAppEnquiryUrl(details: ContactSubmission): string {
  const message = buildWhatsAppEnquiryMessage(details);
  const text = message.length > 1900 ? `${message.slice(0, 1900)}…` : message;

  return `https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
