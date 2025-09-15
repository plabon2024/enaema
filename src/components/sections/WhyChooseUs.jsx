"use client";
import { motion } from "framer-motion";


import BusinessTrustCard from "../Ui/BusinessTrustCard";
import useBreakpoint from "../useBreakpoint";

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: "/icons/RocketLaunch.png",
      title: "Proven Conversion Framework",
      description:
        "Designs based on 100+ tested layouts that actually convert visitors into customers.",
    },
    {
      id: 2,
      icon: "/icons/Palette.png",
      title: "Agency-Level Design",
      description:
        "Modern, premium, and tailored for your brand - without the agency price tag.",
    },
    {
      id: 3,
      icon: "/icons/Lightning.png",
      title: "5-Day Guaranteed Delivery",
      description:
        "With a highly professional team, we deliver on time, everytime.",
    },
    {
      id: 4,
      icon: "/icons/CurrencyDollar.png",
      title: "Transparent Pricing",
      description:
        "No hidden fees, just clear value. What you see is what you pay.",
    },
    {
      id: 5,
      icon: "/icons/ArrowsClockwise.png",
      title: "Revisions Until You're Happy",
      description:
        "We keep working until it's right. Your satisfaction is guaranteed.",
    },
    {
      id: 6,
      icon: "/icons/Trophy.png",
      title: "Results That Speak",
      description:
        "Our pages consistently outperform industry averages for conversions.",
    },
  ];
  const bp = useBreakpoint();

  // Variants for animations
  const variants =
    bp === "lg"
      ? {
          hidden: { opacity: 0, y: 100 }, // from bottom
          visible: { opacity: 1, y: 0 },
        }
      : bp === "md"
      ? {
          hidden: { opacity: 0, x: 100, y: 100 }, // from bottom-right
          visible: { opacity: 1, x: 0, y: 0 },
        }
      : {
          hidden: { opacity: 1, x: 0, y: 0 }, // sm = no animation
          visible: { opacity: 1, x: 0, y: 0 },
        };

  return (
    <motion.div
      className="group bg-gradient-to-b from-black to-[rgb(21,30,27)] 
                 text-center md:p-16 lg:p-[120px] space-y-12 p-12 overflow-hidden"
      initial="hidden"
      animate="hidden"
      whileHover={bp === "sm" ? "hidden" : "visible"} // disable hover on sm
    >
      {/* Title */}
      <motion.h1
        variants={variants}
        transition={{ duration: 0.8 , ease: "easeOut" }}
        className="text-4xl lg:text-[48px] font-medium text-center space-y-2 text-white-line"
      >
        Why Businesses <span className="text-bold-line">Trust Us</span> With Their Designs
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={variants}
        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        className="text-base text-line"
      >
        We combine proven conversion frameworks with agency-level design to
        deliver results that matter.
      </motion.p>

      {/* Cards */}
      <BusinessTrustCard features={features} variants={variants} bp={bp} />
    </motion.div>
  );
}
