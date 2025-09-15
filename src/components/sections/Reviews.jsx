import React from "react";
import ReviewCard from "../Ui/ReviewCard";

export default function Reviews() {
  return (
    <div className="px-2 py-16 md:p-16 lg:p-[120px]  bg-[rgb(21,30,27)]">
      <div className="text-start space-y-2">
        <h1 className="text-4xl  lg:text-[48px] font-medium  space-y-2 text-white-line ">
          What Our Clients Are Saying <span className="text-bold-line">About Us</span>{" "}
        </h1>
        <p className="text-base text-line">
          Real feedback from real businesses who've seen real results.{" "}
        </p>
      </div>
  <ReviewCard></ReviewCard>
    </div>
  );
}
