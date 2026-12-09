export type SocialId =
  | "twitter"
  | "instagram"
  | "linkedin"
  | "behance"
  | "dribbble";

export default function SocialIcon({
  id,
  size = 14,
  className = "",
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  switch (id) {
    case "twitter":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "behance":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M8.2 11.4c1-.5 1.5-1.4 1.5-2.5 0-2.1-1.6-3.2-4.1-3.2H1v12.5h4.9c2.7 0 4.5-1.3 4.5-3.7 0-1.6-.8-2.7-2.2-3.1zM3.6 7.8h1.8c1.1 0 1.8.5 1.8 1.4s-.7 1.4-1.8 1.4H3.6V7.8zm2 8.3H3.6v-3.2h2.1c1.3 0 2 .6 2 1.6s-.7 1.6-2.1 1.6zM15.1 7h5v1.6h-5V7zm2.5 2.7c-2.8 0-4.7 2-4.7 4.9s1.8 4.8 4.8 4.8c2.1 0 3.7-1 4.3-2.8h-2.3c-.3.6-1 1-1.9 1-1.3 0-2.1-.8-2.2-2.2h6.7c.1-.3.1-.7.1-1 0-2.8-1.9-4.7-4.8-4.7zm-2.1 3.9c.2-1.2 1-1.9 2.1-1.9 1.2 0 1.9.7 2.1 1.9h-4.2z" />
        </svg>
      );
    case "dribbble":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
          <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
          <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
        </svg>
      );
    default:
      return null;
  }
}
