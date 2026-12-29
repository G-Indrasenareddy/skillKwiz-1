export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-12 bg-white overflow-x-clip">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          {/* Left side stacked images */}
          <div className="relative w-full max-w-[300px] md:max-w-none md:w-1/3 h-[300px] sm:h-[340px] md:h-[370px] mx-auto">
            <div className="absolute top-0 left-0 w-[68%] h-[82%] animate-float-soft transition-transform duration-300 hover:scale-105 z-10">
              <img
                src="/images/homepage/skills_1.png"
                alt="Professional taking verified assessment"
                className="rounded-xl object-contain w-full h-full drop-shadow-md"
              />
            </div>
            <div className="absolute bottom-0 right-2 w-[68%] h-[82%] animate-float-soft-delay transition-transform duration-300 hover:scale-105 z-0">
              <img
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                className="rounded-xl object-contain w-full h-full drop-shadow-md"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="w-full md:w-1/3 text-center my-2 md:my-0 z-20 animate-fade-slide-up">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-3 leading-snug">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side stacked images */}
          <div className="relative w-full max-w-[300px] md:max-w-none md:w-1/3 h-[300px] sm:h-[340px] md:h-[370px] mx-auto">
            <div className="absolute top-0 right-0 w-[68%] h-[82%] animate-float-soft transition-transform duration-300 hover:scale-105 z-10">
              <img
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                className="rounded-xl object-contain w-full h-full drop-shadow-md"
              />
            </div>
            <div className="absolute bottom-0 left-2 w-[68%] h-[82%] animate-float-soft-delay transition-transform duration-300 hover:scale-105 z-0">
              <img
                src="/images/homepage/skills_4.png"
                alt="Business professional reviewing digital results"
                className="rounded-xl object-contain w-full h-full drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
