import { site } from "@/lib/site";

/** Gift box with a kolam-dot frame: the brand mark. */
export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="12" fill="#13293d" />
      <g fill="#e8a33d" opacity="0.55">
        <circle cx="8" cy="8" r="1.6" /><circle cx="40" cy="8" r="1.6" />
        <circle cx="8" cy="40" r="1.6" /><circle cx="40" cy="40" r="1.6" />
        <circle cx="24" cy="6" r="1.3" /><circle cx="6" cy="24" r="1.3" /><circle cx="42" cy="24" r="1.3" />
      </g>
      <path d="M24 19.5c-1.8-5-8.5-6.6-8.5-2.6 0 2.6 5 2.6 8.5 2.6z" fill="#fbf7f0" />
      <path d="M24 19.5c1.8-5 8.5-6.6 8.5-2.6 0 2.6-5 2.6-8.5 2.6z" fill="#fbf7f0" />
      <rect x="12" y="19.5" width="24" height="6.5" rx="1.5" fill="#e8a33d" />
      <rect x="14" y="26" width="20" height="14" rx="1.5" fill="#f3c06a" />
      <rect x="22" y="19.5" width="4" height="20.5" fill="#fbf7f0" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  const [first, ...rest] = site.name.split(" ");
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-display text-xl font-semibold tracking-tight ${light ? "text-white" : ""}`}>
        {first} <span className="text-marigold-dark">{rest.join(" ")}</span>
      </span>
    </span>
  );
}
