"use client";

import React from "react";
import { motion } from "framer-motion";

export default function FaqCard() {
  const faqs = [
    {
      question: "How long does it take?",
      answer:
        "5 days from start to finish - design, development, and deployment included.",
    },
    {
      question: "Do you provide revisions?",
      answer:
        "Yes, unlimited revisions until you're 100% satisfied with the final result.",
    },
    {
      question: "What's the payment process?",
      answer:
        "50% upfront to get started, 50% after final delivery and your approval.",
    },
    {
      question: "Can you deploy on my hosting?",
      answer:
        "Absolutely! Deployment is included in every package, on your hosting or ours.",
    },
    {
      question: "Why are your prices so affordable compared to agencies?",
      answer:
        "We run lean without big overheads - you get the same agency-level quality at a fraction of the cost.",
    },
  ];
  return (
    <section className=" ">
      <div className="px-4 py-16 md:p-[64px] lg:py-[120xp] lg:px-[240xp] space-y-6 ">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative bg-[#192420] rounded-xl p-6 flex flex-col items-start  gap-6  hover:bg-[radial-gradient(51.72%_51.72%_at_50%_92.16%,_rgba(31,255,165,0.2)_0%,_rgba(31,255,165,0.02)_100%)] transition-all duration-300"
          >  
            {/* Green Dot */}
            <div className="flex-shrink-0">
              <span className="w-3 h-3 bg-green-400 rounded-full block mt-1"></span>
            </div>

            {/* Text Content */}
           
              <h3 className="text-white-line font-semibold text-lg">
                {faq.question}
              </h3>
              <p className="text-line text-sm mt-1">{faq.answer}</p>
          
          </motion.div>
        ))}
      </div>
    </section>
  );
}
