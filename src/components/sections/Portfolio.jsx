import React from "react";
import PortfoloCard from "../Ui/PortfolioCard";

export default function Portfolio() {
  return (
    <div>
      <div className="text-center">
        <h1 className="text-4xl  lg:text-[48px] font-bold  space-y-2 ">
          Case Studies
        </h1>
        <p className="text-base">See the designs that delivered results</p>
      </div>
      <PortfoloCard></PortfoloCard>
      <button>btn</button>
    </div>
  );
}
