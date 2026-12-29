import Link from "next/link";

const FEATURES = [
  {
    title: "Skill Library",
    icon: "/images/homepage/books.gif",
    alt: "Skill library animated icon",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    tiltClass: "md:-rotate-2 hover:rotate-0",
    animClass: "animate-float-soft",
    accentBorder: "border-t-4 border-[#48caed]",
  },
  {
    title: "Secure Testing",
    icon: "/images/homepage/guard.gif",
    alt: "Secure testing shield animated icon",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition and security numbers, validated throughout the test.",
    tiltClass: "md:-translate-y-2 hover:-translate-y-4",
    animClass: "animate-float-soft-delay",
    accentBorder: "border-t-4 border-[#f73c5c]",
  },
  {
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.gif",
    alt: "Flexible pricing animated icon",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations benefit from our Enterprise plan with unlimited testing and custom features.",
    tiltClass: "md:rotate-2 hover:rotate-0",
    animClass: "animate-float-soft",
    accentBorder: "border-t-4 border-[#ff9d00]",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-10 md:py-12 text-white relative overflow-hidden bg-[#00285e]">
      {/* Background visual layers */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#00285e]/75 via-[#003b8e]/60 to-[#00285e]/85" />
        <div className="absolute inset-0 flex justify-center items-center opacity-25">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            aria-hidden="true"
            className="w-full max-w-xl object-contain"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73c5c]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-2xl mx-auto mb-8 text-sm sm:text-base text-blue-100">
          Discover our unique value propositions designed to enhance your
          recruitment strategy. Experience the difference SkillKwiz can make in
          your organization.
        </p>

        {/* Responsive 3-column grid: all cards & GIFs clearly visible with zero overlap/clipping */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-8">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className={`bg-white rounded-xl p-6 text-gray-800 shadow-lg flex flex-col items-center text-center transition-all duration-300 hover:shadow-2xl ${feature.accentBorder} ${feature.tiltClass}`}
            >
              <div
                className={`w-20 h-20 mb-4 bg-[#e8f3ff] rounded-full flex items-center justify-center overflow-hidden shadow-inner ${feature.animClass}`}
              >
                <img
                  src={feature.icon}
                  alt={feature.alt}
                  className="w-16 h-16 object-contain"
                />
              </div>
              <h3 className="text-[#00418d] text-xl font-bold mb-2.5">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center relative z-20 pt-2">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">
            Join the Talent Revolution
          </h3>
          <p className="max-w-xl mx-auto mb-5 text-sm text-blue-100">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center justify-center bg-[#f6c648] text-[#00285e] px-7 py-2.5 rounded-full font-semibold hover:bg-[#f7d26a] transition-colors shadow-sm"
            >
              Get Started
            </Link>
            <Link
              href="/#signup"
              className="inline-flex items-center justify-center bg-white/15 border border-white/40 text-white px-7 py-2.5 rounded-full font-semibold hover:bg-white/25 transition-colors"
            >
              Sign Up Free
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
