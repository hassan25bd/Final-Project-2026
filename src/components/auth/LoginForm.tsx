"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles, ShieldCheck } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { loginSchema, type LoginInput } from "@/lib/validators";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DEMO_USER, DEMO_ADMIN } from "@/lib/constants";

export function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/";
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginInput) => {
    setServerError("");
    const { error } = await login(values.email, values.password);
    if (error) {
      setServerError(error);
      return;
    }
    router.push(redirect);
  };

  const fillDemo = async (creds: { email: string; password: string }) => {
    setValue("email", creds.email);
    setValue("password", creds.password);
    setServerError("");
    const { error } = await login(creds.email, creds.password);
    if (error) {
      setServerError(error);
      return;
    }
    router.push(redirect);
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
      <p className="mt-1 text-sm text-slate-500">Log in to book tours and manage your listings.</p>

      <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => fillDemo(DEMO_USER)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2.5 text-xs font-semibold text-teal-700 hover:bg-teal-100"
        >
          <Sparkles size={14} /> Try Demo User
        </button>
        <button
          type="button"
          onClick={() => fillDemo(DEMO_ADMIN)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2.5 text-xs font-semibold text-orange-600 hover:bg-orange-100"
        >
          <ShieldCheck size={14} /> Try Demo Admin
        </button>
      </div>

      <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        or continue with email
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password")}
        />
        {serverError && <p className="text-sm text-red-600">{serverError}</p>}
        <Button type="submit" loading={isSubmitting} fullWidth>
          Log In
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-semibold text-teal-700 hover:text-teal-800">
          Sign up
        </Link>
      </p>
    </div>
  );
}
