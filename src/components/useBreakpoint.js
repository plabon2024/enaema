import { useEffect, useState } from "react";

export default function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState("sm");

  useEffect(() => {
    const checkBreakpoint = () => {
      if (window.innerWidth >= 1024) setBreakpoint("lg");
      else if (window.innerWidth >= 768) setBreakpoint("md");
      else setBreakpoint("sm");
    };

    checkBreakpoint();
    window.addEventListener("resize", checkBreakpoint);
    return () => window.removeEventListener("resize", checkBreakpoint);
  }, []);

  return breakpoint;
}
