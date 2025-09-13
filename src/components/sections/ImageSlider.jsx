"use client";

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
      {/* Gradient overlay */}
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

      {/* Marquee */}
      <div className="flex animate-marquee gap-4">
        {images.concat(images).map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`marquee-${i}`}
            className="h-60 md:h-[470px] object-cover rounded-lg flex-shrink-0"
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          1% {
            transform: translateX(0); /* First frame instant */
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 10s linear infinite;
          animation-delay: 0.1s; /* small delay before scrolling */
          animation-timing-function: linear;
        }
      `}</style>
    </div>
  );
}
