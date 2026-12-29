import Link from "next/link";
import VideoSection from "@/components/video-section";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-45"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#00285e]/60 z-0" />
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="max-w-3xl mx-auto text-sm sm:text-base mb-6 text-blue-100 leading-relaxed">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <Link
            href="/#signup"
            className="inline-flex items-center justify-center bg-[#f73c5c] text-white px-8 py-2.5 rounded-full font-semibold hover:bg-[#e12d4d] transition-colors shadow"
          >
            Sign Up
          </Link>
        </div>
      </section>

      {/* Vision / Mission / Purpose Section */}
      <section className="w-full bg-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="group bg-white hover:bg-[#00418d] transition-colors duration-300 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center">
            <img
              src="/images/aboutpage/eye.gif"
              alt="Our Vision icon"
              className="w-24 h-24 object-contain mb-3"
            />
            <h3 className="text-[#00418d] font-bold text-lg group-hover:text-white transition-colors mb-2">
              OUR VISION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-blue-100 transition-colors leading-relaxed">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on verified
              data, not guesswork.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-colors duration-300 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center">
            <img
              src="/images/aboutpage/mission.gif"
              alt="Our Mission icon"
              className="w-24 h-24 object-contain mb-3"
            />
            <h3 className="text-[#00418d] font-bold text-lg group-hover:text-white transition-colors mb-2">
              OUR MISSION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-blue-100 transition-colors leading-relaxed">
              To deliver secure, authentic, and globally accessible skill
              evaluations that connect top talent with the right opportunities
              faster and more fairly.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-colors duration-300 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center">
            <img
              src="/images/aboutpage/purpose.gif"
              alt="Our Purpose icon"
              className="w-24 h-24 object-contain mb-3"
            />
            <h3 className="text-[#00418d] font-bold text-lg group-hover:text-white transition-colors mb-2">
              OUR PURPOSE
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-blue-100 transition-colors leading-relaxed">
              Creating lasting stakeholder value by reducing hiring friction,
              eliminating repetitive screening rounds, and elevating trust in
              every recruitment decision.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="w-full bg-[#f8fbff] py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them with
                accuracy and integrity.
              </p>
              <p className="text-sm italic text-gray-600 mb-3">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value.&rdquo;
              </p>
              <p className="text-sm font-semibold text-[#00418d]">
                - Venugopal B A
                <br />
                <span className="font-normal text-gray-600">CEO, SkillKwiz</span>
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center items-center gap-4">
              <img
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="Team collaboration"
                className="rounded-xl w-28 sm:w-32 h-56 sm:h-64 object-cover animate-float-soft shadow-md"
              />
              <img
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Hands working together"
                className="rounded-xl w-28 sm:w-32 h-64 sm:h-72 object-cover animate-float-soft-delay shadow-md"
              />
              <img
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Team discussion"
                className="rounded-xl w-28 sm:w-32 h-56 sm:h-64 object-cover animate-float-soft shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full max-w-xs md:w-1/3">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <div className="bg-[#f73c5c] p-3 pb-0">
                  <img
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A, CEO of SkillKwiz"
                    className="w-full h-auto object-cover rounded-t-lg"
                  />
                </div>
                <div className="bg-[#f73c5c] text-white text-center py-2.5 font-bold text-lg">
                  CEO — Venugopal B A
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-gray-700 mb-4 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section using actual video frame thumbnail and real click-to-play */}
      <VideoSection
        src="/images/aboutpage/about_video.mp4"
        title="Inside SkillKwiz"
        subtitle="Watch how we deliver authenticated, secure skill assessments at scale."
      />
    </div>
  );
}
