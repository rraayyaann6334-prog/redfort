"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Smartphone, ArrowRight } from "lucide-react";
import {
  COMPANY_CONTACT,
  CONSULTATION_SERVICES,
} from "@/data/companyContact";

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  description: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  phone: "",
  email: "",
  service: "Traditional Works",
  location: "",
  description: "",
};

/**
 * STAGE 7.1 — Premium Project Consultation
 * STAGE 7.2 — Interactive Company Contact Details
 */
export function ContactConsultationSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [notice, setNotice] = useState<string | null>(null);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.location.trim()) next.location = "Please enter your project location.";
    if (!form.description.trim()) {
      next.description = "Please briefly describe your project.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = `Project Consultation — ${form.service} (${form.fullName.trim() || "Enquiry"})`;
    const body = [
      `Full Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Service Required: ${form.service}`,
      `Project Location: ${form.location.trim()}`,
      "",
      "Project Description:",
      form.description.trim(),
    ].join("\n");
    return `mailto:${COMPANY_CONTACT.email.display}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!validate()) return;

    // Server-side email integration is not yet configured; open the visitor's
    // email client directly with all completed form details (never simulate success).
    window.location.href = buildMailtoHref();
    setNotice(
      "Your email application has been opened with your project details addressed to harison@redfort.ae."
    );
  };

  const inputClass =
    "w-full bg-[#F8EFE2] border border-[#352219]/20 px-4 py-3 text-sm text-[#352219] placeholder:text-[#352219]/40 focus:outline-none focus:border-[#A77B48] transition-colors";
  const labelClass =
    "block text-[10px] tracking-[0.2em] uppercase text-[#79502D] font-medium mb-1.5";

  return (
    <section
      id="consultation"
      aria-label="Project Consultation and Contact Details"
      className="relative z-20 w-full py-20 sm:py-24 lg:py-28 bg-[#F8EFE2] text-[#352219] border-t border-[#352219]/12 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* STAGE 7.1 — Two-Column Consultation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="w-10 h-px bg-[#A77B48]/75" />
              <span className="text-[11px] tracking-[0.24em] uppercase text-[#79502D] font-medium">
                Let&apos;s Create Something Exceptional
              </span>
            </div>

            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.5rem)] font-light leading-[1.03] text-[#352219]">
              Your Vision.
              <span className="block italic text-[#79502D] mt-1">
                Our Craftsmanship.
              </span>
            </h2>

            <p className="mt-6 text-sm sm:text-[15px] text-[#352219]/75 leading-relaxed max-w-md font-light">
              From traditional wooden structures to contemporary outdoor spaces,
              discover the possibilities for your next project with REDFORT.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={COMPANY_CONTACT.officePhone.href}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#79502D] text-[#F8EFE2] text-[11px] tracking-[0.18em] uppercase hover:bg-[#352219] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Call Our Team</span>
              </a>
              <a
                href={COMPANY_CONTACT.email.href}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#352219]/30 text-[#352219] text-[11px] tracking-[0.18em] uppercase hover:bg-[#EAD9C2]/50 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Email Us</span>
              </a>
            </div>
          </div>

          {/* Right Consultation Form */}
          <div className="lg:col-span-7 bg-[#EAD9C2]/35 border border-[#352219]/12 p-6 sm:p-8 lg:p-10">
            <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#352219] mb-6">
              Start Your Project
            </h3>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="consult-name" className={labelClass}>
                    Full Name *
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, fullName: e.target.value }))
                    }
                    className={inputClass}
                    placeholder="Your name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#79502D]" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="consult-phone" className={labelClass}>
                    Phone Number (with country code) *
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    className={inputClass}
                    placeholder="+971 50 000 0000"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#79502D]" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="consult-email" className={labelClass}>
                    Email Address *
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#79502D]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="consult-service" className={labelClass}>
                    Service Required *
                  </label>
                  <select
                    id="consult-service"
                    value={form.service}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, service: e.target.value }))
                    }
                    className={inputClass}
                  >
                    {CONSULTATION_SERVICES.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="consult-location" className={labelClass}>
                  Project Location *
                </label>
                <input
                  id="consult-location"
                  type="text"
                  value={form.location}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, location: e.target.value }))
                  }
                  className={inputClass}
                  placeholder="Abu Dhabi, Dubai, UAE..."
                />
                {errors.location && (
                  <p className="mt-1 text-xs text-[#79502D]" role="alert">
                    {errors.location}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="consult-description" className={labelClass}>
                  Project Description *
                </label>
                <textarea
                  id="consult-description"
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                  className={inputClass}
                  placeholder="Share your vision, approximate dimensions, and preferred materials..."
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-[#79502D]" role="alert">
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#352219] text-[#F8EFE2] text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-[#79502D] transition-colors"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>

                <span className="text-[11px] text-[#352219]/60">
                  Opens your email app addressed to{" "}
                  <a
                    href={COMPANY_CONTACT.email.href}
                    className="underline hover:text-[#79502D]"
                  >
                    {COMPANY_CONTACT.email.display}
                  </a>
                </span>
              </div>

              {notice && (
                <p
                  role="status"
                  className="text-xs text-[#352219] bg-[#F8EFE2] border border-[#A77B48]/40 px-4 py-3"
                >
                  {notice}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* STAGE 7.2 — Interactive Company Contact Details */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#352219]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2">
            <Phone className="w-5 h-5 text-[#A77B48] mb-1" strokeWidth={1.25} />
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#79502D]">
              Office Telephone
            </p>
            <a
              href={COMPANY_CONTACT.officePhone.href}
              className="font-serif text-2xl text-[#352219] hover:text-[#79502D] transition-colors"
            >
              {COMPANY_CONTACT.officePhone.display}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <Smartphone
              className="w-5 h-5 text-[#A77B48] mb-1"
              strokeWidth={1.25}
            />
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#79502D]">
              Mobile
            </p>
            <a
              href={COMPANY_CONTACT.mobilePhone.href}
              className="font-serif text-2xl text-[#352219] hover:text-[#79502D] transition-colors"
            >
              {COMPANY_CONTACT.mobilePhone.display}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <Mail className="w-5 h-5 text-[#A77B48] mb-1" strokeWidth={1.25} />
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#79502D]">
              Email
            </p>
            <a
              href={COMPANY_CONTACT.email.href}
              className="font-serif text-2xl text-[#352219] hover:text-[#79502D] transition-colors break-all"
            >
              {COMPANY_CONTACT.email.display}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <MapPin className="w-5 h-5 text-[#A77B48] mb-1" strokeWidth={1.25} />
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#79502D]">
              Postal Address
            </p>
            <p className="text-sm text-[#352219]/85 leading-relaxed">
              {COMPANY_CONTACT.legalName}
              <br />
              {COMPANY_CONTACT.postalAddress.line1}
              <br />
              {COMPANY_CONTACT.postalAddress.line2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
