import React from "react";
import FaqCard from "../Ui/FaqCard";

export default function Faq() {
  return (
    <div className="px-2 py-16 md:p-16 lg:p-[120px] space-y-12 bg-[rgb(21,30,27)]">
      <h1 className="text-4xl text-center lg:text-[48px] font-medium text-white-line  space-y-2  ">
        Got Questions<span className="text-bold-line"> ?</span> We’ve Got The Answers{" "}
      </h1>
      <FaqCard></FaqCard>
    </div>
  );
}
