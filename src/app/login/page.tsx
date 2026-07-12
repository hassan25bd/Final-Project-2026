import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log In — Wanderly",
  description: "Log in to your Wanderly account to book tours and manage your listings.",
};

export default function LoginPage() {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Image
          src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1974&auto=format&fit=crop"
          alt="Traveler with a backpack overlooking a mountain lake"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/40" />
      </div>
      <div className="flex items-center justify-center bg-slate-50 px-4 py-16">
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
