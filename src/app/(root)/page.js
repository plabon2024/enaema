import Faq from "@/components/sections/Faq";
import FinalCall from "@/components/sections/FinalCall";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import ImageSlider from "@/components/sections/ImageSlider";
import Portfolio from "@/components/sections/Portfolio";
import Pricing from "@/components/sections/Pricing";
import Process from "@/components/sections/Process";
import Reviews from "@/components/sections/Reviews";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export default function page() {
  return (
    <div>
      <Hero></Hero>
      <ImageSlider></ImageSlider>
      <WhyChooseUs></WhyChooseUs>
      <Portfolio></Portfolio>
      <Pricing></Pricing>
      <Process></Process>
      <Reviews></Reviews>
      <Faq></Faq>
      <FinalCall></FinalCall>
      <Footer></Footer>
    </div>
  );
}
