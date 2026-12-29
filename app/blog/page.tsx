"use client";

import { useState } from "react";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-28 sm:w-40 bg-[#00418d]" : "w-16 sm:w-20 bg-[#c3dfff]"
    }`;

  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters",
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
    },
  ];

  const knowledgeArticles = [
    {
      img: "/images/blogpage/6.png",
      tag: "Trends to Watch",
      title: "The Future of Online Learning",
    },
    {
      img: "/images/blogpage/7.png",
      tag: "Career Insights",
      title: "5 Essential Skills to Boost Your Career",
    },
    {
      img: "/images/blogpage/8.png",
      tag: "Engagement",
      title: "How Gamification Enhances Learning & Engagement",
    },
    {
      img: "/images/blogpage/1.png",
      tag: "Hiring Strategy",
      title: "Verified Skill Reports Over Resume Screening",
    },
    {
      img: "/images/blogpage/4.png",
      tag: "Microlearning",
      title: "The Power of Microlearning",
    },
    {
      img: "/images/blogpage/2.png",
      tag: "Innovation",
      title: "Revolutionizing the Way We Assess Talent",
    },
  ];

  return (
    <section className="w-full bg-white py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-[#00418d] text-center mb-3">
            Mastering Knowledge & Growth
          </h1>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-6">
            In a world of constant change, continuous learning and verified
            skills are the keys to lasting career and hiring success.
          </p>

          <div className="flex justify-center gap-2 mb-8">
            {blogPosts.map((_, index) => (
              <div key={index} className={indicatorClasses(index)} />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <div
                key={post.title}
                className="flex flex-col group cursor-pointer bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-bold mb-1 text-[#00418d]">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#2a8bea] font-medium">
                    {post.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="flex flex-col rounded-xl overflow-hidden border border-gray-100 shadow-sm">
            <img
              src="/images/blogpage/4.png"
              alt="Tech skills"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-bold mb-1 text-[#00418d]">
                Top 10 Tech Skills That Can Land You a High-Paying Job
              </h2>
              <p className="text-sm text-gray-600">
                Why Tech Skills Are Essential Today
              </p>
            </div>
          </div>

          <div className="flex flex-col rounded-xl overflow-hidden border border-gray-100 shadow-sm">
            <img
              src="/images/blogpage/5.png"
              alt="Learning motivation"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-bold mb-1 text-[#00418d]">
                How to Stay Motivated While Learning New Skills
              </h2>
              <p className="text-sm text-gray-600">
                Why Motivation Is Key to Skill Development
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-3">
            Latest Articles
          </h2>
          <p className="max-w-4xl text-gray-600 mb-6">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen
            your skills, and stay inspired with insights that empower you to
            achieve more in both your personal and professional journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {knowledgeArticles.map((article) => (
              <div
                key={article.title}
                className="flex gap-4 p-3 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-[#f8fbff] transition-colors"
              >
                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                  <img
                    src={article.img}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-xs font-semibold text-[#2a8bea] uppercase tracking-wide mb-1">
                    {article.tag}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-[#00418d]">
                    {article.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
