"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[82px] md:h-[88px] flex items-center justify-between gap-4">
        {/* Brand Logo Lockup */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus:outline-none"
          aria-label="SkillKwiz Home"
          onClick={() => setIsMenuOpen(false)}
        >
          <img
            src="/logo.svg"
            alt="SkillKwiz Logo"
            className="h-10 sm:h-12 md:h-[52px] w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none min-w-0">
            <span
              className="font-brand-name font-bold tracking-tight whitespace-nowrap text-[24px] sm:text-[32px] md:text-[36px] leading-[1.02]"
              style={{ color: "#69226F" }}
            >
              SkillKwiz
            </span>
            <span
              className="font-brand-tagline whitespace-nowrap text-[13px] sm:text-[18px] md:text-[23.5px] leading-[1.08] mt-0.5"
              style={{ color: "#000000" }}
            >
              How much do you know ?
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative group px-4 py-2 text-sm xl:text-base font-medium rounded-full transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#00418d] bg-[#eef5ff] font-semibold"
                    : "text-[#272727] hover:text-[#00418d] hover:bg-gray-50"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute left-4 right-4 bottom-1 h-0.5 bg-gradient-to-r from-[#2a8bea] via-[#48caed] to-[#ff9d00] transform origin-left transition-transform duration-300 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
          <Link
            href="/#signup"
            className="ml-2 inline-flex items-center justify-center rounded-full bg-[#f73c5c] text-white px-5 py-2 text-sm font-semibold shadow-sm hover:bg-[#e12d4d] transition-colors whitespace-nowrap"
          >
            Sign Up
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#00418d] hover:bg-[#eef5ff] focus:outline-none focus:ring-2 focus:ring-[#2a8bea]"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {isMenuOpen && (
        <nav
          className="lg:hidden bg-white border-t border-gray-200 shadow-lg px-4 py-3 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? "text-[#00418d] bg-[#eef5ff] font-semibold"
                    : "text-[#272727] hover:bg-gray-50 hover:text-[#00418d]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/#signup"
            onClick={() => setIsMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#f73c5c] text-white px-5 py-2.5 text-base font-semibold hover:bg-[#e12d4d] transition-colors"
          >
            Sign Up
          </Link>
        </nav>
      )}
    </header>
  );
}
