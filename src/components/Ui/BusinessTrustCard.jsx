import Image from "next/image";

export default function BusinessTrustCard({ features }) {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-wrap container mx-auto justify-center items-center gap-4 md:gap-2  lg:gap-9 ">
        {features.map((feature, index) => (
          <div
            key={index}
            className="relative w-full h-auto md:w-[200px] md:h-[264px] lg:w-[376px] 
            lg:h-[204px] border border-transparent hover:border-[#1FFFA5] bg-[rgb(21,30,27)] text-white text-start p-6
           hover:bg-[radial-gradient(51.72%_51.72%_at_50%_92.16%,_rgba(31,255,165,0.2)_0%,_rgba(31,255,165,0.02)_100%)] transition-all duration-300 rounded-lg
      "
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
