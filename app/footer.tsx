import React from "react";
import Link from "next/link";

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "Features", href: "#features" },
      { label: "Intelligent Pipeline", href: "#pipeline" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="company" className="w-full scroll-mt-20 bg-zinc-100">
      <div className="mx-auto w-full max-w-7xl border-x border-t border-zinc-200 bg-zinc-100">
        <div className="flex w-full flex-col lg:flex-row lg:justify-between">
          {/* Left: Brand & Tagline */}
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:min-h-full lg:flex-1">
            <div className="flex flex-col gap-3">
              <Link
                href="/"
                className="flex w-fit cursor-pointer items-center gap-2 select-none"
                aria-label="Lattice home"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 36 40"
                  fill="none"
                  aria-hidden="true"
                >
                  <g id="logomark">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0 15V31H5C5.52527 31 6.04541 31.1035 6.53076 31.3045C7.01599 31.5055 7.45703 31.8001 7.82837 32.1716C8.19983 32.543 8.49451 32.984 8.69556 33.4693C8.89648 33.9546 9 34.4747 9 35V40H21L36 25V9H31C30.4747 9 29.9546 8.89655 29.4692 8.69553C28.984 8.49451 28.543 8.19986 28.1716 7.82843C27.8002 7.457 27.5055 7.01602 27.3044 6.53073C27.1035 6.04544 27 5.5253 27 5V0H15L0 15ZM17 30H10V19L19 10H26V21L17 30Z"
                      fill="currentColor"
                      className="text-zinc-900"
                    />
                  </g>
                </svg>
                <span className="text-2xl font-black text-zinc-900">
                  La<span className="mr-px tracking-wide italic">tt</span>ice
                </span>
              </Link>

              <p className="max-w-xs text-sm leading-relaxed text-zinc-600">
                The Agentic Era of CRMs
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-zinc-600">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>All systems operational</span>
            </div>
          </div>

          {/* Right: Link columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-zinc-200 p-6 sm:grid-cols-3 sm:p-8 lg:w-auto lg:border-t-0 lg:border-l">
            {footerColumns.map((column) => (
              <div key={column.title} className="min-w-0">
                <p className="text-sm font-medium text-zinc-900">{column.title}</p>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-zinc-600 transition-colors duration-150 hover:text-zinc-950"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-full items-center justify-center border-t border-zinc-200 px-4 py-4 text-center text-sm text-zinc-500">
          © 2026 Lattice. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
