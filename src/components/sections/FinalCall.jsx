import React from "react";
import Form from "../Ui/Form";

export default function FinalCall() {
  return (
    <div className=" black-bg margin-around">
      <div className="text-center space-y-2 md:p-16 lg:p-[120px]">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center leading-tight text-white-line">
          Ready to Turn Visitors Into{" "}
          <span className="text-bold-line">Real Customers?</span>
        </h1>

        <p className="text-base text-line">
          Our streamlined process ensures fast delivery without compromising
          quality.
        </p>
      </div>
    <Form></Form>
    </div>
  );
}
