"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Download, ArrowRight } from "lucide-react";

interface BannerSlide {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  imageAlt: string;
  align: "left" | "center";
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string; download?: string };
}

const SLIDES: BannerSlide[] = [
  {
    id: 1,
    badge: "Verified Assessments",
    title: "Skill Assessment",
    subtitle:
      "Evaluate your knowledge with our comprehensive skill tests conducted in secure, authenticated environments.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Authenticated skill verification credentials",
    align: "left",
    primaryCta: { label: "Get Started", href: "/services" },
    secondaryCta: {
      label: "View Report",
      href: "/sample-report.pdf",
      download: "SkillKwiz-Sample-Assessment-Report.pdf",
    },
  },
  {
    id: 2,
    badge: "Industry-Standard Evaluation",
    title: "Quiz Excellence",
    subtitle:
      "Interactive quizzes designed by industry experts to pinpoint top talent accurately and fairly.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Selecting the right candidate with verified skills",
    align: "left",
    primaryCta: { label: "Explore Services", href: "/services" },
    secondaryCta: {
      label: "View Report",
      href: "/sample-report.pdf",
      download: "SkillKwiz-Sample-Assessment-Report.pdf",
    },
  },
  {
    id: 3,
    badge: "Secure Testing Centers",
    title: "Learning Journey",
    subtitle:
      "Continuous improvement through proctored assessments and personalized feedback in secure centers.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Candidates taking assessments in secure testing centers",
    align: "left",
    primaryCta: { label: "Sign Up", href: "/#signup" },
    secondaryCta: {
      label: "View Report",
      href: "/sample-report.pdf",
      download: "SkillKwiz-Sample-Assessment-Report.pdf",
    },
  },
  {
    id: 4,
    badge: "Comprehensive Skill Library",
    title: "Hiring Simplified",
    subtitle:
      "Connect verified skills with the right opportunities using trusted, certified assessment reports.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Certified tested seal and comprehensive skill library",
    align: "center",
    primaryCta: { label: "Get Started", href: "/services" },
    secondaryCta: {
      label: "View Report",
      href: "/sample-report.pdf",
      download: "SkillKwiz-Sample-Assessment-Report.pdf",
    },
  },
];

export default function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section
      className="relative w-full bg-white border-b border-gray-100"
      aria-label="Hero banner carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative w-full overflow-hidden bg-gradient-to-b from-[#f8fbff] to-white">
        {/* Slides viewport */}
        <div className="relative h-[500px] sm:h-[500px] md:h-[500px] lg:h-[530px] w-full max-w-[1440px] mx-auto">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            const isCentered = slide.align === "center";

            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-out ${
                  isActive
                    ? "opacity-100 translate-x-0 z-10 pointer-events-auto"
                    : index < currentSlide
                    ? "opacity-0 -translate-x-8 z-0 pointer-events-none"
                    : "opacity-0 translate-x-8 z-0 pointer-events-none"
                }`}
              >
                {isCentered ? (
                  /* Slide 4 layout: centered copy framed by the Skill Library graphic */
                  <div className="relative w-full h-full flex items-center justify-center bg-white">
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      className="absolute inset-0 w-full h-full object-contain object-center pointer-events-none select-none opacity-95"
                    />
                    <div className="relative z-10 max-w-xl mx-auto px-6 py-6 text-center bg-white/85 backdrop-blur-sm rounded-2xl shadow-sm border border-blue-100/80">
                      <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wide uppercase rounded-full bg-[#eef5ff] text-[#00418d]">
                        {slide.badge}
                      </span>
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-[#00418d] via-[#2a8bea] to-[#ff9d00] bg-clip-text text-transparent mb-3 leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-5 leading-relaxed">
                        {slide.subtitle}
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <Link
                          href={slide.primaryCta.href}
                          className="inline-flex items-center gap-2 bg-[#f73c5c] text-white px-6 py-2.5 rounded-full text-sm sm:text-base font-semibold hover:bg-[#e12d4d] transition-colors shadow-sm"
                        >
                          {slide.primaryCta.label}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                          href={slide.secondaryCta.href}
                          download={slide.secondaryCta.download}
                          className="inline-flex items-center gap-2 bg-[#eef5ff] text-[#00418d] border border-[#2a8bea]/30 px-5 py-2.5 rounded-full text-sm sm:text-base font-semibold hover:bg-[#dcebff] transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          {slide.secondaryCta.label}
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Slides 1–3 layout: balanced 2-column split matching reference alignment with zero header overlap */
                  <div className="w-full h-full max-w-7xl mx-auto px-5 sm:px-10 md:px-14 grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-6 pt-6 pb-12 md:py-8">
                    <div className="md:col-span-5 text-left z-10 flex flex-col justify-center">
                      <span className="inline-block w-fit px-3 py-1 mb-3 text-xs font-semibold tracking-wide uppercase rounded-full bg-[#eef5ff] text-[#00418d]">
                        {slide.badge}
                      </span>
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-[#00418d] via-[#2a8bea] to-[#ff9d00] bg-clip-text text-transparent mb-3 leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-5 max-w-md leading-relaxed">
                        {slide.subtitle}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={slide.primaryCta.href}
                          className="inline-flex items-center gap-2 bg-[#f73c5c] text-white px-6 py-2.5 rounded-full text-sm sm:text-base font-semibold hover:bg-[#e12d4d] transition-colors shadow-sm"
                        >
                          {slide.primaryCta.label}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                          href={slide.secondaryCta.href}
                          download={slide.secondaryCta.download}
                          className="inline-flex items-center gap-2 bg-[#eef5ff] text-[#00418d] border border-[#2a8bea]/30 px-5 py-2.5 rounded-full text-sm sm:text-base font-semibold hover:bg-[#dcebff] transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          {slide.secondaryCta.label}
                        </a>
                      </div>
                    </div>

                    <div className="md:col-span-7 flex items-center justify-center h-[190px] sm:h-[230px] md:h-[380px] lg:h-[420px]">
                      <div className="relative w-full h-full flex items-center justify-center rounded-2xl bg-white p-2 sm:p-4 overflow-hidden">
                        <img
                          src={slide.image}
                          alt={slide.imageAlt}
                          className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows (side placement on md+, bottom corners on mobile to avoid overlapping CTAs) */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 md:left-4 bottom-2.5 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/95 hover:bg-white border border-gray-200 shadow-md flex items-center justify-center text-[#00418d] transition-all hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 md:right-4 bottom-2.5 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/95 hover:bg-white border border-gray-200 shadow-md flex items-center justify-center text-[#00418d] transition-all hover:scale-105"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* High-contrast Slide Indicators */}
        <div className="absolute bottom-5 md:bottom-3 left-0 right-0 flex items-center justify-center gap-2 z-20 pointer-events-none">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 pointer-events-auto ${
                index === currentSlide
                  ? "w-8 bg-[#f73c5c]"
                  : "w-2.5 bg-[#00418d]/30 hover:bg-[#00418d]/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* SkillKwiz Brand Tagline Ribbon */}
      <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 text-center">
        <p className="text-sm sm:text-base md:text-lg font-bold tracking-wide">
          SkillKwiz – Verified Skills, Simplified Hiring
        </p>
      </div>
    </section>
  );
}
