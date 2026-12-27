import { SectionHeadingReveal } from "@/components/animations/RevealText";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for AAVASA Interio website and consultation services.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-14 text-[var(--ink-light)] sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            Legal & Compliance
          </p>
          <SectionHeadingReveal
            text="Privacy Policy"
            className="font-display mt-3 text-4xl font-normal text-white sm:text-5xl"
          />
          <p className="mt-2 text-xs text-[var(--ink-light-muted)]">Last updated: December 2026</p>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-5 text-sm leading-relaxed text-[var(--ink-muted)] sm:px-8 sm:text-base">
          <div>
            <h2 className="font-display text-2xl font-normal text-[var(--ink)]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you book a consultation, submit a cost estimate, or contact AAVASA
              Interio, we collect your name, phone number, email address (if provided),
              city/locality, property type, and project preferences solely to prepare
              design proposals and coordinate site visits.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-[var(--ink)]">
              2. How We Use Your Data
            </h2>
            <p className="mt-2">
              Your enquiry details are used strictly by the AAVASA Interio design and
              execution team to schedule consultations, prepare Bills of Quantities
              (BOQ), and share relevant 3D concepts. We never sell or rent client
              contact information to third-party lead brokers.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-[var(--ink)]">
              3. Data Security & Retention
            </h2>
            <p className="mt-2">
              Enquiry records are stored securely with authenticated studio-only access.
              You may request correction or deletion of your contact records at any
              time by writing to studio@aavasainterio.com.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
