"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

const REST_STYLE: CSSProperties = {
  transform: "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
  transition: "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
};

export function TiltCard({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [style, setStyle] = useState<CSSProperties>(REST_STYLE);
  const [glare, setGlare] = useState<CSSProperties>({ opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 18;
    const rotateX = (0.5 - py) * 18;

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
      transition: "transform 0.08s linear",
    });
    setGlare({
      opacity: 1,
      background: `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.35), transparent 55%)`,
      transition: "opacity 0.15s ease-out",
    });
  };

  const handleMouseLeave = () => {
    setStyle(REST_STYLE);
    setGlare({ opacity: 0, transition: "opacity 0.5s ease" });
  };

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ...style, willChange: "transform", transformStyle: "preserve-3d" }}
      className={cn("group relative block overflow-hidden rounded-2xl shadow-sm", className)}
    >
      {children}
      <div className="pointer-events-none absolute inset-0" style={glare} />
    </Link>
  );
}
