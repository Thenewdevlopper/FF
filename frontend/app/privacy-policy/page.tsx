import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Shield, ChevronRight } from "lucide-react";

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Privacy Policy | Find Faster — AI & Tech Tools Directory",
  description:
    "Read the Find Faster Privacy Policy. Learn how we collect, use, and protect your personal data, including disclosures about third-party services such as Hotmart, Google Analytics, and advertising partners.",
  alternates: { canonical: "https://findfaster.com/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | Find Faster",
    description:
      "Understand how Find Faster handles your personal information, cookies, payment data via Hotmart, and your legal rights under GDPR & CCPA.",
    url: "https://findfaster.com/privacy-policy",
    type: "website",
  },
};

const LAST_UPDATED = "March 22, 2025";

// ── Table of contents ─────────────────────────────────────────────────────────
const TOC = [
  { id: "information-we-collect",   label: "Information We Collect" },
  { id: "how-we-use",               label: "How We Use Your Information" },
  { id: "third-party-services",     label: "Third-Party Services (incl. Hotmart)" },
  { id: "cookies",                  label: "Cookies & Tracking Technologies" },
  { id: "data-sharing",             label: "Data Sharing & Disclosure" },
  { id: "data-retention",           label: "Data Retention" },
  { id: "your-rights",              label: "Your Rights (GDPR / CCPA)" },
  { id: "children",                 label: "Children's Privacy" },
  { id: "security",                 label: "Security" },
  { id: "changes",                  label: "Changes to This Policy" },
  { id: "contact",                  label: "Contact Us" },
];

// ── Helper sub-components ─────────────────────────────────────────────────────
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 space-y-4">
      <h2 className="text-2xl font-black italic uppercase tracking-tight text-white flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center shrink-0">
          <ChevronRight className="w-4 h-4 text-purple-400" />
        </span>
        {title}
      </h2>
      <div className="text-gray-400 leading-relaxed space-y-3 pl-11 text-sm">
        {children}
      </div>
    </section>
  );
}

