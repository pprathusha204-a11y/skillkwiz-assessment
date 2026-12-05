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
        <div className="relative h-[360px] w-full sm:h-[340px] lg:h-[380px]">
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
              <div className="absolute inset-0">
                <Image
                  src={slide.backgroundImage}
                  alt={`${slide.title} background`}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1280px) 100vw, 1152px"
                  quality={90}
                  priority={index === 0}
                />
              </div>

              <div className="absolute inset-x-0 top-12 z-10 px-5 sm:top-16 sm:px-8 lg:px-10">
                <div className="max-w-fit rounded-md bg-white/80 px-3 py-2 sm:bg-transparent sm:px-0 sm:py-0">
                  <h3 className="bg-gradient-to-r from-blue-600 to-yellow-500 bg-clip-text text-2xl font-extrabold leading-tight text-transparent sm:text-3xl md:text-4xl">
                    {slide.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          type="button"
          onClick={() => setCurrentSlide((previous) => (previous - 1 + slides.length) % slides.length)}
          className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00418d] sm:left-4"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={() => setCurrentSlide((previous) => (previous + 1) % slides.length)}
          className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00418d] sm:right-4"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          {slides.map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-current={index === currentSlide ? "true" : undefined}
              className={`h-2.5 w-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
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
