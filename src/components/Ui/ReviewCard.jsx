"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    stars: 5,
    text: "They delivered a landing page better than agencies charging 10x more. My conversion rate doubled within the first week!",
    name: "Sarah Johnson",
    role: "SaaS Founder",
    image: "/assets/images/user1.png",
  },
  {
    id: 2,
    stars: 5,
    text: "Fast, reliable, and professional. My conversions doubled and I'm getting more quality leads than ever before.",
    name: "Mike Chen",
    role: "Fitness Coach",
    image: "/assets/images/user2.png",
  },
  {
    id: 3,
    stars: 5,
    text: "Best investment for my business. The ROI was immediate and substantial. Will definitely order again.",
    name: "Amanda Rodriguez",
    role: "E-Commerce Owner",
    image: "/assets/images/user3.png",
  },
  {
    id: 4,
    stars: 5,
    text: "They delivered a landing page better than agencies charging 10x more. My conversion rate doubled within the first week!",
    name: "David Lee",
    role: "SaaS Founder",
    image: "/assets/images/user4.png",
  },
];

// Duplicate testimonials for seamless infinite scroll
const allTestimonials = [
  ...testimonials,
  ...testimonials.map((item) => ({
    ...item,
    id: item.id + testimonials.length,
  })),
];

export default function ReviewCard() {
  return (
    <section className=" overflow-x-hidden overflow-y-visible  py-12 ">
      <motion.div
        className="flex gap-6"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "linear",
        }}
        style={{ width: "max-content" }}
      >
        {allTestimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className=" gray-bg shadow-[5px_19px_62px_0px_rgba(6,_6,_6,_1)] rounded-xl p-6 flex flex-col gap-9 justify-between 
                      reviewcard transition-all duration-300 
                       flex-shrink-0 w-[314px]" 
          >
            {/* Star Rating */}
           <div className="space-y-6">
             <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.stars }).map((_, i) => (
                <span key={i} className="text-green-400 text-lg">
                  ★
                </span>
              ))}
            </div>

            {/* Review Text */}
            <p className="text-line text-xs md:text-base mb-6">“{testimonial.text}”</p>
           </div>

            {/* Author Info */}
            <div className="flex items-center gap-3 mt-auto">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover border border-gray-700"
              />
              <div>
                <h4 className="text-white-line font-semibold text-sm">
                  {testimonial.name}
                </h4>
                <p className="text-line text-xs">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
