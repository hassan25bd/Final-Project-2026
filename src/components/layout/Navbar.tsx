"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Compass, Menu, X, LogOut, UserCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { useAuth } from "@/components/auth/AuthProvider";
import { NAV_LINKS_LOGGED_IN, NAV_LINKS_LOGGED_OUT, APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/cn";

export function Navbar() {
  const { user, logout, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const links = user ? NAV_LINKS_LOGGED_IN : NAV_LINKS_LOGGED_OUT;

  const handleLogout = async () => {
    await logout();
    setOpen(false);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-teal-700">
          <Compass size={26} strokeWidth={2.2} />
          <span className="text-lg font-bold tracking-tight text-slate-900">{APP_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {!loading && !user && (
            <>
              <Link
                href="/login"
                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                Log In
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
              >
                Sign Up
              </Link>
            </>
          )}
          {!loading && user && (
            <div className="flex items-center gap-3">
              <Link
                href="/profile"
                className={cn(
                  "flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-medium transition-colors",
                  pathname === "/profile"
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-700 hover:bg-slate-100"
                )}
              >
                <UserCircle size={18} className="text-teal-700" />
                {user.name.split(" ")[0]}
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <LogOut size={15} />
                Logout
              </button>
            </div>
          )}
        </div>

        <button
          className="text-slate-700 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium",
                  pathname === link.href ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-100"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
              {!loading && !user && (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-center text-sm font-medium text-slate-600 hover:bg-slate-100"
                  >
                    Log In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="rounded-xl bg-teal-700 px-3 py-2.5 text-center text-sm font-medium text-white hover:bg-teal-800"
                  >
                    Sign Up
                  </Link>
                </>
              )}
              {!loading && user && (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium",
                      pathname === "/profile" ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    <UserCircle size={16} />
                    My Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    <LogOut size={15} />
                    Logout
                  </button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
