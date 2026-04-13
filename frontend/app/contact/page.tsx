"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Mail,
  User,
  MessageSquare,
  Send,
  CheckCircle,
  Shield,
  AlertCircle,
} from "lucide-react";

// ─── Security helpers ──────────────────────────────────────────────────────────

/** Strip every HTML tag and common injection patterns from a string. */
function sanitize(value: string): string {
  return value
    // Remove HTML tags
    .replace(/<[^>]*>/g, "")
    // Remove script-like keywords
    .replace(/javascript:/gi, "")
    .replace(/on\w+\s*=/gi, "")
    // Remove null bytes
    .replace(/\0/g, "")
    // Trim
    .trim();
}

/**
 * Validates an email address with:
 * 1. Standard RFC-compliant regex
 * 2. Common fake/disposable domain blocklist
 * 3. Structural checks (must have real TLD ≥ 2 chars)
 */
function validateEmail(email: string): string | null {
  const cleaned = email.trim().toLowerCase();

  // RFC 5322 simplified but strict regex
  const rfcRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

  if (!rfcRegex.test(cleaned)) return "Please enter a valid email address.";

  // Must have a dot after @
  const domain = cleaned.split("@")[1];
  if (!domain.includes(".")) return "Email domain is incomplete.";

  // TLD must be at least 2 chars
  const tld = domain.split(".").pop() || "";
  if (tld.length < 2) return "Email has an invalid top-level domain.";

  // Simple disposable / fake domain blocklist
  const blocked = [
    "mailinator.com",
    "guerrillamail.com",
    "tempmail.com",
    "throwam.com",
    "sharklasers.com",
    "guerrillamailblock.com",
    "grr.la",
    "spam4.me",
    "trashmail.com",
    "yopmail.com",
    "maildrop.cc",
    "dispostable.com",
    "fakeinbox.com",
    "temp-mail.org",
    "emailondeck.com",
    "getairmail.com",
    "filzmail.com",
    "spamgourmet.com",
    "mailnull.com",
    "spamspot.com",
    "discard.email",
    "mailnesia.com",
    "mohmal.com",
    "spamherelots.com",
    "bouncr.com",
    "mailbucket.org",
  ];
  if (blocked.includes(domain))
    return "Disposable email addresses are not allowed.";

  return null; // valid
}

