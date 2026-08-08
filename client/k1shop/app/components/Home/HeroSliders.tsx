"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
export const heroSlides = [
  {
    id: 1,
    image: "/pics/fashion4.jpg",
    title: "Secret of Barrel Pants",
    description:
      "Modern rounded design, comfortable movement, and easy to style.",
    tag: "TRENDING",
  },
  {
    id: 2,
    image: "/pics/fashion8.jpg",
    title: "Minimal Summer Collection",
    description:
      "Premium essentials made for everyday comfort.",
    tag: "NEW",
  },
  {
    id: 3,
    image: "/pics/fashion7.jpg",
    title: "Autumn Collection",
    description:
      "Simple fashion inspired by everyday lifestyle.",
    tag: "LIMITED",
  },
];

const HeroSlider = () => {
  return (
    <section className="w-full">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        loop
        className="rounded-3xl overflow-hidden"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-[550px] w-full">

              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                className="object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/30" />

              {/* Text */}
              <div className="absolute bottom-16 left-16 max-w-xl text-white">

                <span className="inline-block rounded-full bg-black/60 px-4 py-1 text-xs font-semibold uppercase tracking-widest">
                  {slide.tag}
                </span>

                <h1 className="mt-6 text-5xl font-bold leading-tight">
                  {slide.title}
                </h1>

                <p className="mt-4 text-lg text-gray-200">
                  {slide.description}
                </p>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSlider;