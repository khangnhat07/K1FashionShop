import Image from "next/image";
import Link from "next/link";
import HeroSlider from "./Home/HeroSliders";

const Hero = () => {
  return (
    <section className="py-10">
      <HeroSlider />
    </section>
  );
};

export default Hero;