import React from "react";
import Button from "./components/button";

export default function CtaSection() {
  return (
    <section id="pricing" className="flex w-full scroll-mt-20 flex-col items-center justify-center px-4 pb-20 text-center sm:px-6 sm:pb-28 lg:pb-36">
      <h2 className="max-w-3xl text-3xl font-medium tracking-tight text-balance text-zinc-700 sm:text-4xl lg:text-5xl">
        Let your CRM <span className="text-zinc-900">do more.</span>
      </h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
        Spend less time managing records and more time closing the right deals.
      </p>

      <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
        <Button variant="secondary" href="#pricing" className="w-full sm:w-auto">
          See Pricing
        </Button>
        <Button variant="primary" href="#demo" className="w-full sm:w-auto">
          Try a Demo
        </Button>
      </div>
    </section>
  );
}
