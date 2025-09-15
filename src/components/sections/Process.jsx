import React from "react";
import ProcessCard from "../Ui/ProcessCard";

export default function Process() {
  return (
    <div className="px-2 py-16 md:p-16 lg:p-[120px] space-y-12 bg-[rgb(21,30,27)]">
      <div className="text-center space-y-2">
        <h1 className="text-4xl  lg:text-[48px] font-bold  space-y-2 ">
          From Idea to Live Landing Page in <span>Just 5 Days</span>{" "}
        </h1>
        <p className="text-base">
          Our streamlined process ensures fast delivery without compromising
          quality.
        </p>
      </div>
<ProcessCard></ProcessCard>
    </div>
  );
}
