"use client";

import type React from "react";
import { useState } from "react";
import ThankYouModal from "@/components/thank-you-modal";

type AuthMode = "signin" | "signup";

export default function LoginSection() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [role, setRole] = useState<"employee" | "employer">("employee");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  const handleCloseModal = () => {
    setShowThankYou(false);
    setFullName("");
    setEmail("");
    setPassword("");
  };

  return (
    <section
      id="signup"
      className="py-10 md:py-12 bg-[#eef5ff] scroll-mt-24"
      aria-label="Sign in or Sign up to SkillKwiz"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-blue-100 flex flex-col md:flex-row">
          {/* Left side - Clean Light-Themed Skill Assessment Illustration */}
          <div className="w-full md:w-1/2 p-6 sm:p-8 bg-gradient-to-br from-[#f8fbff] to-[#e6f1ff] flex flex-col items-center justify-center">
            <img
              src="/images/skill-assessment-light.svg"
              alt="Clean light illustration of verified skill assessments"
              className="w-full max-w-md h-auto object-contain rounded-xl"
            />
            <div className="text-center mt-4">
              <h3 className="text-lg font-bold text-[#00418d]">
                Verified Skills, Trusted Hiring
              </h3>
              <p className="text-sm text-gray-600 mt-1 max-w-sm">
                Authenticate candidate expertise with proctored assessments and
                shareable benchmark reports.
              </p>
            </div>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-6 sm:p-8 flex items-center">
            <div className="w-full">
              {/* Toggle Tabs */}
              <div className="flex rounded-full bg-white/15 p-1 mb-5">
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className={`flex-1 py-2 text-sm font-semibold rounded-full transition-all ${
                    mode === "signin"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className={`flex-1 py-2 text-sm font-semibold rounded-full transition-all ${
                    mode === "signup"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-4">
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {mode === "signup" && (
                  <>
                    <div>
                      <label htmlFor="auth-fullname" className="sr-only">
                        Full Name
                      </label>
                      <input
                        id="auth-fullname"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full bg-white text-gray-800 placeholder-gray-500 px-3.5 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setRole("employee")}
                        className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                          role === "employee"
                            ? "bg-[#48caed] text-[#00285e] border-[#48caed] font-semibold"
                            : "bg-white/10 text-white border-white/25 hover:bg-white/20"
                        }`}
                      >
                        Candidate
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("employer")}
                        className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                          role === "employer"
                            ? "bg-[#48caed] text-[#00285e] border-[#48caed] font-semibold"
                            : "bg-white/10 text-white border-white/25 hover:bg-white/20"
                        }`}
                      >
                        Employer
                      </button>
                    </div>
                  </>
                )}

                <div>
                  <label htmlFor="auth-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full bg-white text-gray-800 placeholder-gray-500 px-3.5 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                </div>

                <div>
                  <label htmlFor="auth-password" className="sr-only">
                    Password
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full bg-white text-gray-800 placeholder-gray-500 px-3.5 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                </div>

                {mode === "signin" && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-blue-100 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 mr-2 rounded accent-[#48caed]"
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() => setMode("signup")}
                      className="text-[#8ad8ff] hover:text-white underline underline-offset-2"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73c5c] text-white py-2.5 rounded-lg font-semibold hover:bg-[#e12d4d] transition-colors shadow-sm"
                >
                  {mode === "signin" ? "Sign In" : "Sign Up"}
                </button>

                <p className="text-center text-sm text-blue-100 pt-1">
                  {mode === "signin" ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => setMode("signup")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign Up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => setMode("signin")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>

                <div className="text-center text-white pt-1">
                  <p className="text-xs text-blue-200 mb-2">— Or continue with —</p>
                  <div className="flex justify-center space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowThankYou(true)}
                      aria-label="Continue with Google"
                      className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M21.8 12.23c0-.72-.06-1.41-.19-2.07H12v3.92h5.49a4.69 4.69 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.05-4.4 3.05-7.49Z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12 22c2.75 0 5.06-.91 6.75-2.47l-3.3-2.56c-.91.61-2.08.97-3.45.97-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22Z"
                          fill="#34A853"
                        />
                        <path
                          d="M6.3 13.74A6 6 0 0 1 6 12c0-.6.1-1.19.3-1.74V7.62H2.89A10 10 0 0 0 2 12c0 1.61.39 3.14 1.08 4.38l3.22-2.64Z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12 6.06c1.5 0 2.84.51 3.9 1.52l2.92-2.92C17.05 3.02 14.75 2 12 2a10 10 0 0 0-9.11 5.62l3.41 2.64C7.1 7.85 9.35 6.06 12 6.06Z"
                          fill="#EA4335"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowThankYou(true)}
                      aria-label="Continue with Apple"
                      className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="black">
                        <path d="M17.05 12.53c.02 1.5.62 2.92 1.67 3.97-.13.4-.3.8-.5 1.18-.47.92-.97 1.84-1.75 1.85-.77.02-1.02-.46-1.91-.46-.88 0-1.16.44-1.89.47-.76.03-1.33-.76-1.81-1.45-1.23-1.78-2.17-5.04-.91-7.23.62-1.08 1.74-1.76 2.95-1.78.73-.01 1.42.49 1.87.49.45 0 1.29-.61 2.18-.52.37.02 1.42.15 2.09 1.13-.05.03-1.25.73-1.24 2.18l.25.17ZM15 8c0-.93-.36-1.82-1-2.46-.63-.64-1.51-1.01-2.43-1.04-.03.99.33 1.9 1 2.52.63.64 1.52 1.01 2.43 1.04V8Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <ThankYouModal
        open={showThankYou}
        onClose={handleCloseModal}
        title={mode === "signup" ? "Thank You for Signing Up!" : "Thank You!"}
        message={
          mode === "signup"
            ? `Welcome${fullName ? `, ${fullName}` : ""}! Your ${role} account request has been received. You can now explore SkillKwiz assessments and sample reports.`
            : "Your submission has been received successfully. Welcome back to SkillKwiz!"
        }
      />
    </section>
  );
}
