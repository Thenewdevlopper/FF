import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FileText, ChevronRight } from "lucide-react";

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Terms of Service | Find Faster — AI & Tech Tools Directory",
  description:
    "Read the Find Faster Terms of Service. These terms govern your use of our website, tools directory, deals, and digital purchases processed via Hotmart.",
  alternates: { canonical: "https://findfaster.com/terms-of-service" },
  openGraph: {
    title: "Terms of Service | Find Faster",
    description:
      "Find Faster Terms of Service — understand your rights and responsibilities when using our platform, including deals and Hotmart-powered purchases.",
    url: "https://findfaster.com/terms-of-service",
    type: "website",
  },
};

const LAST_UPDATED = "March 22, 2025";

// ── Table of contents ─────────────────────────────────────────────────────────
const TOC = [
  { id: "acceptance",        label: "Acceptance of Terms" },
  { id: "description",       label: "Description of Service" },
  { id: "eligibility",       label: "Eligibility" },
  { id: "purchases",         label: "Purchases & Payments (Hotmart)" },
  { id: "refunds",           label: "Refund & Cancellation Policy" },
  { id: "intellectual",      label: "Intellectual Property" },
  { id: "prohibited",        label: "Prohibited Conduct" },
  { id: "third-party",       label: "Third-Party Links & Services" },
  { id: "disclaimers",       label: "Disclaimers & Warranties" },
  { id: "liability",         label: "Limitation of Liability" },
  { id: "indemnification",   label: "Indemnification" },
  { id: "termination",       label: "Termination" },
  { id: "changes",           label: "Changes to These Terms" },
  { id: "governing-law",     label: "Governing Law" },
  { id: "contact",           label: "Contact Us" },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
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
export default function TermsOfServicePage() {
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
              <FileText className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">
                Legal & Terms
              </span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white mb-4">
              Terms of{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                Service
              </span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Please read these terms carefully before using Find Faster. By accessing
              our site you agree to be bound by them.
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

            {/* ── Terms Body ── */}
            <article className="lg:col-span-3 space-y-12">
              {/* Intro box */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-sm text-gray-400 leading-relaxed">
                These Terms of Service ("Terms") constitute a legally binding agreement
                between you ("User", "you") and <Em>Find Faster</Em> ("we", "us",
                "our"), governing your access to and use of{" "}
                <Em>findfaster.com</Em> and all associated content, features, and
                services (collectively, the "Site"). By using the Site you confirm that
                you have read, understood, and agreed to these Terms.
              </div>

              {/* 1 */}
              <Section id="acceptance" title="Acceptance of Terms">
                <p>
                  By visiting, browsing, or otherwise using the Site you agree to these
                  Terms in full. If you do not agree with any part of these Terms you
                  must discontinue use of the Site immediately. We may revise these
                  Terms at any time; continued use after updates constitutes acceptance
                  of the revised Terms.
                </p>
              </Section>

              {/* 2 */}
              <Section id="description" title="Description of Service">
                <p>
                  Find Faster is an independent online directory and review platform
                  that helps users discover, compare, and access digital tools, software
                  subscriptions, and services. We provide:
                </p>
                <Ul items={[
                  "An editorial directory of AI and productivity tools, with reviews and comparisons.",
                  "A deals section offering discounted access to digital products and subscriptions processed through Hotmart.",
                  "A blog with educational content, guides, and tool analyses.",
                  "A tool-battle (Best Tools) section featuring head-to-head comparisons.",
                ]} />
                <p>
                  We are an independent publisher. We are <Em>not</Em> affiliated with,
                  endorsed by, or an official representative of any tool or brand listed
                  on the Site, unless explicitly stated.
                </p>
              </Section>

              {/* 3 */}
              <Section id="eligibility" title="Eligibility">
                <p>
                  You must be at least <Em>13 years old</Em> (or <Em>16 in the EU/UK</Em>)
                  to use this Site. By using the Site you represent and warrant that you
                  meet this age requirement. If you are under 18, you must have parental
                  or guardian consent to make any purchase.
                </p>
              </Section>

              {/* 4 — KEY SECTION FOR HOTMART */}
              <Section id="purchases" title="Purchases & Payments (Hotmart)">
                <p>
                  All purchases made through the Find Faster deals section are fulfilled
                  and processed by our payment partner <Em>Hotmart</Em> (hotmart.com),
                  an international digital-commerce platform.
                </p>

                <div className="bg-orange-500/5 border border-orange-500/20 rounded-xl p-5 space-y-3 not-italic">
                  <p className="font-bold text-orange-300 text-sm">Important — Hotmart as Merchant of Record</p>
                  <Ul items={[
                    "Hotmart acts as the Merchant of Record for all transactions. Your payment is processed by Hotmart, not directly by Find Faster.",
                    "By completing a purchase you also agree to Hotmart's Terms of Service (hotmart.com/terms) and Privacy Policy.",
                    "Your billing details (card number, billing address) are collected and stored by Hotmart under PCI-DSS standards. Find Faster does not store payment card data.",
                    "Digital products are delivered via Hotmart's platform (email or dashboard) immediately upon successful payment.",
                    "Prices are displayed in USD or the currency shown at checkout. Hotmart may charge currency-conversion fees.",
                  ]} />
                </div>

                <p>
                  Find Faster may earn a commission on purchases made through affiliate
                  links or as a Hotmart producer/co-producer. This does not affect the
                  price you pay.
                </p>
              </Section>

              {/* 5 */}
              <Section id="refunds" title="Refund &amp; Cancellation Policy">
                <p>
                  All purchases on Find Faster involve <Em>digital products delivered
                  instantly</Em> — primarily account-based subscriptions tied to{" "}
                  <Em>your personal email address</Em>. Because access is granted
                  immediately upon payment, <Em>all sales are final</Em> as a general
                  rule.
                </p>

                <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-5 space-y-2 not-italic">
                  <p className="font-bold text-red-300 text-sm">⚠ No Refunds for Change of Mind</p>
                  <p className="text-gray-400 text-sm">
                    We do <Em>not</Em> offer refunds based on buyer&apos;s remorse, change of
                    mind, or dissatisfaction with a product that was accurately described
                    on the Site. Please read all product descriptions, features, and
                    limitations carefully before purchasing.
                  </p>
                </div>

                <p><Em>Refunds are considered only in the following circumstances:</Em></p>
                <Ul items={[
                  "The product delivered does not match the description shown on the product page at the time of purchase.",
                  "The account or access credentials provided are non-functional and we are unable to resolve the issue within 48 hours of your report.",
                  "A duplicate charge was made in error.",
                ]} />

                <p><Em>How to request a refund:</Em></p>
                <Ul items={[
                  "Email support@findfaster.io within 7 days of purchase, clearly explaining how the product differs from what was described.",
                  "Include your Hotmart order ID (from your confirmation email) and a description of the discrepancy.",
                  "We review all requests and respond within 2 business days.",
                  "Validated refunds are processed via Hotmart back to your original payment method within 5–10 business days.",
                ]} />

                <p><Em>Conditions that void refund eligibility:</Em></p>
                <Ul items={[
                  "You have already used or accessed the product or subscription.",
                  "The account was shared, modified, or used in violation of the product terms.",
                  "The request is made more than 7 days after the purchase date.",
                  "The issue stems from your own hardware, software, or internet connection.",
                  "Repeated refund requests across multiple orders will result in a permanent purchase ban.",
                ]} />

                <p>
                  For subscription-based products, you may cancel renewal at any time
                  through your Hotmart account. Access continues until the end of the
                  current billing period. <Em>No prorated refunds</Em> are issued for
                  unused time within an active cycle.
                </p>
              </Section>

              {/* 6 */}
              <Section id="intellectual" title="Intellectual Property">
                <p>
                  All content on the Site — including text, graphics, logos, icons,
                  images, audio clips, and software — is the property of{" "}
                  <Em>Find Faster</Em> or its content suppliers and is protected by
                  applicable copyright, trademark, and other intellectual property laws.
                </p>
                <Ul items={[
                  "You may view and print content for personal, non-commercial use only.",
                  "You may not reproduce, distribute, modify, publicly display, or create derivative works without our prior written permission.",
                  "Tool logos and product names remain the property of their respective owners and are used for identification purposes only.",
                  "User-submitted content (e.g. contact form messages) grants us a limited license to use that content solely to respond to your enquiry.",
                ]} />
              </Section>

              {/* 7 */}
              <Section id="prohibited" title="Prohibited Conduct">
                <p>You agree not to:</p>
                <Ul items={[
                  "Use the Site for any unlawful purpose or in violation of any applicable law or regulation.",
                  "Attempt to gain unauthorized access to any part of the Site or its backend systems.",
                  "Inject malicious code, scripts, or attempt to exploit security vulnerabilities (XSS, SQL injection, etc.).",
                  "Scrape, crawl, or systematically copy Site content without written permission.",
                  "Impersonate any person or entity, or falsely claim affiliation with Find Faster.",
                  "Use the Site to transmit spam, phishing attempts, or any form of unsolicited communication.",
                  "Resell, redistribute, or share purchased digital products unless explicitly permitted by the product license.",
                  "Reverse engineer, decompile, or disassemble any software provided through the Site.",
                ]} />
              </Section>

              {/* 8 */}
              <Section id="third-party" title="Third-Party Links & Services">
                <p>
                  The Site contains links to external websites, tools, and services that
                  are not owned or controlled by Find Faster. We have no control over,
                  and assume no responsibility for, the content, privacy policies, or
                  practices of any third-party websites.
                </p>
                <p>
                  We strongly encourage you to review the terms and privacy policies of
                  any third-party services you visit. Listing a tool on Find Faster does
                  not constitute an endorsement of that tool.
                </p>
              </Section>

              {/* 9 */}
              <Section id="disclaimers" title="Disclaimers & Warranties">
                <p>
                  The Site and all its content are provided on an{" "}
                  <Em>"as is" and "as available"</Em> basis without any warranties of
                  any kind, either express or implied, including but not limited to:
                </p>
                <Ul items={[
                  "Warranties of merchantability, fitness for a particular purpose, or non-infringement.",
                  "That the Site will be uninterrupted, error-free, or free of viruses.",
                  "That any information on the Site is accurate, complete, or up to date.",
                  "Results obtained from using the Site will meet your expectations.",
                ]} />
                <p>
                  Tool reviews, comparisons, and rankings on Find Faster represent our
                  editorial opinion and are not a substitute for professional advice.
                  Always verify tool suitability for your specific use case.
                </p>
              </Section>

              {/* 10 */}
              <Section id="liability" title="Limitation of Liability">
                <p>
                  To the maximum extent permitted by applicable law, Find Faster, its
                  owners, employees, and affiliates shall not be liable for any indirect,
                  incidental, special, consequential, or punitive damages, including but
                  not limited to:
                </p>
                <Ul items={[
                  "Loss of profits, data, or goodwill.",
                  "Service interruptions or system failures.",
                  "Errors or inaccuracies in content.",
                  "Unauthorized access to or alteration of your data.",
                  "Any issues arising from your use of third-party products purchased via Hotmart.",
                ]} />
                <p>
                  Our total aggregate liability to you for any claim arising out of
                  these Terms shall not exceed the amount you paid us (if any) in the
                  12 months preceding the claim.
                </p>
              </Section>

              {/* 11 */}
              <Section id="indemnification" title="Indemnification">
                <p>
                  You agree to defend, indemnify, and hold harmless Find Faster and its
                  officers, directors, employees, and agents from and against any claims,
                  liabilities, damages, judgments, awards, losses, costs, or expenses
                  (including reasonable legal fees) arising out of or relating to your
                  violation of these Terms or your use of the Site.
                </p>
              </Section>

              {/* 12 */}
              <Section id="termination" title="Termination">
                <p>
                  We reserve the right to suspend or terminate your access to the Site
                  at our sole discretion, without notice, for conduct that we believe:
                </p>
                <Ul items={[
                  "Violates these Terms or any applicable law.",
                  "Is harmful to other users, third parties, or the reputation of Find Faster.",
                  "Involves fraudulent or abusive use of the refund or purchase system.",
                ]} />
                <p>
                  Upon termination, all provisions of these Terms which by their nature
                  should survive (intellectual property, disclaimers, liability limits,
                  indemnification) shall survive.
                </p>
              </Section>

              {/* 13 */}
              <Section id="changes" title="Changes to These Terms">
                <p>
                  We may modify these Terms at any time. When we do, we will update the{" "}
                  <Em>Last updated</Em> date above. Material changes will be communicated
                  via a notice on the Site. Your continued use of the Site after the
                  effective date of any revision constitutes your acceptance of the new
                  Terms.
                </p>
              </Section>

              {/* 14 */}
              <Section id="governing-law" title="Governing Law">
                <p>
                  These Terms shall be governed by and construed in accordance with the
                  laws of the jurisdiction in which Find Faster is established, without
                  regard to its conflict-of-law provisions. Any disputes shall be
                  resolved through good-faith negotiation first; if unresolved, through
                  binding arbitration or the courts of competent jurisdiction.
                </p>
                <p>
                  For EU/UK users, nothing in these Terms affects your statutory rights
                  as a consumer under applicable European or UK consumer protection law.
                </p>
              </Section>

              {/* 15 */}
              <Section id="contact" title="Contact Us">
                <p>
                  If you have questions or concerns about these Terms, please reach out:
                </p>
                <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2 not-italic">
                  <p><Em>Find Faster</Em></p>
                  <p>Email: <Em>support@findfaster.io</Em></p>
                  <p>Website: <Em>findfaster.com/contact</Em></p>
                </div>
                <p>
                  For purchase or payment disputes, contact Hotmart directly at{" "}
                  <Em>hotmart.com/support</Em>.
                </p>
              </Section>

              {/* Footer note */}
              <div className="bg-purple-500/5 border border-purple-500/20 rounded-2xl p-6 text-xs text-gray-500 leading-relaxed">
                <p className="font-bold text-purple-400 mb-2 uppercase tracking-widest text-[10px]">
                  Legal Notice
                </p>
                These Terms of Service were drafted to comply with applicable consumer
                protection laws including the <Em>EU Digital Services Act (DSA)</Em>,{" "}
                <Em>Brazilian Consumer Defense Code (CDC)</Em>, and standard
                e-commerce regulations. They govern the relationship between Find Faster
                and its users in respect of the digital services and products provided
                through this platform.
              </div>
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
