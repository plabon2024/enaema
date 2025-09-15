import React from "react";
import PortfoloCard from "../Ui/PortfolioCard";
import Button from "../Ui/Button";

export default function Portfolio() {
  return (
    <div className="text-center py-[120px] space-y-12 ">
      <div >
        <h1 className="text-4xl  lg:text-[48px] font-medium text-white-line  space-y-2 ">
          Case Studies
        </h1>
        <p className="text-base text-line">See the designs that delivered results</p>
      </div>
      <PortfoloCard></PortfoloCard>
      <div className="w-[393px] md:w-[244px] mx-auto">
        <Button>
          <span>I want similar results</span>
        </Button>
      </div>
    </div>
  );
}
