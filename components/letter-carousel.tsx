"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  backgroundImage: string;
}

const slides: CarouselSlide[] = [
    {
      title: "Skill Assessment",
      backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    },
    {
      title: "Quiz Excellence",
      backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    },
    {
      title: "Learning Journey",
      backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    },
    {
      title: "Hiring Simplified",
      backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-xl bg-white shadow-lg">
        <div className="relative h-[360px] w-full sm:h-[380px] lg:h-[400px]">
          {slides.map((slide, index) => (
            <div
              key={index}
              aria-hidden={index !== currentSlide}
              className={`absolute inset-0 h-full w-full transition-[opacity,transform] duration-500 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full"
                  : "opacity-0 translate-x-full"
              }`}
            >
              <div className="absolute inset-x-0 bottom-10 top-[76px] md:bottom-10 md:left-[36%] md:top-0">
                <Image
                  src={slide.backgroundImage}
                  alt={`${slide.title} background`}
                  fill
                  className="object-contain object-center md:object-right-bottom"
                  sizes="(max-width: 767px) 100vw, 64vw"
                  quality={90}
                  priority={index === 0}
                />
              </div>

              <div className="absolute left-4 top-4 z-10 sm:left-6 sm:top-5 md:left-8 md:top-8 md:max-w-[32%] lg:left-10">
                <div className="max-w-fit rounded-md bg-white/95 px-3 py-2 shadow-sm sm:px-4 sm:py-3">
                  <h3 className="text-2xl font-extrabold leading-tight text-[#00418d] sm:text-3xl md:text-4xl">
                    {slide.title}
                  </h3>
                  <div className="mt-2 h-1 w-12 rounded-full bg-[#f6c648] sm:w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          type="button"
          onClick={() => setCurrentSlide((previous) => (previous - 1 + slides.length) % slides.length)}
          className="absolute left-2 top-[58%] z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00418d] sm:left-4 md:top-1/2"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={() => setCurrentSlide((previous) => (previous + 1) % slides.length)}
          className="absolute right-2 top-[58%] z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00418d] sm:right-4 md:top-1/2"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 justify-center gap-2 rounded-full bg-white/90 px-3 py-2 shadow-sm">
          {slides.map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-current={index === currentSlide ? "true" : undefined}
              className={`h-2.5 w-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00418d] ${
                index === currentSlide ? "bg-[#f73e5d] w-8" : "bg-[#00418d]/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
