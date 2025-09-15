import Image from "next/image";
import React from "react";

export default function TopLogo() {
  return (
    <div className=" relative -top-10 md:-top-[101px] h-[130px] md:h-[252px] w-[270px] md:w-[520px] lg:w-[816px] mx-auto flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-[#1FFFA5] blur-[178.1px] md:blur-[351px]"></div>
      {/* Logo */}
      <Image
        src="/icons/Logo.svg"
        alt="logo"
        width={120}
        height={27}
        className="z-50 top-[24px] relative"
      />
    </div>

  );
}
