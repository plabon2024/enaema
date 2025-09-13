import { Grid } from "@radix-ui/themes";
import Image from "next/image";
import React from "react";

export default function BusinessTrustCard({ features }) {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-wrap container mx-auto justify-center items-center gap-4 md:gap-2  lg:gap-9 ">
        {features.map((feature, index) => (
          <div
            key={index}
            className="relative w-full h-auto md:w-[200px] md:h-[264px] lg:w-[376px] lg:h-[204px] border border-transparent hover:border-lime-500 bg-[rgb(21,30,27)] text-white text-start p-6 
        shadow-black  shadow-2xl overflow-hidden transition-all duration-300 rounded-lg
          before:absolute before:content-[''] before:w-80 before:h-80 before:rounded-full 
          before:opacity-0 before:blur-3xl before:bg-green-200 
          before:transition-opacity before:duration-300 before:ease-in-out
          before:-bottom-48 before:left-1/2 before:-translate-x-1/2
          hover:before:opacity-20"
          >
            {/* Icon */}
            <div className="flex items-center mb-6 relative z-10">
              <div className="p-2 w-12 h-12 flex items-center justify-center">
                <Image
                  src={feature.icon}
                  width={32}
                  height={32}
                  alt={feature.title}
                  className="w-12 h-12 object-contain"
                />
              </div>
            </div>

            {/* Title */}
            <h2 className="relative z-10 text-base font-semibold text-gray-200 mb-4">
              {feature.title}
            </h2>

            {/* Description */}
            <p className="relative z-10 text-gray-400 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
