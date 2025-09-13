"use client";

import { Badge } from "@radix-ui/themes";
import { motion } from "framer-motion";

export default function PortfoloCard() {
  const images = [
    "/assets/images/image26.png",
    "/assets/images/image27.png",
    "/assets/images/image28.png",
  ];

  return (
    <div className="overflow-hidden relative">
      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-20 pointer-events-none hidden md:flex"
        style={{
          background: `linear-gradient(
            90deg,
            rgba(0,0,0,1) 0%,
            rgba(0,0,0,0) 40%,
            rgba(0,0,0,0) 60%,
            rgba(0,0,0,1) 100%
          )`,
        }}
      ></div>
      <div className="flex flex-col gap-6 md:hidden">
        {images.map((src, i) => (
          <div key={i} className=" flex flex-col  p-3 ">
            <img
              src={src}
              alt={`static-${i}`}
              className="h-60 w-full object-contain rounded-lg flex-shrink-0 "
            />
            <div className="flex flex-col gap-3 p-3">
              <h1>Heading</h1>
              <div className="flex flex-col gap-2">
                <span className="bg-white me-auto">Lorem ipsum dolo</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Marquee Animation */}
      <motion.div
        className="hidden md:flex gap-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut",
        }}
        style={{ width: "max-content" }}
      >
        {images.concat(images).map((src, i) => (
          <div className="p-3">
            <motion.img
              key={i}
              src={src}
              alt={`marquee-${i}`}
              className="h-60 md:h-[470px] object-cover rounded-lg flex-shrink-0"
              transition={{ type: "spring", stiffness: 300 }}
            />
            <div className="flex justify-between p-3 ">
              <h1>Heading</h1>
              <div className="flex flex-col gap-2">
                <Badge color="green">Complete</Badge>
                <Badge color="green">Complete</Badge>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
