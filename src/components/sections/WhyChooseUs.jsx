import React from "react";
import BusinessTrustCard from "../Ui/BusinessTrustCard";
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

export default function WhyChooseUs() {
  return (
    <div className="bg-gradient-to-b from-black to-[rgb(21,30,27)] text-center md:p-16 lg:p-[120px] space-y-12 p-12">
      <div>
        <h1 className="text-4xl  lg:text-[48px] font-bold text-center space-y-2 ">
          Why Businesses <span>Trust Us</span> With Their Designs
        </h1>
        <p className="text-base">
          We combine proven conversion frameworks with agency-level design to
          deliver results that matter.
        </p>
      </div>
      <BusinessTrustCard features={features}></BusinessTrustCard>
    </div>
  );
}
