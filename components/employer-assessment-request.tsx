"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

const AVAILABLE_SKILLS = ["C++", "Python", "Java", "SQL", "React", "TypeScript"];

export default function EmployerAssessmentRequest() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [showThankYou, setShowThankYou] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-6">
        Employer Skill Assessment Request
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-1.5 text-sm">Candidate Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              required
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Last Name"
              required
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1.5 text-sm">Candidate Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              required
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block mb-1.5 text-sm">Candidate Phone</label>
            <input
              type="tel"
              placeholder="Enter Phone No."
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1.5 text-sm">Candidate ID</label>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>PAN Card</option>
              <option>Aadhar Card</option>
              <option>Voter ID</option>
              <option>Passport</option>
            </select>
          </div>
          <div>
            <label className="block mb-1.5 text-sm">
              Upload Resume <span className="text-red-400">*</span>
            </label>
            <label className="w-full bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer">
              <Upload className="w-5 h-5 mr-2 shrink-0" />
              <span className="truncate">Upload your Resume</span>
              <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
            </label>
          </div>
        </div>

        <div>
          <label className="block mb-1.5 text-sm">Skills</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>IT</option>
              <option>Accounting</option>
              <option>Finance</option>
              <option>Law</option>
              <option>Pharmacy</option>
              <option>Architecture</option>
            </select>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>Programming Languages</option>
              <option>Frameworks</option>
              <option>Databases</option>
            </select>
          </div>

          <div className="bg-[#333333] rounded p-3 flex flex-wrap gap-2">
            {AVAILABLE_SKILLS.map((skill) => {
              const active = selectedSkills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#48caed] text-[#00285e]"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
            <option>HR</option>
            <option>Finance</option>
            <option>Operations</option>
          </select>
          <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
            <option>Talent Acquisition</option>
            <option>Recruitment</option>
            <option>Staffing</option>
          </select>
          <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
            <option>ICICI Card</option>
            <option>HDFC Card</option>
            <option>SBI Card</option>
            <option>Axis Card</option>
          </select>
        </div>

        <p className="text-center text-xs sm:text-sm text-gray-200">
          I authorize Delos Infosystems Private Limited to debit the credit card
          account stated above for US $40 as payment for conducting the skill
          assessment of the specified job candidate.
        </p>

        <div className="flex justify-center pt-1">
          <button
            type="submit"
            className="px-14 py-2.5 rounded-full bg-[#f73c5c] text-white font-semibold hover:bg-[#e12d4d] transition-colors shadow"
          >
            Submit Request
          </button>
        </div>
      </form>

      <ThankYouModal
        open={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Thank You!"
        message="Your candidate assessment request has been submitted successfully. Our team will reach out with scheduling details."
      />
    </div>
  );
}
