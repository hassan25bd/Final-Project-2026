import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Wanderly",
  description: "Get in touch with the Wanderly team for booking help or partnership inquiries.",
};

const contactDetails = [
  { icon: MapPin, label: "Office", value: "142 Harbor View Road, Cox's Bazar, Bangladesh" },
  { icon: Phone, label: "Phone", value: "+880 123-456-7890" },
  { icon: Mail, label: "Email", value: "hello@wanderly.com" },
  { icon: Clock, label: "Support Hours", value: "Sun – Thu, 9:00 AM – 6:00 PM (GMT+6)" },
];

export default function ContactPage() {
  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold text-slate-900">Get in Touch</h1>
          <p className="mt-3 text-slate-500">
            Questions about a booking, a listing, or a partnership? Send us a message and we&apos;ll
            respond within 1-2 business days.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 sm:p-8">
            <ContactForm />
          </div>

          <div className="flex flex-col gap-4">
            {contactDetails.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-700">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
