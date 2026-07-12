import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms — Wanderly",
  description: "Read Wanderly's privacy policy and terms of service.",
};

export default function PrivacyPage() {
  return (
    <div className="py-10 sm:py-14">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-400">Last updated: January 1, 2026</p>

        <div className="mt-8 flex flex-col gap-8 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">1. Information We Collect</h2>
            <p>
              When you create a Wanderly account, we collect your name, email address and a securely
              hashed password. When you book a tour, we store the travel date, number of travelers and
              the tour selected against your account so you can view your booking history.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">2. How We Use Your Information</h2>
            <p>
              We use your information to operate your account, process bookings, respond to support
              requests submitted through the Contact page, and — if you opt in — send newsletter emails
              about new tours and offers. We do not sell your personal information to third parties.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">3. Cookies & Sessions</h2>
            <p>
              Wanderly uses a single essential cookie to keep you signed in securely. This cookie is
              required for the site to function and is not used for advertising or cross-site tracking.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">4. Your Rights</h2>
            <p>
              You can request a copy of the data we hold about you, ask us to correct inaccurate details,
              or request deletion of your account at any time by contacting hello@wanderly.com.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">5. Data Retention & Security</h2>
            <p>
              Passwords are hashed and never stored in plain text. Account and booking data is retained
              for as long as your account remains active, or as required to resolve disputes and enforce
              our agreements.
            </p>
          </section>
        </div>

        <hr className="my-12 border-slate-200" />

        <h2 id="terms" className="scroll-mt-24 text-3xl font-bold text-slate-900">
          Terms of Service
        </h2>
        <p className="mt-2 text-sm text-slate-400">Last updated: January 1, 2026</p>

        <div className="mt-8 flex flex-col gap-8 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">1. Using Wanderly</h2>
            <p>
              By creating an account you agree to provide accurate information and to use Wanderly only
              for lawful purposes. You are responsible for keeping your login credentials confidential.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">2. Listing a Tour</h2>
            <p>
              Users who list a tour package are responsible for the accuracy of the information provided,
              including pricing, availability and itinerary details. Wanderly reserves the right to remove
              listings that are misleading, incomplete or violate these terms.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">3. Bookings</h2>
            <p>
              A booking made through Wanderly reserves your place on the selected departure date, subject
              to availability. Rescheduling and cancellation terms are outlined on our FAQ page.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">4. Limitation of Liability</h2>
            <p>
              Wanderly connects travelers with tour operators but is not itself the operator of the tours
              listed. We are not liable for the acts or omissions of independent tour operators, though we
              will assist in resolving disputes wherever possible.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">5. Changes to These Terms</h2>
            <p>
              We may update these terms from time to time. Continued use of Wanderly after changes are
              posted constitutes acceptance of the updated terms.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
