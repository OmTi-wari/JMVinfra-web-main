import { company } from "@/data/site";

export interface CompanyEnquiryPayload {
  inquiryType: string;
  name: string;
  email: string;
  phone?: string | undefined;
  organization?: string | undefined;
  pillar?: string | undefined;
  message: string;
}

export interface SubmitEnquiryResult {
  ok: boolean;
  needsActivation?: boolean | undefined;
  message: string;
}

interface FormSubmitResponse {
  success?: boolean | string;
  message?: string;
}

const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${encodeURIComponent(company.email)}`;

export function buildMailtoFallbackUrl(payload: CompanyEnquiryPayload): string {
  const subject = `${payload.inquiryType} — ${payload.name.trim() || "Website Enquiry"}`;
  const lines = [
    `Inquiry Type: ${payload.inquiryType}`,
    `Name: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    payload.phone?.trim() ? `Phone: ${payload.phone.trim()}` : null,
    payload.organization?.trim() ? `Company / Department: ${payload.organization.trim()}` : null,
    payload.pillar?.trim() ? `Project Pillar: ${payload.pillar.trim()}` : null,
    "",
    "Message:",
    payload.message.trim() || "(No additional details provided)",
  ].filter((line): line is string => line !== null);

  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join("\n"),
  )}`;
}

export async function submitCompanyEnquiry(
  payload: CompanyEnquiryPayload,
): Promise<SubmitEnquiryResult> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const phone = payload.phone?.trim() ?? "";
  const organization = payload.organization?.trim() ?? "";
  const pillar = payload.pillar?.trim() ?? "";
  const message = payload.message.trim();

  if (!name || !email) {
    return {
      ok: false,
      message: "Please provide your name and email address before submitting.",
    };
  }

  const body: Record<string, string> = {
    "Inquiry Type": payload.inquiryType,
    Name: name,
    Email: email,
    Phone: phone || "Not provided",
    ...(organization ? { "Company / Department": organization } : {}),
    ...(pillar ? { "Project Pillar": pillar } : {}),
    Message: message || "Not provided",
    email,
    _replyto: email,
    _subject: `New ${payload.inquiryType} from ${name} — JMV Infra`,
    _template: "table",
    _captcha: "false",
  };

  try {
    const response = await fetch(FORMSUBMIT_AJAX_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    let data: FormSubmitResponse = {};
    try {
      data = (await response.json()) as FormSubmitResponse;
    } catch {
      data = {};
    }

    if (response.ok && (data.success === true || data.success === "true")) {
      return {
        ok: true,
        message: `Your enquiry has been sent to ${company.email}. Our team will get back to you shortly.`,
      };
    }

    const serverMsg = typeof data.message === "string" ? data.message : "";
    if (/activat/i.test(serverMsg)) {
      return {
        ok: false,
        needsActivation: true,
        message: `Form email delivery needs one-time activation at ${company.email}. Confirm the activation link sent to that inbox, or send directly using your email app below.`,
      };
    }

    return {
      ok: false,
      message:
        serverMsg ||
        `Could not deliver your enquiry automatically. Please try again or email ${company.email} directly.`,
    };
  } catch {
    return {
      ok: false,
      message: `Network error while sending to ${company.email}. Please check your connection or use your email app below.`,
    };
  }
}
