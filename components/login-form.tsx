"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mode === "signup") {
      setShowThankYou(true);
    } else {
      onLogin(userType);
    }
  };

  const handleModalClose = () => {
    setShowThankYou(false);
    onLogin(userType);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-1.5">
        {mode === "login" ? "Login" : "Sign Up"}
      </h1>
      <p className="text-center text-gray-200 mb-6 text-sm">
        {mode === "login"
          ? "Sign in to access your SkillKwiz account"
          : "Create a free account to get started"}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-2">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center py-2.5 px-4 rounded-md text-white font-medium transition-all ${
              userType === "employee"
                ? "bg-gradient-to-r from-[#2a8bea] to-[#00418d] shadow"
                : "bg-gray-600/80 hover:bg-gray-600"
            }`}
          >
            Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center py-2.5 px-4 rounded-md text-white font-medium transition-all ${
              userType === "employer"
                ? "bg-gradient-to-r from-[#2a8bea] to-[#00418d] shadow"
                : "bg-gray-600/80 hover:bg-gray-600"
            }`}
          >
            Employer
          </button>
        </div>

        {/* Full Name (Sign Up) */}
        {mode === "signup" && (
          <div>
            <label htmlFor="services-name" className="block mb-1.5 text-sm">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <User className="w-5 h-5 text-gray-400" />
              </div>
              <input
                id="services-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#333333] rounded pl-10 pr-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                required
              />
            </div>
          </div>
        )}

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block mb-1.5 text-sm">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#333333] rounded pl-10 pr-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block mb-1.5 text-sm">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#333333] rounded pl-10 pr-10 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded bg-[#f73c5c] text-white hover:bg-[#e12d4d] font-semibold transition-colors shadow"
        >
          {mode === "login" ? "Login" : "Create Account"}
        </button>

        {/* Sign Up / Login Toggle */}
        <div className="text-center pt-1 text-sm">
          {mode === "login" ? (
            <p className="text-gray-200">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("signup")}
                className="text-[#f6c648] font-semibold hover:underline"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p className="text-gray-200">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="text-[#f6c648] font-semibold hover:underline"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </form>

      <ThankYouModal
        open={showThankYou}
        onClose={handleModalClose}
        title="Thank You for Signing Up!"
        message={`Your ${userType} account has been created successfully. Click Continue to complete your profile.`}
        buttonText="Continue"
      />
    </div>
  );
}
