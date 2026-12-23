"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView, type Variants } from "motion/react";
import { cn } from "./utility/cn";
import ContactsTableCard from "./components/contactsTableCard";
import CustomerTableCard from "./components/customerTableCard";
import CustomerProfileCard from "./components/customerProfileCard";
import AgentChatCard from "./components/agentChatCard";

export interface FeatureItem {
  id: string;
  title: React.ReactNode;
  description: string;
  card: React.ReactNode;
  cardWidth?: string;
  cardPosition?: "left" | "right";
}

// ── Motion Variants (shadcn/ui animation standards) ───────────────────────────

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

const textContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const textItemVariants: Variants = {
  hidden: (x: number) => ({
    opacity: 0,
    x,
    filter: "blur(6px)",
  }),
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: EASE_CURVE,
    },
  },
};

const cardMotionVariants: Variants = {
  hidden: (x: number) => ({
    opacity: 0,
    x,
    filter: "blur(6px)",
  }),
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      delay: 0.15, // Staggered: illustration arrives right after the title & subtitle
      ease: EASE_CURVE,
    },
  },
};

export interface FeatureRowProps extends Omit<FeatureItem, "id"> {
  className?: string;
}

export function FeatureRow({
  title,
  description,
  card,
  cardWidth = "w-150",
  cardPosition = "right",
  className,
}: FeatureRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(rowRef, { amount: 0.35, once: true });

  const isCardLeft = cardPosition === "left";

  // Subtle 10px translation:
  // Illustration on right: elements come from center (text: +10, card: -10)
  // Illustration on left: elements come to center from outside (card: -10, text: +10)
  const textInitialX = 10;
  const cardInitialX = -10;

  const textBlock = (
    <motion.div
      variants={textContainerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="flex h-full w-full flex-col items-start justify-center gap-4 p-6 sm:p-8 lg:p-10"
    >
      <motion.p
        custom={textInitialX}
        variants={textItemVariants}
        className="text-2xl font-medium tracking-tight text-balance text-zinc-800 sm:text-3xl lg:text-4xl"
      >
        {title}
      </motion.p>
      <motion.p
        custom={textInitialX}
        variants={textItemVariants}
        className="max-w-xl text-base font-normal leading-relaxed tracking-wide text-pretty text-zinc-600"
      >
        {description}
      </motion.p>
    </motion.div>
  );

  const cardBlock = (
    <div className="relative min-h-[340px] w-full overflow-hidden bg-zinc-100 sm:min-h-[420px] lg:min-h-0 lg:h-full">
      <Image
        alt=""
        aria-hidden="true"
        src="/background_image.webp"
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <motion.div
        custom={cardInitialX}
        variants={cardMotionVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="absolute inset-0 flex items-center justify-center p-4 sm:p-6"
      >
        <div className="origin-center scale-[0.46] sm:scale-[0.62] md:scale-[0.85] lg:scale-[0.72] xl:scale-[0.92]">
          <div className={cn("flex h-[440px] items-center", cardWidth)}>
            {React.isValidElement(card)
              ? React.cloneElement(
                  card as React.ReactElement<{ inView?: boolean }>,
                  { inView: isInView },
                )
              : card}
          </div>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div
      ref={rowRef}
      className={cn(
        "grid w-full grid-cols-1 overflow-hidden lg:h-[480px] lg:grid-cols-2 lg:grid-rows-1 lg:divide-x lg:divide-zinc-200",
        className,
      )}
    >
      {isCardLeft ? (
        <>
          <div className="order-2 lg:order-1 lg:h-full">{cardBlock}</div>
          <div className="order-1 border-b border-zinc-200 lg:order-2 lg:h-full lg:border-b-0">{textBlock}</div>
        </>
      ) : (
        <>
          <div className="order-1 border-b border-zinc-200 lg:h-full lg:border-b-0">{textBlock}</div>
          <div className="order-2 lg:h-full">{cardBlock}</div>
        </>
      )}
    </div>
  );
}

const features: FeatureItem[] = [
  {
    id: "contacts-table",
    title: (
      <>
        Consistent data
        <span className="text-zinc-700"> across your workspace,</span> always.
      </>
    ),
    description:
      "Automatically organize records, fill missing information, and keep your data consistent.",
    card: <ContactsTableCard />,
    cardWidth: "w-[600px]",
    cardPosition: "right",
  },
  {
    id: "customer-table",
    title: (
      <>
        Customer relations{" "}
        <span className="text-zinc-700">strengthen with better</span> context.
      </>
    ),
    description:
      "Get instant customer summaries, complete interaction history, email recaps, and meeting insights.",
    card: <CustomerTableCard />,
    cardWidth: "w-[600px]",
    cardPosition: "left",
  },
  {
    id: "customer-profile",
    title: (
      <>
        Informed decisions{" "}
        <span className="text-zinc-700">are shaped by</span> reliable data.
      </>
    ),
    description:
      "Keep customer records current with every interaction, preserving accurate context across your entire team.",
    card: <CustomerProfileCard />,
    cardWidth: "w-[560px]",
    cardPosition: "right",
  },
  {
    id: "agent-chat",
    title: (
      <>
        Decision clarity{" "}
        <span className="text-zinc-700">informed by intelligent</span> insights.
      </>
    ),
    description:
      "Ask anything about your business and get answers grounded in your CRM data and customer context.",
    card: <AgentChatCard />,
    cardWidth: "w-[560px]",
    cardPosition: "left",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="flex w-full scroll-mt-20 flex-col items-start justify-start">
      <div className="mx-auto mb-10 flex w-full max-w-3xl flex-col items-center gap-3 px-4 text-center sm:px-6">
        <p className="text-3xl font-medium tracking-tight text-balance text-zinc-700 sm:text-4xl lg:text-5xl">
          Grow with <span className="text-zinc-900">less to manage.</span>
        </p>
        <p className="max-w-2xl text-base font-normal leading-relaxed text-pretty text-zinc-600 sm:text-lg">
          AI handles the busywork across your CRM, so your team can focus on
          customers, deals, and growth.
        </p>
      </div>

      <div className="w-full divide-y divide-zinc-200 border-y border-zinc-200">
        {features.map((feature) => (
          <FeatureRow
            key={feature.id}
            title={feature.title}
            description={feature.description}
            card={feature.card}
            cardWidth={feature.cardWidth}
            cardPosition={feature.cardPosition}
          />
        ))}
      </div>
    </section>
  );
}
