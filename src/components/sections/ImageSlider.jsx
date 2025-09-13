"use client";

import { motion } from "framer-motion";

export default function ImageMarquee() {
  const images = [
    "/assets/images/1.png",
    "/assets/images/2.png",
    "/assets/images/3.png",
    "/assets/images/4.png",
    "/assets/images/5.png",
  ];

  return (
    <div className="overflow-hidden relative">
      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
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

      {/* Marquee Animation */}
      <motion.div
        className="flex gap-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "linear",
        }}
        style={{ width: "max-content" }}
      >
        {images.concat(images).map((src, i) => (
          <motion.img
            key={i}
            src={src}
            alt={`marquee-${i}`}
            className="h-60 md:h-[470px] object-cover rounded-lg flex-shrink-0"
          
            transition={{ type: "spring", stiffness: 300 }}
          />
        ))}
      </motion.div>
    </div>
  );
}
