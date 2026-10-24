import type { SVGProps } from "react";

export default function ZohoIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect width="24" height="24" rx="5" fill="#fff" />
      <path d="M6.9 9.1h6.05L6.6 14.5a.7.7 0 0 0-.16.45v.32c0 .38.31.68.69.68h7.4a.6.6 0 0 0 .6-.6v-1.02h-5.9l6.35-5.4a.7.7 0 0 0 .17-.46v-.32a.69.69 0 0 0-.69-.68H6.9a.6.6 0 0 0-.6.6v1.03Z" fill="#E42527" />
      <path d="M13.3 4.15h5.1c1.13 0 2.05.92 2.05 2.05v11.6c0 1.13-.92 2.05-2.05 2.05h-3.6a.55.55 0 0 1-.38-.93l4.9-5.14c.1-.1.16-.24.16-.39V11c0-.3-.25-.55-.55-.55h-4.1a.55.55 0 0 1-.55-.55V4.7c0-.3.25-.55.55-.55Z" fill="#226DB4" fillOpacity="0.9" />
    </svg>
  );
}
