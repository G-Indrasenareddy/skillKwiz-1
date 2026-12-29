"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

const SLIDES: CarouselSlide[] = [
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

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="relative overflow-hidden rounded-xl bg-white shadow-md border border-gray-100">
        <div className="relative h-[260px] sm:h-[280px] w-full">
          {SLIDES.map((slide, index) => (
            <div
              key={slide.title}
              aria-hidden={index !== currentSlide}
              className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0 z-10"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full z-0 pointer-events-none"
                  : "opacity-0 translate-x-full z-0 pointer-events-none"
              }`}
            >
              {/* Background Image with readable dark gradient overlay */}
              <div className="absolute inset-0 z-0">
                <img
                  src={slide.backgroundImage}
                  alt={`${slide.title} background`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#002255]/55 backdrop-blur-[1px]" />
              </div>

              <div className="flex flex-col items-center justify-center h-full relative z-10 px-6">
                <div className="flex justify-center items-center gap-2 sm:gap-4 mb-5">
                  {slide.letters.map((letter, letterIndex) => (
                    <div
                      key={`${slide.title}-${letterIndex}`}
                      className="w-12 h-12 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#2a8bea] text-white text-2xl sm:text-3xl md:text-4xl font-bold rounded-lg shadow-md transform hover:scale-110 transition-transform"
                    >
                      {letter}
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                    {slide.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/95 max-w-lg mx-auto">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md z-20"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md z-20"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 text-[#00418d]" />
        </button>

        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-20">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-[#f73c5c] w-8"
                  : "bg-white/80 w-2.5"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