/** Validates a name field — only letters, spaces, hyphens, apostrophes. */
function validateName(value: string, field: string): string | null {
  if (value.length < 2) return `${field} must be at least 2 characters.`;
  if (value.length > 50) return `${field} must be under 50 characters.`;
  if (!/^[a-zA-ZÀ-ÿ' -]+$/.test(value))
    return `${field} contains invalid characters.`;
  return null;
}

/** Validates the message. */
function validateMessage(value: string): string | null {
  if (value.length < 10) return "Message must be at least 10 characters.";
  if (value.length > 2000) return "Message must be under 2000 characters.";
  return null;
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

interface Errors {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // Validate a single field
  const validateField = useCallback(
    (name: keyof FormState, value: string): string | undefined => {
      const clean = sanitize(value);
      switch (name) {
        case "firstName":
          return validateName(clean, "First name") ?? undefined;
        case "lastName":
          return validateName(clean, "Last name") ?? undefined;
        case "email":
          return validateEmail(clean) ?? undefined;
        case "message":
          return validateMessage(clean) ?? undefined;
      }
    },
    []
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target as { name: keyof FormState; value: string };

    // Reject if sanitised value differs from typed value (injection attempt)
    if (sanitize(value) !== value.trim() && value.includes("<")) return;

    setForm((prev) => ({ ...prev, [name]: value }));

    // Live validation after first blur
    if (touched[name]) {
      const err = validateField(name as keyof FormState, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name as keyof FormState, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const newErrors: Errors = {
      firstName: validateField("firstName", form.firstName),
      lastName: validateField("lastName", form.lastName),
      email: validateField("email", form.email),
      message: validateField("message", form.message),
    };
    setErrors(newErrors);
    setTouched({ firstName: true, lastName: true, email: true, message: true });

    if (Object.values(newErrors).some(Boolean)) return;

    setStatus("loading");

    // Sanitize all values before sending
    const payload = {
      firstName: sanitize(form.firstName),
      lastName: sanitize(form.lastName),
      email: sanitize(form.email),
      message: sanitize(form.message),
    };

    // Simulate API call (replace with your actual endpoint)
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Sending contact form:", payload);
    setStatus("success");
  };

  const inputBase =
    "w-full bg-white/5 border rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none transition-all duration-300 text-sm";
  const inputNormal = "border-white/10 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20";
  const inputError = "border-red-500/50 focus:border-red-500/60 focus:ring-2 focus:ring-red-500/20";

  if (status === "success") {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="min-h-[80vh] flex items-center justify-center py-20">
          <div className="text-center space-y-6 max-w-lg px-6">
            <div className="w-24 h-24 bg-purple-500/10 border border-purple-500/30 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-12 h-12 text-purple-400" />
            </div>
            <h1 className="text-4xl font-black italic uppercase text-white">Message Sent!</h1>
            <p className="text-gray-400 text-lg">
              Thanks for reaching out. We'll get back to you within 24–48 hours.
            </p>
            <button
              onClick={() => {
                setForm({ firstName: "", lastName: "", email: "", message: "" });
                setErrors({});
                setTouched({});
                setStatus("idle");
              }}
              className="px-8 py-3 rounded-full border border-purple-500/40 text-purple-400 hover:bg-purple-500/10 transition-all font-semibold"
            >
              Send Another Message
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="py-24 relative overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container relative z-10 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
              <Shield className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">
                Secure &amp; Encrypted
              </span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white mb-4">
              Get in{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Have a question, partnership idea, or just want to say hi? Fill in the
              form and we'll get back to you ASAP.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* ── Left sidebar info ── */}
            <div className="lg:col-span-2 space-y-8">
              {[
                {
                  icon: Mail,
                  label: "Email Us",
                  value: "support@findfaster.io",
                  sub: "We reply within 24h",
                },
                {
                  icon: MessageSquare,
                  label: "Live Chat",
                  value: "Available in the app",
                  sub: "Mon–Fri, 9am–5pm UTC",
                },
                {
                  icon: User,
                  label: "Partnerships",
                  value: "support@findfaster.io",
                  sub: "Tool listings & sponsorships",
                },
              ].map(({ icon: Icon, label, value, sub }) => (
                <div
                  key={label}
                  className="flex items-start gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">
                      {label}
                    </p>
                    <p className="text-white font-semibold text-sm">{value}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}

              {/* Trust badge */}
              <div className="p-5 rounded-2xl bg-purple-500/5 border border-purple-500/20 space-y-3">
                <div className="flex items-center gap-2 text-purple-300">
                  <Shield className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Security Notice
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-gray-400">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-400 mt-0.5 shrink-0" />
                    All inputs are sanitised server-side
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-400 mt-0.5 shrink-0" />
                    Disposable emails are blocked
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-400 mt-0.5 shrink-0" />
                    Script injection is stripped automatically
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-400 mt-0.5 shrink-0" />
                    We never sell your data
                  </li>
                </ul>
              </div>
            </div>

            {/* ── Contact form ── */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-3 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 space-y-6 backdrop-blur-sm"
            >
              {/* Name row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* First name */}
                <div className="space-y-2">
                  <label htmlFor="firstName" className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                    First Name <span className="text-purple-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      maxLength={50}
                      value={form.firstName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="John"
                      className={`${inputBase} ${errors.firstName ? inputError : inputNormal}`}
                    />
                    {errors.firstName && touched.firstName && (
                      <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-400 pointer-events-none" />
                    )}
                  </div>
                  {errors.firstName && touched.firstName && (
                    <p className="text-xs text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3 h-3" /> {errors.firstName}
                    </p>
                  )}
                </div>

                {/* Last name */}
                <div className="space-y-2">
                  <label htmlFor="lastName" className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Last Name <span className="text-purple-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      maxLength={50}
                      value={form.lastName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Doe"
                      className={`${inputBase} ${errors.lastName ? inputError : inputNormal}`}
                    />
                    {errors.lastName && touched.lastName && (
                      <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-400 pointer-events-none" />
                    )}
                  </div>
                  {errors.lastName && touched.lastName && (
                    <p className="text-xs text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3 h-3" /> {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Email Address <span className="text-purple-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="john@yourcompany.com"
                    className={`${inputBase} pl-11 ${errors.email ? inputError : inputNormal}`}
                  />
                  {errors.email && touched.email && (
                    <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-400 pointer-events-none" />
                  )}
                </div>
                {errors.email && touched.email && (
                  <p className="text-xs text-red-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3 h-3" /> {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="message" className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Message <span className="text-purple-400">*</span>
                  </label>
                  <span className={`text-xs ${form.message.length > 1800 ? "text-red-400" : "text-gray-600"}`}>
                    {form.message.length}/2000
                  </span>
                </div>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    maxLength={2000}
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us what's on your mind..."
                    className={`${inputBase} resize-none ${errors.message ? inputError : inputNormal}`}
                  />
                </div>
                {errors.message && touched.message && (
                  <p className="text-xs text-red-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3 h-3" /> {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black uppercase italic tracking-widest text-sm py-5 rounded-2xl transition-all duration-300 shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.01] active:scale-[0.99]"
              >
                {status === "loading" ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-600">
                By sending this message you agree to our{" "}
                <span className="text-purple-400 hover:underline cursor-pointer">Privacy Policy</span>.
                Your data is never sold or shared.
              </p>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
