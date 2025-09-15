"use client";

import { Badge } from "@radix-ui/themes";
import { motion } from "framer-motion";

export default function PortfoloCard() {
  const images = [
    { id: 1, src: "/assets/images/image26.png", title: "Sunshine" },
    { id: 2, src: "/assets/images/image27.png", title: "Flowpilot" },
    { id: 3, src: "/assets/images/image28.png", title: "GrowthSummit" },
  ];
  const marqueeImages = [
    ...images,
    ...images.map((img) => ({ ...img, id: img.id + images.length })),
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
        {images.map((image) => (
          <div key={image.id} className=" flex flex-col  p-3 ">
            <img
              src={image.src}
              alt={image.title}
              className="h-60 w-full object-contain rounded-lg flex-shrink-0 "
            />
            <div className="flex flex-col  p-3 ">
              <h1 className="font-bold text-start text-2xl text-[#F5F5F5]">
                {image.title}
              </h1>
              <div className="flex flex-col gap-2 ">
                <p className="flex gap-0.5 justify-center items-center w-fit rounded-full py-2 px-2 bg-[#003D25]">
                  <svg
                    width="17"
                    height="16"
                    viewBox="0 0 17 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.0306 5.03057L7.0306 13.0306C6.96092 13.1005 6.87813 13.156 6.78696 13.1938C6.6958 13.2317 6.59806 13.2512 6.49935 13.2512C6.40064 13.2512 6.3029 13.2317 6.21173 13.1938C6.12057 13.156 6.03778 13.1005 5.9681 13.0306L2.4681 9.53057C2.39833 9.4608 2.34299 9.37798 2.30524 9.28683C2.26748 9.19568 2.24805 9.09798 2.24805 8.99932C2.24805 8.90066 2.26748 8.80296 2.30524 8.71181C2.34299 8.62066 2.39833 8.53783 2.4681 8.46807C2.53786 8.3983 2.62069 8.34296 2.71184 8.30521C2.80299 8.26745 2.90069 8.24802 2.99935 8.24802C3.09801 8.24802 3.19571 8.26745 3.28686 8.30521C3.37801 8.34296 3.46083 8.3983 3.5306 8.46807L6.49997 11.4374L13.9693 3.96932C14.1102 3.82842 14.3013 3.74927 14.5006 3.74927C14.6999 3.74927 14.891 3.82842 15.0318 3.96932C15.1727 4.11021 15.2519 4.30131 15.2519 4.50057C15.2519 4.69983 15.1727 4.89092 15.0318 5.03182L15.0306 5.03057Z"
                      fill="#1FFFA5"
                    />
                  </svg>
                  <span className="text-[#B2B2B2] text-sm">
                    20% high conversion than average in first week
                  </span>
                </p>
                <p className="flex gap-0.5 justify-center items-center rounded-full w-fit py-2 px-2 bg-[#003D25]">
                  <svg
                    width="17"
                    height="16"
                    viewBox="0 0 17 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.0306 5.03057L7.0306 13.0306C6.96092 13.1005 6.87813 13.156 6.78696 13.1938C6.6958 13.2317 6.59806 13.2512 6.49935 13.2512C6.40064 13.2512 6.3029 13.2317 6.21173 13.1938C6.12057 13.156 6.03778 13.1005 5.9681 13.0306L2.4681 9.53057C2.39833 9.4608 2.34299 9.37798 2.30524 9.28683C2.26748 9.19568 2.24805 9.09798 2.24805 8.99932C2.24805 8.90066 2.26748 8.80296 2.30524 8.71181C2.34299 8.62066 2.39833 8.53783 2.4681 8.46807C2.53786 8.3983 2.62069 8.34296 2.71184 8.30521C2.80299 8.26745 2.90069 8.24802 2.99935 8.24802C3.09801 8.24802 3.19571 8.26745 3.28686 8.30521C3.37801 8.34296 3.46083 8.3983 3.5306 8.46807L6.49997 11.4374L13.9693 3.96932C14.1102 3.82842 14.3013 3.74927 14.5006 3.74927C14.6999 3.74927 14.891 3.82842 15.0318 3.96932C15.1727 4.11021 15.2519 4.30131 15.2519 4.50057C15.2519 4.69983 15.1727 4.89092 15.0318 5.03182L15.0306 5.03057Z"
                      fill="#1FFFA5"
                    />
                  </svg>
                  <span className="text-[#B2B2B2] text-sm">
                    {" "}
                    Clean and modern design with clear CTA
                  </span>
                </p>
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
          ease: "linear",
        }}
        style={{ width: "max-content" }}
      >
        {marqueeImages.map((image) => (
          <div key={image.id} className="p-3">
            <motion.img
              src={image.src}
              alt={image.title}
              
              className="h-60 md:h-[470px] object-cover rounded-lg flex-shrink-0 "
              transition={{ type: "spring", stiffness: 300 }}
            />
            <div className="flex justify-between p-3 ">
              <h1 className="font-bold text-2xl text-[#F5F5F5]">
                {image.title}
              </h1>
              <div className="flex flex-col gap-2">
                <p className="flex gap-0.5 justify-center items-center w-fit rounded-full py-2 px-4 bg-[#003D25]">
                  <svg
                    width="17"
                    height="16"
                    viewBox="0 0 17 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.0306 5.03057L7.0306 13.0306C6.96092 13.1005 6.87813 13.156 6.78696 13.1938C6.6958 13.2317 6.59806 13.2512 6.49935 13.2512C6.40064 13.2512 6.3029 13.2317 6.21173 13.1938C6.12057 13.156 6.03778 13.1005 5.9681 13.0306L2.4681 9.53057C2.39833 9.4608 2.34299 9.37798 2.30524 9.28683C2.26748 9.19568 2.24805 9.09798 2.24805 8.99932C2.24805 8.90066 2.26748 8.80296 2.30524 8.71181C2.34299 8.62066 2.39833 8.53783 2.4681 8.46807C2.53786 8.3983 2.62069 8.34296 2.71184 8.30521C2.80299 8.26745 2.90069 8.24802 2.99935 8.24802C3.09801 8.24802 3.19571 8.26745 3.28686 8.30521C3.37801 8.34296 3.46083 8.3983 3.5306 8.46807L6.49997 11.4374L13.9693 3.96932C14.1102 3.82842 14.3013 3.74927 14.5006 3.74927C14.6999 3.74927 14.891 3.82842 15.0318 3.96932C15.1727 4.11021 15.2519 4.30131 15.2519 4.50057C15.2519 4.69983 15.1727 4.89092 15.0318 5.03182L15.0306 5.03057Z"
                      fill="#1FFFA5"
                    />
                  </svg>
                  <span className="text-[#B2B2B2]">
                    20% high conversion than average in first week
                  </span>
                </p>
                <p className="flex gap-0.5 justify-center items-center rounded-full w-fit py-2 px-4 bg-[#003D25]">
                  <svg
                    width="17"
                    height="16"
                    viewBox="0 0 17 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.0306 5.03057L7.0306 13.0306C6.96092 13.1005 6.87813 13.156 6.78696 13.1938C6.6958 13.2317 6.59806 13.2512 6.49935 13.2512C6.40064 13.2512 6.3029 13.2317 6.21173 13.1938C6.12057 13.156 6.03778 13.1005 5.9681 13.0306L2.4681 9.53057C2.39833 9.4608 2.34299 9.37798 2.30524 9.28683C2.26748 9.19568 2.24805 9.09798 2.24805 8.99932C2.24805 8.90066 2.26748 8.80296 2.30524 8.71181C2.34299 8.62066 2.39833 8.53783 2.4681 8.46807C2.53786 8.3983 2.62069 8.34296 2.71184 8.30521C2.80299 8.26745 2.90069 8.24802 2.99935 8.24802C3.09801 8.24802 3.19571 8.26745 3.28686 8.30521C3.37801 8.34296 3.46083 8.3983 3.5306 8.46807L6.49997 11.4374L13.9693 3.96932C14.1102 3.82842 14.3013 3.74927 14.5006 3.74927C14.6999 3.74927 14.891 3.82842 15.0318 3.96932C15.1727 4.11021 15.2519 4.30131 15.2519 4.50057C15.2519 4.69983 15.1727 4.89092 15.0318 5.03182L15.0306 5.03057Z"
                      fill="#1FFFA5"
                    />
                  </svg>
                  <span className="text-[#B2B2B2]">
                    {" "}
                    Clean and modern design with clear CTA
                  </span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
