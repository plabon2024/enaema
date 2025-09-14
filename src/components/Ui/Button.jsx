import React from "react";

const Button = ({ children }) => {
  return (
    <div className="flex justify-center items-center gap-12  ">
      <button
        className="
      relative group rounded-lg hover:rounded-2xl  button 
      bg-[rgba(31,255,165,1))]
     px-8 py-4 h-[50px] md:h-[54px] w-full
      transition-all duration-200 ease-in-out
      active:scale-[0.98]
      after:content-[''] after:absolute after:inset-0 after:rounded-lg after:shadow-[0_9px_24px_rgba(31,255,165,0.25)] after:-z-10
      before:content-[''] before:absolute before:inset-0 before:rounded-lg   before:shadow-[inset_0_7px_8px_rgba(255,255,255,0.5)] before:z-0
    
      "
      >
        <div className="relative z-10 font-medium text-base text-gray-900 flex gap-2 transition-[gap] duration-200 ease-in-out group-hover:gap-4 mx-auto  justify-self-center">
          {children} <img src="/icons/ArrowRight.svg" alt="" />
        </div>
      </button>
    </div>
  );
};

export default Button;
