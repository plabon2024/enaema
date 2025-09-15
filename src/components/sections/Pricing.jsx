import React from "react";
import PricingCard from "../Ui/PricingCard";
import Button from "../Ui/Button";

export default function Pricing() {
  return (
    <div className="mx-2 my-16 md:m-16 lg:m-[120px] space-y-12">
      <div className="text-start space-y-2">
        <h1 className="text-4xl  lg:text-[48px] font-medium text-white-line  space-y-2 ">
          Simple, Transparent Pricing — <span className="text-bold-line">Choose Your Plan</span>
        </h1>
        <p className="text-base text-line">
          No hidden fees, no surprises. Just premium landing pages at unbeatable
          prices.
        </p>
      </div>
      <PricingCard></PricingCard>

      <div className="flex items-center">
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M25.8967 16.5066C25.8369 16.2391 25.7128 15.9902 25.5351 15.7815C25.3575 15.5727 25.1317 15.4104 24.8772 15.3085L17.68 12.4299L19.1692 2.50036C19.2239 2.1438 19.1629 1.77911 18.9951 1.45977C18.8273 1.14044 18.5616 0.883267 18.237 0.725984C17.9124 0.568702 17.5459 0.519584 17.1913 0.585836C16.8367 0.652089 16.5127 0.830224 16.2667 1.09411L0.516739 17.9691C0.329522 18.1696 0.194005 18.4127 0.121923 18.6774C0.049842 18.9421 0.04337 19.2203 0.103068 19.4881C0.162765 19.7558 0.286833 20.0049 0.464525 20.2139C0.642217 20.4229 0.868176 20.5854 1.12283 20.6874L8.32002 23.566L6.8308 33.4997C6.77613 33.8563 6.83716 34.221 7.00494 34.5403C7.17271 34.8597 7.4384 35.1168 7.76303 35.2741C8.08766 35.4314 8.45415 35.4805 8.80874 35.4143C9.16333 35.348 9.48736 35.1699 9.7333 34.906L25.4833 18.031C25.6713 17.8299 25.8073 17.5859 25.8794 17.3202C25.9514 17.0545 25.9574 16.7752 25.8967 16.5066ZM10.975 28.6243L11.8567 22.7504C11.9131 22.3744 11.8408 21.9905 11.6517 21.6607C11.4626 21.3309 11.1677 21.0747 10.8147 20.9335L4.66658 18.474L15.025 7.37583L14.1433 13.2497C14.087 13.6257 14.1592 14.0096 14.3483 14.3394C14.5375 14.6692 14.8324 14.9254 15.1853 15.0666L21.3335 17.5261L10.975 28.6243Z"
            fill="#1FFFA5"
          />
        </svg>
        <div>
          <h3 className="text-2xl font-bold text-white-line">Limited Availability</h3>
          <p className="text-sm text-line">
            We only onboard 5 new clients per month. 2 spots left for this month
            — secure yours today.
          </p>
        </div>
      </div>

      <div className="bg-[rgb(21,30,27)] text-center rounded-lg  py-12 space-y-12">
        <div className="space-y-2">
          <h1 className="text-2xl md:text-4xl lg:text-5xl text-white-line font-medium">
            Special Offer For Early Clients
          </h1>
          <p className="text-sm md:text-base text-line">
            Get 10% OFF + Free Hosting Setup when you book this week.
          </p>
        </div>
        <div className="w-[266px] mx-auto">
          <Button><span>Claim my 10% discount</span></Button>
        </div>
      </div>
    </div>
  );
}
