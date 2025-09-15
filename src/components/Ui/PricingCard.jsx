import React from "react";
import Button from "./Button";

export default function PricingCard() {
  const pricingPlans = [
    {
      name: "Basic",
      description: "Perfect for solopreneurs",
      price: "$200",
      features: [
        "1 Landing Page (Design + Development)",
        "Hosting Deployment",
        "5-Day Delivery",
        "Basic Support",
      ],
      cta: "Start my project →",
    },
    {
      name: "Standard",
      description: "Best balance of value & features",
      price: "$300",
      features: [
        "Everything in Basic",
        "Extra Custom Section",
        "Free Hosting Setup",
        "Free Consultation Call",
        "Priority Support",
      ],
      cta: "Start my project →",
      popular: true,
    },
    {
      name: "Premium",
      description: "For brands & agencies",
      price: "$500",
      features: [
        "Everything in Standard",
        "Advanced Animations",
        "Priority Delivery (3 Days)",
        "6 Months Free Support",
        "Performance Optimization",
      ],
      cta: "Start my project →",
    },
  ];

  return (
    <>
      <div className="flex justify-between">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-8 bg-[#161c1c] shadow-2xl w-[368px]
              ${
                plan.popular
                  ? "border-2 border-green-400 bg-opacity-100"
                  : "bg-opacity-90"
              }
            `}
          >
            {plan.popular && (
              <span className="absolute rounded-full py-1.5 px-3 -top-5 left-3/12 -translate-x-1/2  text-xs bg-black border-2 border-green-400 bg-opacity-100 text-green-500  font-semibold  shadow-lg">
                Most popular
              </span>
            )}
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              <span className="text-2xl font-bold text-green-400">
                {plan.price}
              </span>
            </div>
            <p className="mb-6 text-gray-200">{plan.description}</p>
            <hr className="border-gray-800 mb-6" />
            <ul className="mb-8 space-y-3">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-green-200">
                  <span className="inline-block w-2 h-2 bg-green-400 rounded-full"></span>
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
              {plan.popular ? (
              <Button>
                <span>{plan.cta}</span>
              </Button>
            ) : (
              <>
                {" "}
                <button
                  className={`w-full py-4 rounded-xl text-lg font-semibold flex justify-center items-center gap-2
                ${
                  plan.popular
                    ? "bg-green-400 text-black shadow-lg hover:bg-green-500"
                    : "bg-green-900 text-green-300 hover:bg-green-800"
                }
                transition-all`}
                >{plan.cta}</button>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
