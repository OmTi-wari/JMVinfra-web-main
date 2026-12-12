import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { company } from "@/data/site";
import {
  buildMailtoFallbackUrl,
  submitCompanyEnquiry,
  type CompanyEnquiryPayload,
} from "@/lib/contactMail";

const projectPillars = [
  "Road & Highway Construction",
  "Railway Stations & FOB Platforms",
  "Airport Terminals & Airside EPC",
  "BMC / AMC Storm Water Drains",
  "Turnkey Institutional / School Projects",
  "Industrial Buildings & RCC Diagnostics",
  "Turnkey General Infrastructure",
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    pillar: projectPillars[0] ?? "",
    message: "",
  });

  const currentPayload: CompanyEnquiryPayload = {
    inquiryType: "RFP / Tender Project Inquiry",
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    organization: formData.company,
    pillar: formData.pillar,
    message: formData.message,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setErrorMessage(null);

    const result = await submitCompanyEnquiry(currentPayload);
    setSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        pillar: projectPillars[0] ?? "",
        message: "",
      });
    } else {
      setErrorMessage(result.message);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#E5E7EB] bg-[#F8F6F2] py-24 lg:py-32"
    >
      {/* Top Accent Strip in JMV Orange */}
      <div className="absolute inset-x-0 top-0 h-1.5 bg-[#E65100]" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Contact Details & Direct Lines */}
          <Reveal className="lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
                <span className="h-1.5 w-1.5 bg-[#E65100]" />
                <span>TENDER & PROJECT ENQUIRIES</span>
              </div>

              <h2 className="mt-4 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                Let's Build Something Strong Together.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Whether you are planning a municipal infrastructure package, bidding on public
                works, or require specialized industrial civil execution, our technical desks in
                Mumbai and Ahmedabad are ready to mobilize.
              </p>

              {/* Direct Details Stack */}
              <div className="mt-8 space-y-4 border-t border-[#E5E7EB] pt-6">
                {/* Direct Line */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#E65100]/30 bg-[#E65100]/10 text-[#E65100]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                      DIRECT LINE // TENDERS
                    </span>
                    <a
                      href="tel:+918849811482"
                      className="mt-0.5 block font-mono text-sm font-bold text-[#18181B] transition hover:text-[#E65100]"
                    >
                      +91 8849811482
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#E65100]/30 bg-[#E65100]/10 text-[#E65100]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                      OFFICIAL ENQUIRY EMAIL
                    </span>
                    <a
                      href={`mailto:${company.email}`}
                      className="mt-0.5 block font-mono text-xs font-semibold text-[#18181B] transition hover:text-[#E65100]"
                    >
                      {company.email}
                    </a>
                  </div>
                </div>

                {/* Instagram Handle */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#E65100]/30 bg-[#E65100]/10 text-[#E65100]">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                      SOCIAL & FIELD UPDATES
                    </span>
                    <a
                      href={company.instagramUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#18181B] transition hover:text-[#E65100]"
                    >
                      <span>{company.instagramHandle}</span>
                      <ExternalLink className="h-3 w-3 text-neutral-400" />
                    </a>
                  </div>
                </div>

                {/* Regional Hubs */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#E65100]/30 bg-[#E65100]/10 text-[#E65100]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                      REGIONAL HUBS
                    </span>
                    <div className="mt-0.5 font-mono text-xs font-semibold text-[#18181B]">
                      Mumbai (HQ) & Ahmedabad (Regional Hub)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Clean Corporate RFP/Tender Inquiry Form */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="border border-[#E5E7EB] bg-white p-7 shadow-lg sm:p-10">
              <div className="border-b border-[#E5E7EB] pb-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E65100]">
                  OFFICIAL SUBMISSION PORTAL
                </span>
                <h3 className="mt-1 font-mono text-xl font-bold uppercase tracking-tight text-[#18181B]">
                  Submit RFP / Tender Project Inquiry
                </h3>
              </div>

              {submitted ? (
                <div className="my-10 border border-emerald-500/30 bg-emerald-50/60 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h4 className="mt-4 font-mono text-lg font-bold text-neutral-900">
                    Inquiry Successfully Logged
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                    Thank you. Your RFP / project enquiry has been sent to {company.email}. Our
                    operations team will respond within 1 business day.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    type="button"
                    className="mt-6 border border-[#E65100] bg-[#E65100] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="rfp-name"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600"
                      >
                        Full Name <span className="text-[#E65100]">*</span>
                      </label>
                      <input
                        id="rfp-name"
                        type="text"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="mt-1.5 w-full border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 font-sans text-xs text-[#18181B] outline-none transition focus:border-[#E65100] focus:bg-white"
                      />
                    </div>

                    {/* Company / Department */}
                    <div>
                      <label
                        htmlFor="rfp-company"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600"
                      >
                        Company / Department <span className="text-[#E65100]">*</span>
                      </label>
                      <input
                        id="rfp-company"
                        type="text"
                        required
                        placeholder="e.g. Municipal Corp / EPC Developer"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="mt-1.5 w-full border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 font-sans text-xs text-[#18181B] outline-none transition focus:border-[#E65100] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="rfp-email"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600"
                      >
                        Official Email <span className="text-[#E65100]">*</span>
                      </label>
                      <input
                        id="rfp-email"
                        type="email"
                        required
                        placeholder="e.g. contact@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="mt-1.5 w-full border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 font-sans text-xs text-[#18181B] outline-none transition focus:border-[#E65100] focus:bg-white"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="rfp-phone"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600"
                      >
                        Phone Number <span className="text-[#E65100]">*</span>
                      </label>
                      <input
                        id="rfp-phone"
                        type="tel"
                        required
                        placeholder="e.g. +91 98217 19339"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="mt-1.5 w-full border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 font-sans text-xs text-[#18181B] outline-none transition focus:border-[#E65100] focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Project Pillar Dropdown */}
                  <div>
                    <label
                      htmlFor="rfp-pillar"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600"
                    >
                      Project Pillar / Sector <span className="text-[#E65100]">*</span>
                    </label>
                    <select
                      id="rfp-pillar"
                      value={formData.pillar}
                      onChange={(e) => setFormData({ ...formData, pillar: e.target.value })}
                      className="mt-1.5 w-full border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 font-sans text-xs text-[#18181B] outline-none transition focus:border-[#E65100] focus:bg-white"
                    >
                      {projectPillars.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="rfp-message"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600"
                    >
                      Project Scope / Tender Reference
                    </label>
                    <textarea
                      id="rfp-message"
                      rows={4}
                      placeholder="Outline approximate tender value, scope, location, and timeline requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="mt-1.5 w-full resize-none border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 font-sans text-xs text-[#18181B] outline-none transition focus:border-[#E65100] focus:bg-white"
                    />
                  </div>

                  {errorMessage ? (
                    <div
                      role="alert"
                      className="space-y-2 border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                      <a
                        href={buildMailtoFallbackUrl(currentPayload)}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E65100] underline hover:text-[#BF360C]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Send directly via Email App
                      </a>
                    </div>
                  ) : null}

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#E65100] bg-[#E65100] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-md transition hover:bg-[#bf360c] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit RFP / Project Inquiry</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
