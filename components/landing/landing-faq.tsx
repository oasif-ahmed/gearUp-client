"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

const questions = [
  {
    q: "Is every item inspected before it goes out?",
    a: "Yes. Every piece of gear is checked, cleaned, and functionally tested by a verified provider before pickup or delivery. You get a condition note with your booking so you know exactly what is arriving.",
  },
  {
    q: "What does a rental actually cost?",
    a: "Each listing shows its day rate, deposit, and any optional add-ons up front. There are no hidden fees at checkout — you see the full total before you confirm your dates.",
  },
  {
    q: "Can I extend a rental if a shoot runs long?",
    a: "You can request an extension from your customer portal any time before the return window closes. We confirm availability with the provider and update your invoice automatically.",
  },
  {
    q: "Do you deliver, or do I have to pick up?",
    a: "Both. Choose a pickup point from the listing, or add doorstep delivery at checkout. Most orders in the metro area arrive the morning of your rental date.",
  },
  {
    q: "What happens if something breaks on set?",
    a: "Contact support from the portal and we route it to the provider immediately. Normal wear is covered; accidental damage is handled through the deposit with a clear, written assessment.",
  },
  {
    q: "How do deposits and payments work?",
    a: "A refundable hold is placed when you book and released after the gear is returned in the condition noted at checkout. Major cards, wallet payments, and approved business invoicing are supported.",
  },
];

export default function LandingFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-[#141615]/15">
      {questions.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-[#141615]/15">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium tracking-[-0.02em] text-[#141615] transition-opacity hover:opacity-60 sm:text-xl"
            >
              <span>{item.q}</span>
              <Plus
                className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-45" : "rotate-0"
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 text-base leading-relaxed text-[#141615]/65">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
