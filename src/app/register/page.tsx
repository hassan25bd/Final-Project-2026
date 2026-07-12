import type { Metadata } from "next";
import Image from "next/image";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Sign Up — Wanderly",
  description: "Create a free Wanderly account to book tours and list your own packages.",
};

export default function RegisterPage() {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-2">
      <div className="flex items-center justify-center bg-slate-50 px-4 py-16">
        <RegisterForm />
      </div>
      <div className="relative hidden lg:block">
        <Image
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
          alt="Sunrise over mountain peaks"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/40" />
      </div>
    </div>
  );
}
