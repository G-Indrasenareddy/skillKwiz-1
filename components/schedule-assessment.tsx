"use client";

import { useState } from "react";
import { Info, Calendar, Clock } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

const COMPANIES = [
  { id: "microsoft", label: "Microsoft", skills: "C#, SQL Server, Web 2.0, and React" },
  { id: "google", label: "Google", skills: "TypeScript, System Design, Cloud, and Go" },
  { id: "amazon", label: "Amazon", skills: "Java, AWS, Distributed Systems, and SQL" },
  { id: "meta", label: "Meta", skills: "React, GraphQL, Algorithms, and Python" },
];

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [showThankYou, setShowThankYou] = useState(false);

  const activeCompany =
    COMPANIES.find((c) => c.id === selectedCompany) || COMPANIES[0];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <p className="text-center text-base sm:text-lg">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one below—you can revisit this page
          to schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {COMPANIES.map((company) => (
            <button
              key={company.id}
              type="button"
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] transition-colors ${
                selectedCompany === company.id ? "border-2 border-green-500" : ""
              }`}
              onClick={() => setSelectedCompany(company.id)}
            >
              <span
                className={`w-3.5 h-3.5 rounded-full ${
                  selectedCompany === company.id
                    ? "bg-green-500"
                    : "bg-gray-500"
                }`}
              />
              {company.label}
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-[#2d5184]/80 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-white mt-0.5 shrink-0" />
          <p className="text-sm sm:text-base">
            {activeCompany.label} has authorized you to take an assessment for{" "}
            {activeCompany.skills}.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block mb-1.5 text-sm">Select Country</label>
              <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
              </select>
            </div>
            <div>
              <label className="block mb-1.5 text-sm">Select Zip Code</label>
              <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
                <option>560041</option>
                <option>110001</option>
                <option>110002</option>
              </select>
            </div>
            <div>
              <label className="block mb-1.5 text-sm">
                Select Testing Centre
              </label>
              <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
                <option>Jayanagar Centre, Bangalore</option>
                <option>Indiranagar Centre, Bangalore</option>
                <option>Connaught Place Centre, Delhi</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1.5 text-sm">Select a Date</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  placeholder="MM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="DD"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="YYYY"
                  className="w-16 bg-transparent focus:outline-none text-center"
                />
                <Calendar className="ml-auto w-5 h-5" />
              </div>
            </div>

            <div>
              <label className="block mb-1.5 text-sm">Select Time</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  placeholder="10"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="30"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="AM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <Clock className="ml-auto w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-16 py-2.5 rounded-full bg-[#f73c5c] text-white font-semibold hover:bg-[#e12d4d] transition-colors shadow"
          >
            Submit
          </button>
        </div>
      </form>

      <ThankYouModal
        open={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Assessment Scheduled!"
        message={`Thank you! Your ${activeCompany.label} skill assessment request has been received. You will receive confirmation details by email.`}
      />
    </div>
  );
}
