"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

const slides: CarouselSlide[] = [
    {
      letters: ["S", "K", "I", "L", "L"],
      title: "Skill Assessment",
      description: "Evaluate your knowledge with our comprehensive skill tests",
      backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    },
    {
      letters: ["Q", "U", "I", "Z"],
      title: "Quiz Excellence",
      description: "Interactive quizzes designed by industry experts",
      backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    },
    {
      letters: ["L", "E", "A", "R", "N"],
      title: "Learning Journey",
      description: "Continuous improvement through personalized feedback",
      backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    },
    {
      letters: ["H", "I", "R", "E"],
      title: "Hiring Simplified",
      description: "Connect verified skills with the right opportunities",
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
                <div className="absolute inset-0 bg-gradient-to-r from-[#092c55]/80 via-[#092c55]/55 to-[#092c55]/10 sm:from-[#092c55]/75 sm:via-[#092c55]/40 sm:to-transparent" />
              </div>

              <div className="relative z-10 flex h-full max-w-3xl flex-col justify-center px-16 pb-8 pt-4 sm:px-14 sm:pb-10">
                {/* Letters row */}
                <div className="flex items-center gap-1.5 pb-6 sm:gap-3 sm:pb-7">
                  {slide.letters.map((letter, letterIndex) => (
                    <div
                      key={letterIndex}
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#00418d] to-[#0066cc] text-xl font-bold text-white shadow-md transition-transform duration-300 hover:scale-110 sm:h-14 sm:w-14 sm:text-2xl md:h-16 md:w-16 md:text-3xl"
                    >
                      {letter}
                    </div>
                  ))}
                </div>

                {/* Content */}
                <div className="max-w-xl rounded-xl border border-white/20 bg-[#092c55]/45 px-4 py-3 text-left shadow-lg backdrop-blur-[1px] sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:shadow-none sm:backdrop-blur-none">
                  <h3 className="mb-2 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
                    {slide.title}
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-white sm:text-base md:text-lg">{slide.description}</p>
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
              className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                index === currentSlide ? "bg-[#f73e5d] w-8" : "bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
