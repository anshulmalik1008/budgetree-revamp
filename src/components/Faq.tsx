"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Plus } from "lucide-react";
import { useState } from "react";
import { EASE, Reveal, SectionTag, cn } from "./ui";

const FAQS = [
  {
    q: "What does Budgetree do?",
    a: "Budgetree is one platform for loyalty, rewards, gifting, payouts, APIs and business software. Businesses across India use it to reward employees, channel partners and customers - and to build their own fintech and business apps.",
  },
  {
    q: "Do reward recipients need to install an app?",
    a: "No. UPI rewards and QR cashback arrive as a link or a scan - recipients verify and get the money straight in their bank account. Gift cards are delivered by email or SMS.",
  },
  {
    q: "Is Budgetree secure and compliant?",
    a: "Budgetree is ISO/IEC 27001:2022 certified and a member of FACE, the RBI-recognised fintech self-regulatory organisation. Payouts run on connected banking from your own bank account, with maker-checker approvals and a full audit trail.",
  },
  {
    q: "Can we white-label the experience?",
    a: "Yes. Run it as a branded web portal, a mobile app, an embedded SDK inside your app, or through APIs with webhooks - your brand, your domain.",
  },
  {
    q: "How is pricing decided?",
    a: "Pricing depends on the products you use, your volumes and the scope of the programme. Share your requirement and we will send a proposal.",
  },
  {
    q: "How does Budgetree integrate with our systems?",
    a: "Through REST APIs with webhooks, an embeddable SDK or a white-label portal. Integrations for payments, payouts, bill payments, travel, gift cards and verification are ready-built, which shortens the rollout.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-base pb-24 sm:pb-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionTag index="09" label="FAQ" />
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight text-fg sm:text-5xl">
              Questions?{" "}
              <span className="bt-grad-text">
                Answered.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-sm leading-relaxed text-fg/60">
              Everything teams usually ask before switching. Still curious?
              Talk to our team - we reply within one business day.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <a
              href="/demo"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-line/15 px-6 py-3.5 font-display text-sm font-bold text-fg transition hover:border-acc/60 hover:bg-line/5"
            >
              <MessageCircle className="h-4 w-4 text-acc" />
              Chat with sales
            </a>
          </Reveal>
        </div>

        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors duration-300",
                    isOpen
                      ? "border-acc/40 bg-sunken/60"
                      : "border-line/10 bg-line/[0.03] hover:border-line/25"
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span className="font-display text-base font-bold text-fg sm:text-lg">
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={cn(
                        "grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors",
                        isOpen ? "bg-volt text-coal" : "bg-line/10 text-fg"
                      )}
                    >
                      <Plus className="h-5 w-5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                      >
                        <p className="px-5 pb-6 leading-relaxed text-fg/65 sm:px-6">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
