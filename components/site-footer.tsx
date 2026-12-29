import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Us Column */}
          <div>
            <div className="inline-flex items-center gap-2.5 bg-white rounded-xl px-3.5 py-2 mb-4 shadow-sm">
              <img
                src="/logo.svg"
                alt="SkillKwiz Logo"
                className="h-9 w-auto object-contain"
              />
              <div className="flex flex-col leading-none">
                <span
                  className="font-brand-name font-bold text-[22px] leading-none"
                  style={{ color: "#69226F" }}
                >
                  SkillKwiz
                </span>
                <span
                  className="font-brand-tagline text-[12px] leading-tight"
                  style={{ color: "#000000" }}
                >
                  How much do you know ?
                </span>
              </div>
            </div>
            <p className="text-sm text-blue-100 mb-3 leading-relaxed">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="text-sm">
              <a
                href="mailto:info@skillkwiz.com"
                className="text-blue-200 hover:text-white underline underline-offset-2"
              >
                Contact
              </a>
              <span className="mx-2 text-blue-300">|</span>
              <Link
                href="/#signup"
                className="text-blue-200 hover:text-white underline underline-offset-2"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white hover:underline"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white hover:underline">
                  Blog
                </Link>
              </li>
              <li>
                <a
                  href="/sample-report.pdf"
                  download="SkillKwiz-Sample-Assessment-Report.pdf"
                  className="text-[#8ad8ff] hover:text-white hover:underline"
                >
                  Sample Report (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact Info</h3>
            <div className="space-y-2 text-sm text-blue-100">
              <p>
                <span className="block">Address: 5th Block,</span>
                <span className="block">Jayanagar, Bangalore 560041</span>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@skillkwiz.com"
                  className="text-[#8ad8ff] hover:text-white hover:underline"
                >
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919740377330"
                  className="text-[#8ad8ff] hover:text-white hover:underline"
                >
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-blue-700/70">
        <div className="max-w-7xl mx-auto px-6 py-3 text-sm text-center text-blue-100">
          Copyright © {new Date().getFullYear()} SkillKwiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
