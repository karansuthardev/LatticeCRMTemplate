"use client";

import Image from "next/image";
import DashboardV2 from "./components/dashboard_v2";
import BrandLogoGrid from "./components/brandLogoGrid";
import Button from "./components/button";

export default function HeroSection() {
  return (
    <section className="flex w-full flex-col items-center pt-16 sm:pt-24 lg:pt-32">
      <a
        href="#features"
        className="inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-zinc-300 bg-zinc-50 px-4 py-1.5 text-center text-xs font-medium text-zinc-700 shadow-sm transition-colors duration-150 hover:bg-zinc-100 sm:text-sm"
      >
        <span className="min-w-0 truncate">Just shipped Automated Follow-ups</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          color="currentColor"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          aria-hidden="true"
        >
          <path d="M9 6.65032C9 6.65032 15.9383 6.10759 16.9154 7.08463C17.8924 8.06167 17.3496 15 17.3496 15M16.5 7.5L6.5 17.5"></path>
        </svg>
      </a>

      <h1 className="mt-8 max-w-5xl px-4 text-center text-4xl font-medium tracking-tighter text-balance text-zinc-700 sm:mt-12 sm:px-6 sm:text-5xl lg:text-6xl">
        The <span className="text-zinc-900">Agentic Era</span> of CRMs
      </h1>
      <p className="mt-4 max-w-2xl px-4 text-center text-base font-medium leading-relaxed tracking-wide text-balance text-zinc-600 sm:px-6 sm:text-lg">
        Agentic CRM that keeps your customer data organized, your pipeline
        moving, and routine work handled.
      </p>

      <div className="mt-8 flex w-full flex-col gap-3 px-4 sm:mt-10 sm:w-auto sm:flex-row sm:px-0">
        <Button variant="secondary" className="w-full sm:w-auto">
          Sign in
        </Button>
        <Button variant="primary" className="w-full sm:w-auto">
          Try a Demo
        </Button>
      </div>

      <div className="relative mt-12 w-full overflow-hidden border-y border-zinc-200 sm:mt-16 lg:mt-20">
        <div className="relative h-[280px] w-full sm:h-[420px] md:h-[480px] lg:h-[720px]">
          <Image
            src="/background_image.webp"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />

          <div className="absolute inset-0 z-20 flex items-start justify-center overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:items-center lg:px-8">
            <div className="w-[1100px] shrink-0 [zoom:0.26] min-[360px]:[zoom:0.3] min-[420px]:[zoom:0.34] sm:[zoom:0.52] md:[zoom:0.62] lg:[zoom:0.86] xl:[zoom:1]">
              <DashboardV2 className="shadow-2xl" />
            </div>
          </div>
        </div>
      </div>

      <BrandLogoGrid />
    </section>
  );
}
