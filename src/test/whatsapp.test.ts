import { describe, expect, it } from "vitest";

import {
  ENQUIRY_WHATSAPP_NUMBER,
  buildWhatsAppEnquiryMessage,
  buildWhatsAppEnquiryUrl,
} from "@/lib/whatsapp";
import type { ContactSubmission } from "@/lib/contact-schema";

const details: ContactSubmission = {
  fullName: "Jordan Lee",
  companyName: "Northstar Group",
  emailAddress: "jordan@example.com",
  mobileNumber: "+1 (555) 010-2020",
  industry: "Manufacturing",
  interestedSolution: "PRIME MANUFACTURE",
  message: "I would like to discuss a connected business platform.",
};

describe("buildWhatsAppEnquiryMessage", () => {
  it("includes every supplied detail", () => {
    const message = buildWhatsAppEnquiryMessage(details);

    expect(message).toContain("Jordan Lee");
    expect(message).toContain("Northstar Group");
    expect(message).toContain("jordan@example.com");
    expect(message).toContain("+1 (555) 010-2020");
    expect(message).toContain("Manufacturing");
    expect(message).toContain("PRIME MANUFACTURE");
    expect(message).toContain("I would like to discuss a connected business platform.");
  });

  it("marks optional fields that were left blank", () => {
    const message = buildWhatsAppEnquiryMessage({
      ...details,
      companyName: "",
      mobileNumber: "",
      industry: "",
      interestedSolution: "",
    });

    expect(message).toContain("Company: Not provided");
    expect(message).toContain("Mobile: Not provided");
    expect(message).toContain("Industry: Not provided");
    expect(message).toContain("Interested solution: Not provided");
  });
});

describe("buildWhatsAppEnquiryUrl", () => {
  it("targets the configured WhatsApp number with an encoded message", () => {
    const url = new URL(buildWhatsAppEnquiryUrl(details));

    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe(`/${ENQUIRY_WHATSAPP_NUMBER}`);
    expect(url.searchParams.get("text")).toContain("Jordan Lee");
    expect(url.searchParams.get("text")).toContain("New PRIMEBIZPRO enquiry");
  });

  it("keeps the link under the WhatsApp length limit for long messages", () => {
    const url = buildWhatsAppEnquiryUrl({ ...details, message: "a".repeat(2000) });

    expect(url.length).toBeLessThan(2100);
  });
});
