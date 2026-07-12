type IconProps = { size?: number; className?: string };

export function FacebookIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.75h2.6l.4-3.02h-3v-1.93c0-.87.24-1.47 1.5-1.47h1.6V4.14C15.87 4.06 14.94 4 13.85 4c-2.28 0-3.85 1.39-3.85 3.94v2.29H7.4v3.02h2.6V21h3.5Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TwitterIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.9 3h3.1l-6.77 7.73L23.2 21h-6.23l-4.88-6.38L6.5 21H3.4l7.24-8.27L2.8 3h6.38l4.4 5.83L18.9 3Zm-1.09 16.17h1.72L7.29 4.73H5.44l12.37 14.44Z" />
    </svg>
  );
}

export function YoutubeIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12s0-3.14-.4-4.66a2.79 2.79 0 0 0-1.96-1.97C18.13 5 12 5 12 5s-6.13 0-7.64.37A2.79 2.79 0 0 0 2.4 7.34C2 8.86 2 12 2 12s0 3.14.4 4.66a2.79 2.79 0 0 0 1.96 1.97C5.87 19 12 19 12 19s6.13 0 7.64-.37a2.79 2.79 0 0 0 1.96-1.97C22 15.14 22 12 22 12Zm-11.8 3.02V8.98L15.5 12l-5.3 3.02Z" />
    </svg>
  );
}