function Ul({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Em({ children }: { children: React.ReactNode }) {
  return <strong className="text-white font-semibold">{children}</strong>;
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="py-24 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-purple-500/5 rounded-full blur-[130px] pointer-events-none" />

        <div className="container relative z-10 max-w-6xl">
          {/* Hero */}
          <div className="mb-16 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
              <Shield className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">
                Legal & Privacy
              </span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white mb-4">
              Privacy{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                Policy
              </span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              We are committed to protecting your personal information and your right to
              privacy. Please read this policy carefully.
            </p>
            <p className="text-gray-600 text-sm mt-4">
              Last updated: <Em>{LAST_UPDATED}</Em>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
            {/* ── Sticky Table of Contents ── */}
            <aside className="hidden lg:block lg:col-span-1 sticky top-28">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-1">
                <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-4">
                  Contents
                </p>
                {TOC.map(({ id, label }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="block text-xs text-gray-500 hover:text-purple-400 transition-colors py-1 border-b border-white/5 last:border-0"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </aside>

            {/* ── Policy Body ── */}
            <article className="lg:col-span-3 space-y-12">
              {/* Intro */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-sm text-gray-400 leading-relaxed">
                This Privacy Policy describes how <Em>Find Faster</Em> ("we", "us", or
                "our") collects, uses, and shares information about you when you visit{" "}
                <Em>findfaster.com</Em> (the "Site"). By using the Site you agree to
                the collection and use of information in accordance with this policy. If
                you do not agree, please do not use the Site.
              </div>

              {/* 1 */}
              <Section id="information-we-collect" title="Information We Collect">
                <p>We collect information you provide directly and information collected automatically.</p>
                <p><Em>Information you provide:</Em></p>
                <Ul items={[
                  "Contact details (first name, last name, email address) when you fill in our contact form.",
                  "Purchase information when you buy a product or subscription through our deals page (processed by Hotmart — see Section 3).",
                  "Communications you send us via email or chat.",
                ]} />
                <p><Em>Information collected automatically:</Em></p>
                <Ul items={[
                  "Log data: IP address, browser type, referring URL, pages visited, and time spent.",
                  "Device data: device type, operating system, and screen resolution.",
                  "Usage data: clicks, scroll depth, and interaction with content.",
                  "Cookies and similar tracking technologies (see Section 4).",
                ]} />
              </Section>

              {/* 2 */}
              <Section id="how-we-use" title="How We Use Your Information">
                <p>We use the information we collect to:</p>
                <Ul items={[
                  "Provide, operate, and improve the Site and its features.",
                  "Process transactions and deliver purchases via our payment partner Hotmart.",
                  "Respond to your inquiries, comments, and support requests.",
                  "Send transactional emails (purchase confirmations, delivery of digital products).",
                  "Analyze usage trends to improve content quality and user experience.",
                  "Detect, prevent, and address fraud, abuse, or security incidents.",
                  "Comply with legal obligations.",
                ]} />
                <p>
                  We do <Em>not</Em> use your data for unsolicited marketing emails
                  without your explicit opt-in consent.
                </p>
              </Section>

              {/* 3 — KEY SECTION FOR HOTMART */}
              <Section id="third-party-services" title="Third-Party Services (incl. Hotmart)">
                <p>
                  We rely on trusted third-party service providers to operate our
                  platform. When you interact with those services, your data is subject
                  to their own privacy policies as well as ours.
                </p>

                <div className="bg-orange-500/5 border border-orange-500/20 rounded-xl p-5 space-y-2 not-italic">
                  <p className="font-bold text-orange-300 text-sm flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Payment Processor — Hotmart
                  </p>
                  <p>
                    All purchases on Find Faster are processed by{" "}
                    <Em>Hotmart</Em> (hotmart.com), a global digital-product marketplace
                    and payment platform. When you complete a purchase:
                  </p>
                  <Ul items={[
                    "Your name, email address, and payment details are transmitted to and stored by Hotmart.",
                    "Hotmart may collect billing address, IP address, and device information for fraud prevention.",
                    "Find Faster receives confirmation of your purchase but does NOT store your full payment card details.",
                    "Hotmart is the data controller for payment data. Their Privacy Policy is available at hotmart.com/legal.",
                  ]} />
                  <p>
                    Hotmart complies with PCI-DSS standards and applicable data
                    protection laws including GDPR and LGPD (Brazilian General Data
                    Protection Law).
                  </p>
                </div>

                <p><Em>Other third-party services we use:</Em></p>
                <Ul items={[
                  "Google Analytics — website traffic analytics. Data is anonymized where possible. Google Privacy Policy: policies.google.com/privacy",
                  "Google AdSense — to display relevant advertising. Google may set cookies and use your interests to serve ads.",
                  "Cloudflare — CDN, DDoS protection, and performance. May log IP addresses for security purposes.",
                  "Vercel — our hosting provider. Servers process web requests and may log IP addresses.",
                ]} />
              </Section>

              {/* 4 */}
              <Section id="cookies" title="Cookies & Tracking Technologies">
                <p>
                  We use cookies — small text files stored on your device — and similar
                  technologies (pixels, local storage) to operate and improve the Site.
                </p>
                <Ul items={[
                  "Essential cookies: required for the Site to function (e.g. session management).",
                  "Analytics cookies: help us understand how visitors use the Site (Google Analytics).",
                  "Advertising cookies: used by Google AdSense and partners to serve relevant ads based on your interests.",
                  "Preference cookies: remember your settings such as language or theme.",
                ]} />
                <p>
                  You can control cookies through your browser settings or opt out of
                  Google's ad personalization at{" "}
                  <Em>adssettings.google.com</Em>. Disabling cookies may affect Site
                  functionality.
                </p>
              </Section>

              {/* 5 */}
              <Section id="data-sharing" title="Data Sharing & Disclosure">
                <p>
                  We do <Em>not</Em> sell your personal information. We may share data
                  only in the following circumstances:
                </p>
                <Ul items={[
                  "With Hotmart for payment processing (as described in Section 3).",
                  "With analytics and advertising providers (Google Analytics, AdSense) as described in Section 4.",
                  "With hosting and infrastructure providers (Vercel, Cloudflare) who process data solely on our behalf under data processing agreements.",
                  "When required by law, court order, or governmental authority.",
                  "To protect the rights, safety, or property of Find Faster, our users, or the public.",
                  "In connection with a merger, acquisition, or sale of assets (you will be notified beforehand).",
                ]} />
              </Section>

              {/* 6 */}
              <Section id="data-retention" title="Data Retention">
                <p>
                  We retain personal data only for as long as necessary to fulfill the
                  purposes described in this policy:
                </p>
                <Ul items={[
                  "Contact form submissions: up to 12 months, then deleted or anonymized.",
                  "Purchase records: retained for up to 7 years to comply with tax and accounting obligations (held by Hotmart).",
                  "Analytics data: retained per Google Analytics default retention settings (up to 26 months).",
                  "Log data: typically 30–90 days on server-side logs.",
                ]} />
              </Section>

              {/* 7 */}
              <Section id="your-rights" title="Your Rights (GDPR / CCPA)">
                <p>
                  Depending on your location, you may have the following rights
                  regarding your personal data:
                </p>
                <Ul items={[
                  "Right of Access — request a copy of the personal data we hold about you.",
                  "Right to Rectification — ask us to correct inaccurate or incomplete data.",
                  "Right to Erasure (‘Right to be Forgotten’) — request deletion of your data where there is no compelling reason to keep it.",
                  "Right to Restriction — ask us to pause processing of your data.",
                  "Right to Data Portability — receive your data in a structured, machine-readable format.",
                  "Right to Object — object to processing based on legitimate interests or for direct marketing.",
                  "CCPA Rights (California residents) — right to know, delete, and opt out of sale of personal information.",
                ]} />
                <p>
                  To exercise any of these rights, contact us at{" "}
                  <Em>support@findfaster.io</Em>. We will respond within 30 days. You
                  also have the right to lodge a complaint with your local data
                  protection authority.
                </p>
              </Section>

              {/* 8 */}
              <Section id="children" title="Children's Privacy">
                <p>
                  The Site is not directed to children under the age of{" "}
                  <Em>13 (or 16 in the EU/UK)</Em>. We do not knowingly collect
                  personal information from children. If you believe a child has
                  provided us with personal data, please contact us immediately and we
                  will delete it.
                </p>
              </Section>

              {/* 9 */}
              <Section id="security" title="Security">
                <p>
                  We implement appropriate technical and organizational measures to
                  protect your information against unauthorized access, loss, or
                  alteration, including:
                </p>
                <Ul items={[
                  "HTTPS encryption for all data in transit.",
                  "Strict access controls — only authorized personnel can access personal data.",
                  "Input sanitization to prevent script injection and XSS attacks.",
                  "Regular security reviews of our infrastructure.",
                ]} />
                <p>
                  No method of transmission over the Internet is 100% secure. We cannot
                  guarantee absolute security, but we strive to use commercially
                  acceptable means to protect your data.
                </p>
              </Section>

              {/* 10 */}
              <Section id="changes" title="Changes to This Policy">
                <p>
                  We may update this Privacy Policy from time to time. When we do, we
                  will revise the <Em>Last updated</Em> date at the top of this page.
                  For significant changes, we may notify you by email or by placing a
                  prominent notice on the Site. We encourage you to review this policy
                  periodically.
                </p>
              </Section>

              {/* 11 */}
              <Section id="contact" title="Contact Us">
                <p>
                  If you have any questions, concerns, or requests regarding this
                  Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2 not-italic">
                  <p><Em>Find Faster</Em></p>
                  <p>Email: <Em>support@findfaster.io</Em></p>
                  <p>Website: <Em>findfaster.io/contact</Em></p>
                </div>
                <p>
                  For payment-related privacy inquiries, contact Hotmart directly at{" "}
                  <Em>hotmart.com/legal</Em>.
                </p>
              </Section>

              {/* Footer note */}
              <div className="bg-purple-500/5 border border-purple-500/20 rounded-2xl p-6 text-xs text-gray-500 leading-relaxed">
                <p className="font-bold text-purple-400 mb-2 uppercase tracking-widest text-[10px]">
                  Legal Notice
                </p>
                This Privacy Policy was drafted to comply with the{" "}
                <Em>EU General Data Protection Regulation (GDPR)</Em>,{" "}
                <Em>California Consumer Privacy Act (CCPA)</Em>, and{" "}
                <Em>Google's Publisher Policies</Em> for AdSense. It discloses the use
                of cookies, third-party analytics, advertising, and payment processing
                via Hotmart in accordance with applicable transparency requirements.
              </div>
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
